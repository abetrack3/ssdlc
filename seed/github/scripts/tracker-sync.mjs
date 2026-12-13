#!/usr/bin/env node
// Tracker sync: when a pull request is opened or merged, move the tickets it
// closes through the tracker's states, and comment on the tickets it names.
// For trackers that live apart from the code host (process decision 0005);
// GitHub Issues closes its own issues and needs none of this.
//
// Run by .github/workflows/tracker-sync.yml, whose header lists the settings.
// No dependencies: Node 20+ (built-in fetch).

import { appendFileSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// State groups in workflow order: a ticket only ever moves forward.
const GROUP_RANK = { backlog: 0, unstarted: 1, started: 2, completed: 3 };

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * Find ticket keys in a PR body. A key after a closing keyword (close, closes,
 * closed, fix, fixes, fixed, resolve, resolves, resolved) is "closing"; any
 * other key is a "mention". HTML comments and code are ignored, so the PR
 * template's examples don't count. Only keys with a configured prefix match,
 * so "SHA-256" or "UTF-8" are never read as tickets.
 */
export function findTickets(body, projects) {
  if (!projects.length) return { closing: [], mentioned: [] };
  const clean = String(body ?? '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]*`/g, ' ');
  const prefixes = projects.map(escapeRegExp).join('|');
  const keyRe = new RegExp(`\\b(?:${prefixes})-\\d+\\b`, 'gi');
  const listedKey = `\\[?${keyRe.source}\\]?`;
  const closeRe = new RegExp(
    `\\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\\b:?\\s+(${listedKey}(?:\\s*(?:,|\\band\\b)\\s*${listedKey})*)`,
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
 * { key, closes, target, comment }: target is a state group ("started",
 * "completed") or null for a comment only.
 */
export function planActions(event, { projects }) {
  const pr = event.pull_request;
  if (!pr) return [];
  // Like GitHub's closing keywords, only the body counts, never the title.
  const { closing, mentioned } = findTickets(pr.body, projects);
  if (!closing.length && !mentioned.length) return [];

  const base = escapeHtml(pr.base?.ref ?? '');
  let target = null;
  let eventPhrase;
  switch (event.action) {
    case 'opened':
    case 'reopened':
    case 'ready_for_review':
      if (pr.draft) return [];
      target = 'started';
      eventPhrase = event.action === 'reopened' ? 'reopened' : 'opened for review';
      break;
    case 'closed':
      if (pr.merged && pr.base?.ref === event.repository?.default_branch) {
        target = 'completed';
        eventPhrase = `merged into ${base} (${escapeHtml(String(pr.merge_commit_sha ?? '').slice(0, 7))})`;
      } else if (pr.merged) {
        // Like GitHub: only a merge into the default branch closes tickets.
        eventPhrase = `merged into ${base}, not the default branch, so the ticket stays open`;
      } else {
        eventPhrase = 'closed without merging';
      }
      break;
    default:
      return [];
  }

  const link = `<a href="${escapeHtml(pr.html_url)}">PR #${pr.number}</a>`;
  const title = escapeHtml(pr.title ?? '');
  return [
    ...closing.map((key) => ({ key, closes: true, target, comment: `<p>${link} ${eventPhrase}: ${title}</p>` })),
    ...mentioned.map((key) => ({
      key,
      closes: false,
      target: null,
      comment: `<p>Mentioned in ${link} (${eventPhrase}): ${title}</p>`,
    })),
  ];
}

/** Plane adapter, on Plane's v1 REST API (written against Community Edition 1.5.1). */
export function planeClient({ baseUrl, workspace, apiKey, extraHeaders = {}, fetchImpl = fetch }) {
  if (!baseUrl || !workspace || !apiKey) {
    throw new Error('Plane adapter needs PLANE_BASE_URL, PLANE_WORKSPACE_SLUG and PLANE_API_KEY');
  }
  const api = `${baseUrl.replace(/\/+$/, '')}/api/v1/workspaces/${encodeURIComponent(workspace)}`;
  const statesByProject = new Map();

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
      const detail = res.status === 404 ? 'not found' : (await res.text()).slice(0, 200);
      throw new Error(`${method} ${path}: HTTP ${res.status} ${detail}`);
    }
    return res.status === 204 ? null : res.json();
  }

  const idOf = (v) => (v && typeof v === 'object' ? v.id : v);
  const itemPath = (ticket) => `/projects/${ticket.project}/work-items/${ticket.id}/`;

  async function projectStates(projectId) {
    if (!statesByProject.has(projectId)) {
      const data = await call('GET', `/projects/${projectId}/states/`);
      statesByProject.set(projectId, data.results ?? data);
    }
    return statesByProject.get(projectId);
  }

  return {
    /** Returns { key, id, project, state: { id, name, group } }. */
    async getTicket(key) {
      const item = await call('GET', `/work-items/${key}/`);
      const project = idOf(item.project);
      const stateId = idOf(item.state);
      const state = (await projectStates(project)).find((s) => s.id === stateId) ?? { id: stateId, name: 'unknown', group: 'backlog' };
      return { key, id: item.id, project, state };
    },

    /** Move a ticket to the first state of a group, never backwards. */
    async moveTo(ticket, group) {
      const target = (await projectStates(ticket.project))
        .filter((s) => s.group === group)
        .sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0))[0];
      if (!target) throw new Error(`project has no state in group "${group}"`);
      if (GROUP_RANK[ticket.state.group] >= GROUP_RANK[group]) return { moved: false, from: ticket.state.name };
      await call('PATCH', itemPath(ticket), { state: target.id });
      return { moved: true, from: ticket.state.name, to: target.name };
    },

    async comment(ticket, html) {
      await call('POST', `${itemPath(ticket)}comments/`, { comment_html: html });
    },
  };
}

const adapters = {
  plane: (env, extraHeaders, fetchImpl) =>
    planeClient({
      baseUrl: env.PLANE_BASE_URL,
      workspace: env.PLANE_WORKSPACE_SLUG,
      apiKey: env.PLANE_API_KEY,
      extraHeaders,
      fetchImpl,
    }),
};

/** Build the tracker client from the workflow's environment, failing early on bad settings. */
export function clientFromEnv(env, fetchImpl = fetch) {
  const makeClient = adapters[env.TRACKER_KIND];
  if (!makeClient) throw new Error(`Unknown TRACKER_KIND "${env.TRACKER_KIND ?? ''}"; known: ${Object.keys(adapters).join(', ')}`);
  const cfId = env.CF_ACCESS_CLIENT_ID;
  const cfSecret = env.CF_ACCESS_CLIENT_SECRET;
  if (Boolean(cfId) !== Boolean(cfSecret)) {
    throw new Error('Set both CF_ACCESS_CLIENT_ID and CF_ACCESS_CLIENT_SECRET, or neither');
  }
  const extraHeaders = cfId ? { 'CF-Access-Client-Id': cfId, 'CF-Access-Client-Secret': cfSecret } : {};
  return makeClient(env, extraHeaders, fetchImpl);
}

/**
 * Apply the planned actions. A closing ticket that can't be updated is a
 * failure; a mention that can't be, or any cancelled ticket, is a warning.
 */
export async function applyActions(actions, client) {
  const lines = [];
  const warnings = [];
  let failures = 0;
  for (const a of actions) {
    try {
      const ticket = await client.getTicket(a.key);
      if (ticket.state.group === 'cancelled') {
        // Left exactly as the person left it; the warning reaches whoever can act.
        warnings.push(`${a.key} is ${ticket.state.name}; left alone. Reopen it if this work is back on.`);
        continue;
      }
      let note = 'commented';
      if (a.target) {
        const r = await client.moveTo(ticket, a.target);
        note = r.moved ? `moved ${r.from} → ${r.to}, commented` : `already in ${r.from}, commented`;
      }
      await client.comment(ticket, a.comment);
      lines.push(`${a.key}: ${note}`);
    } catch (e) {
      if (a.closes) {
        failures++;
        lines.push(`${a.key}: FAILED: ${e.message}`);
      } else {
        warnings.push(`${a.key} (mentioned): ${e.message}`);
      }
    }
  }
  return { lines, warnings, failures };
}

async function main() {
  const env = process.env;
  const event = JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, 'utf8'));
  const projects = (env.TRACKER_PROJECTS ?? '').split(/[\s,]+/).filter(Boolean);
  if (!projects.length) throw new Error('TRACKER_PROJECTS is not set (the ticket key prefixes, e.g. "PSTORE")');

  const actions = planActions(event, { projects });
  if (!actions.length) {
    console.log('No ticket keys for this event; nothing to do.');
    return;
  }
  const { lines, warnings, failures } = await applyActions(actions, clientFromEnv(env));

  for (const line of lines) console.log(line.includes('FAILED') ? `::error::${line}` : line);
  for (const w of warnings) console.log(`::warning::${w}`);
  if (env.GITHUB_STEP_SUMMARY) {
    const items = [...lines, ...warnings.map((w) => `⚠️ ${w}`)];
    appendFileSync(env.GITHUB_STEP_SUMMARY, `### Tracker sync\n\n${items.map((l) => `- ${l}`).join('\n')}\n`);
  }
  if (failures) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`::error::${e.message}`);
    process.exitCode = 1;
  });
}
