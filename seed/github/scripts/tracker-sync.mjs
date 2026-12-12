#!/usr/bin/env node
// Tracker sync: when a pull request is opened or merged, move the tickets it
// closes through the tracker's states, and leave a comment on every ticket it
// names. It is for trackers that live apart from the code host (decision 0005);
// GitHub Issues closes its own issues and needs none of this.
//
// Run by .github/workflows/tracker-sync.yml. No dependencies: Node 20+ (built-in fetch).
//
// Configuration (environment):
//   GITHUB_EVENT_PATH   set by GitHub Actions: the pull_request event payload
//   TRACKER_KIND        which adapter to use: "plane"
//   TRACKER_PROJECTS    ticket key prefixes to look for, e.g. "PSTORE" or "PSTORE,OPS"
//   Plane adapter:      PLANE_BASE_URL, PLANE_WORKSPACE_SLUG, PLANE_API_KEY
//   Optional:           CF_ACCESS_CLIENT_ID, CF_ACCESS_CLIENT_SECRET, when the
//                       tracker sits behind Cloudflare Access
//
// Flags: --dry-run prints the planned changes and calls nothing.

import { appendFileSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// State groups in workflow order. A ticket only ever moves forward, and a
// cancelled ticket is never moved.
const GROUP_RANK = { backlog: 0, unstarted: 1, started: 2, completed: 3, cancelled: 4 };

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * Find ticket keys in PR text. A key after a closing keyword (close, closes,
 * closed, fix, fixes, fixed, resolve, resolves, resolved) is "closing"; any
 * other key is a "mention". HTML comments and fenced code are ignored, so the
 * PR template's examples don't count. Only keys with a configured prefix match,
 * so "SHA-256" or "UTF-8" are never read as tickets.
 */
export function findTickets(text, projects) {
  const clean = String(text ?? '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ');
  if (!projects.length) return { closing: [], mentioned: [] };
  const key = `\\[?\\b(?:${projects.map(escapeRegExp).join('|')})-\\d+\\b\\]?`;
  const keyRe = new RegExp(`\\b(?:${projects.map(escapeRegExp).join('|')})-\\d+\\b`, 'gi');
  const closeRe = new RegExp(
    `\\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\\b:?\\s+(${key}(?:\\s*(?:,|\\band\\b)\\s*${key})*)`,
    'gi',
  );
  const closing = new Set();
  for (const m of clean.matchAll(closeRe)) {
    for (const k of m[1].matchAll(keyRe)) closing.add(k[0].toUpperCase());
  }
  const mentioned = new Set();
  for (const k of clean.matchAll(keyRe)) {
    const upper = k[0].toUpperCase();
    if (!closing.has(upper)) mentioned.add(upper);
  }
  return { closing: [...closing], mentioned: [...mentioned] };
}

/**
 * Decide what to do for one pull_request event. Returns a list of
 * { key, target, comment }: target is a state group ("started", "completed")
 * or null for a comment only.
 */
export function planActions(event, { projects }) {
  const pr = event.pull_request;
  if (!pr) return [];
  const { closing, mentioned } = findTickets(`${pr.title ?? ''}\n${pr.body ?? ''}`, projects);
  if (!closing.length && !mentioned.length) return [];

  const defaultBranch = event.repository?.default_branch;
  let target = null;
  let what;
  switch (event.action) {
    case 'opened':
    case 'reopened':
    case 'ready_for_review':
      if (pr.draft) return []; // a draft does nothing until it is ready for review
      target = 'started';
      what = event.action === 'reopened' ? 'reopened' : 'opened for review';
      break;
    case 'closed':
      if (pr.merged && pr.base?.ref === defaultBranch) {
        target = 'completed';
        what = `merged into ${pr.base.ref} (${String(pr.merge_commit_sha ?? '').slice(0, 7)})`;
      } else if (pr.merged) {
        // Like GitHub's own closing keywords: only a merge into the default branch closes tickets.
        what = `merged into ${pr.base?.ref}, not the default branch, so the ticket stays open`;
      } else {
        what = 'closed without merging';
      }
      break;
    default:
      return [];
  }

  const link = `<a href="${escapeHtml(pr.html_url)}">PR #${pr.number}</a>`;
  const title = escapeHtml(pr.title ?? '');
  return [
    ...closing.map((key) => ({ key, target, comment: `<p>${link} ${what}: ${title}</p>` })),
    ...mentioned.map((key) => ({ key, target: null, comment: `<p>Mentioned in ${link} (${what}): ${title}</p>` })),
  ];
}

/** Plane adapter, on Plane's v1 REST API (served by Plane Cloud and self-hosted editions). */
export function planeClient({ baseUrl, workspace, apiKey, extraHeaders = {}, fetchImpl = fetch }) {
  if (!baseUrl || !workspace || !apiKey) {
    throw new Error('Plane adapter needs PLANE_BASE_URL, PLANE_WORKSPACE_SLUG and PLANE_API_KEY');
  }
  const api = `${baseUrl.replace(/\/+$/, '')}/api/v1/workspaces/${encodeURIComponent(workspace)}`;
  // Newer Plane serves work items at /work-items/, older self-hosted versions at /issues/.
  let itemsPath = 'work-items';
  const states = new Map();

  async function call(method, path, body) {
    const res = await fetchImpl(api + path, {
      method,
      headers: {
        'X-API-Key': apiKey,
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...extraHeaders,
      },
      body: body ? JSON.stringify(body) : undefined,
      redirect: 'manual',
    });
    if (res.status >= 300 && res.status < 400) {
      throw new Error(`${method} ${path}: redirected (HTTP ${res.status}); is the tracker behind a login such as Cloudflare Access?`);
    }
    if (!res.ok) {
      const err = new Error(`${method} ${path}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
      err.status = res.status;
      throw err;
    }
    return res.status === 204 ? null : res.json();
  }

  const idOf = (v) => (v && typeof v === 'object' ? v.id : v);

  async function projectStates(projectId) {
    if (!states.has(projectId)) {
      const data = await call('GET', `/projects/${projectId}/states/`);
      states.set(projectId, data.results ?? data);
    }
    return states.get(projectId);
  }

  return {
    async getTicket(key) {
      let item;
      try {
        item = await call('GET', `/${itemsPath}/${key}/`);
      } catch (e) {
        if (e.status !== 404 || itemsPath !== 'work-items') throw e;
        // A 404 means either an older Plane or a ticket that doesn't exist. Switch
        // to /issues/ only if the ticket is found there.
        try {
          item = await call('GET', `/issues/${key}/`);
          itemsPath = 'issues';
        } catch (e2) {
          if (e2.status === 404) throw new Error(`${key} not found in the tracker`);
          throw e2;
        }
      }
      return { key, id: item.id, project: idOf(item.project), state: idOf(item.state) };
    },

    /** Move a ticket to the first state of a group, never backwards. */
    async moveTo(ticket, group) {
      const all = await projectStates(ticket.project);
      const current = all.find((s) => s.id === ticket.state);
      const target = all
        .filter((s) => s.group === group)
        .sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0))[0];
      if (!target) throw new Error(`project has no state in group "${group}"`);
      if (current && GROUP_RANK[current.group] >= GROUP_RANK[group]) {
        return { moved: false, from: current.name, to: current.name };
      }
      await call('PATCH', `/projects/${ticket.project}/${itemsPath}/${ticket.id}/`, { state: target.id });
      return { moved: true, from: current?.name ?? 'unknown', to: target.name };
    },

    async comment(ticket, html) {
      await call('POST', `/projects/${ticket.project}/${itemsPath}/${ticket.id}/comments/`, { comment_html: html });
    },
  };
}

const adapters = {
  plane: (env) =>
    planeClient({
      baseUrl: env.PLANE_BASE_URL,
      workspace: env.PLANE_WORKSPACE_SLUG,
      apiKey: env.PLANE_API_KEY,
      extraHeaders: env.CF_ACCESS_CLIENT_ID
        ? { 'CF-Access-Client-Id': env.CF_ACCESS_CLIENT_ID, 'CF-Access-Client-Secret': env.CF_ACCESS_CLIENT_SECRET ?? '' }
        : {},
    }),
};

/** Apply the planned actions. Returns one result line per ticket and the number of failures. */
export async function run(actions, client) {
  const lines = [];
  let failures = 0;
  for (const a of actions) {
    try {
      const ticket = await client.getTicket(a.key);
      let note = 'commented';
      if (a.target) {
        const r = await client.moveTo(ticket, a.target);
        note = r.moved ? `moved ${r.from} → ${r.to}, commented` : `left in ${r.from} (no backward moves), commented`;
      }
      await client.comment(ticket, a.comment);
      lines.push(`${a.key}: ${note}`);
    } catch (e) {
      failures++;
      lines.push(`${a.key}: FAILED: ${e.message}`);
    }
  }
  return { lines, failures };
}

async function main() {
  const env = process.env;
  const dryRun = process.argv.includes('--dry-run');
  const event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, 'utf8'));
  const projects = (env.TRACKER_PROJECTS ?? '').split(/[\s,]+/).filter(Boolean);
  if (!projects.length) throw new Error('TRACKER_PROJECTS is not set (the ticket key prefixes, e.g. "PSTORE")');

  const actions = planActions(event, { projects });
  if (!actions.length) {
    console.log('No ticket keys for this event; nothing to do.');
    return;
  }
  if (dryRun) {
    for (const a of actions) console.log(`${a.key}: ${a.target ? `move to ${a.target} group, ` : ''}comment ${a.comment}`);
    return;
  }

  const makeClient = adapters[env.TRACKER_KIND];
  if (!makeClient) throw new Error(`Unknown TRACKER_KIND "${env.TRACKER_KIND ?? ''}"; known: ${Object.keys(adapters).join(', ')}`);
  const { lines, failures } = await run(actions, makeClient(env));

  for (const line of lines) console.log(line.includes('FAILED') ? `::error::${line}` : line);
  if (env.GITHUB_STEP_SUMMARY) {
    appendFileSync(env.GITHUB_STEP_SUMMARY, `### Tracker sync\n\n${lines.map((l) => `- ${l}`).join('\n')}\n`);
  }
  if (failures) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`::error::${e.message}`);
    process.exitCode = 1;
  });
}
