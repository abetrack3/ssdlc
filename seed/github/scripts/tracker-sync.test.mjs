// Tests for tracker-sync.mjs. Run: node --test docs/sdlc/seed/github/scripts/
// Offline: the Plane API is replaced by an in-memory fake.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyActions, clientFromEnv, findTickets, planActions, planeClient } from './tracker-sync.mjs';

const P = ['PSTORE'];

test('closing keywords mark tickets as closing; other keys are mentions', () => {
  const r = findTickets('Closes PSTORE-1, PSTORE-2 and PSTORE-3\nfixes: [PSTORE-4]\nRelates to PSTORE-9', P);
  assert.deepEqual(r.closing, ['PSTORE-1', 'PSTORE-2', 'PSTORE-3', 'PSTORE-4']);
  assert.deepEqual(r.mentioned, ['PSTORE-9']);
});

test('every closing keyword form counts, case-insensitively', () => {
  const text = 'close PSTORE-1 closed PSTORE-2 Fix PSTORE-3 fixed PSTORE-4 RESOLVES PSTORE-5 resolved PSTORE-6';
  assert.equal(findTickets(text, P).closing.length, 6);
});

test('HTML comments, code and unconfigured prefixes are ignored', () => {
  const body =
    '<!-- e.g. Closes PSTORE-7 -->\n```\nCloses PSTORE-8\n```\nWrite `Closes PSTORE-9` to close.\nUses SHA-256 and UTF-8. Closes OTHER-3';
  assert.deepEqual(findTickets(body, P), { closing: [], mentioned: [] });
});

test('a key that is both closed and mentioned counts once, as closing', () => {
  assert.deepEqual(findTickets('PSTORE-1 needs work. Closes PSTORE-1', P), { closing: ['PSTORE-1'], mentioned: [] });
});

const event = (action, pr = {}) => ({
  action,
  repository: { default_branch: 'main' },
  pull_request: {
    number: 5,
    title: 'Add <upload>',
    body: 'Closes PSTORE-1\nSee PSTORE-2',
    html_url: 'https://github.com/o/r/pull/5',
    draft: false,
    merged: false,
    base: { ref: 'main' },
    merge_commit_sha: 'abcdef1234567',
    ...pr,
  },
});

test('opening a PR moves closing tickets to started and comments on mentions', () => {
  const a = planActions(event('opened'), { projects: P });
  assert.deepEqual(a.map((x) => [x.key, x.closes, x.target]), [['PSTORE-1', true, 'started'], ['PSTORE-2', false, null]]);
  assert.match(a[0].comment, /PR #5<\/a> opened for review: Add &lt;upload&gt;/);
});

test('only the body counts: a closing keyword in the title does nothing', () => {
  assert.deepEqual(planActions(event('closed', { merged: true, title: 'Fix PSTORE-3 crash', body: '' }), { projects: P }), []);
});

test('a draft PR does nothing until it is ready for review', () => {
  assert.deepEqual(planActions(event('opened', { draft: true }), { projects: P }), []);
  assert.equal(planActions(event('ready_for_review'), { projects: P })[0].target, 'started');
});

test('merging into the default branch moves closing tickets to completed', () => {
  const a = planActions(event('closed', { merged: true }), { projects: P });
  assert.equal(a[0].target, 'completed');
  assert.match(a[0].comment, /merged into main \(abcdef1\)/);
  assert.equal(a[1].target, null);
});

test('merging into another branch, or closing unmerged, only comments', () => {
  for (const pr of [{ merged: true, base: { ref: 'feature' } }, { merged: false }]) {
    const a = planActions(event('closed', pr), { projects: P });
    assert.ok(a.every((x) => x.target === null));
  }
});

test('the base branch name is escaped in comments', () => {
  const a = planActions(event('closed', { merged: true, base: { ref: 'x<b>&y' } }), { projects: P });
  assert.match(a[0].comment, /merged into x&lt;b&gt;&amp;y,/);
});

test('other events and PRs without keys do nothing', () => {
  assert.deepEqual(planActions(event('synchronize'), { projects: P }), []);
  assert.deepEqual(planActions(event('opened', { body: 'no ticket' }), { projects: P }), []);
});

// In-memory stand-in for Plane's v1 API: one ticket, PSTORE-1, in project p1.
function fakePlane({ state = 's-backlog' } = {}) {
  const calls = [];
  const item = { id: 'i1', project: 'p1', state };
  const states = [
    { id: 's-backlog', name: 'Backlog', group: 'backlog', sequence: 1 },
    { id: 's-todo', name: 'Todo', group: 'unstarted', sequence: 2 },
    { id: 's-review', name: 'In Review', group: 'started', sequence: 4 },
    { id: 's-progress', name: 'In Progress', group: 'started', sequence: 3 },
    { id: 's-done', name: 'Done', group: 'completed', sequence: 5 },
    { id: 's-cancelled', name: 'Cancelled', group: 'cancelled', sequence: 6 },
  ];
  const json = (status, body) => ({ status, ok: status < 300, json: async () => body, text: async () => JSON.stringify(body) });
  const fetchImpl = async (url, opts) => {
    const path = url.replace('https://plane.test/api/v1/workspaces/ws', '');
    calls.push({ method: opts.method, path, body: opts.body && JSON.parse(opts.body), headers: opts.headers });
    if (opts.method === 'GET' && path === '/work-items/PSTORE-1/') return json(200, item);
    if (opts.method === 'GET' && path === '/projects/p1/states/') return json(200, { results: states });
    if (opts.method === 'PATCH' && path === '/projects/p1/work-items/i1/') return json(200, item);
    if (opts.method === 'POST' && path === '/projects/p1/work-items/i1/comments/') return json(201, {});
    return json(404, { detail: 'Not found' });
  };
  const client = planeClient({ baseUrl: 'https://plane.test/', workspace: 'ws', apiKey: 'k', fetchImpl });
  return { client, calls, fetchImpl };
}

const closes = (target) => ({ key: 'PSTORE-1', closes: true, target, comment: '<p>hi</p>' });

test('moves forward to the first state of the group, by sequence, and comments', async () => {
  const { client, calls } = fakePlane();
  const r = await applyActions([closes('started')], client);
  assert.deepEqual(r, { lines: ['PSTORE-1: moved Backlog → In Progress, commented'], warnings: [], failures: 0 });
  assert.deepEqual(calls.find((c) => c.method === 'PATCH').body, { state: 's-progress' });
  const post = calls.find((c) => c.method === 'POST');
  assert.deepEqual(post.body, { comment_html: '<p>hi</p>' });
  assert.equal(post.headers['X-API-Key'], 'k');
});

test('never moves a ticket backwards', async () => {
  for (const state of ['s-done', 's-review']) {
    const { client, calls } = fakePlane({ state });
    const { lines } = await applyActions([closes('started')], client);
    assert.match(lines[0], /already in (Done|In Review), commented/);
    assert.equal(calls.filter((c) => c.method === 'PATCH').length, 0);
  }
});

test('a cancelled ticket is left alone, with a warning and no failure', async () => {
  const { client, calls } = fakePlane({ state: 's-cancelled' });
  const r = await applyActions([closes('completed')], client);
  assert.deepEqual(r.warnings, ['PSTORE-1 is Cancelled; left alone. Reopen it if this work is back on.']);
  assert.equal(r.failures, 0);
  assert.equal(calls.filter((c) => c.method !== 'GET').length, 0);
});

test('a closing ticket that fails is a failure; a mention that fails is a warning', async () => {
  const { client } = fakePlane();
  const r = await applyActions(
    [
      { key: 'PSTORE-404', closes: true, target: 'completed', comment: 'c' },
      { key: 'PSTORE-405', closes: false, target: null, comment: 'c' },
      { key: 'PSTORE-1', closes: false, target: null, comment: 'c' },
    ],
    client,
  );
  assert.equal(r.failures, 1);
  assert.match(r.lines[0], /PSTORE-404: FAILED: .*HTTP 404 not found/);
  assert.equal(r.lines[1], 'PSTORE-1: commented');
  assert.match(r.warnings[0], /PSTORE-405 \(mentioned\): .*not found/);
});

test('a redirect (for example to a login page) fails with a hint', async () => {
  const client = planeClient({
    baseUrl: 'https://plane.test',
    workspace: 'ws',
    apiKey: 'k',
    fetchImpl: async () => ({ status: 302, ok: false, text: async () => '' }),
  });
  await assert.rejects(client.getTicket('PSTORE-1'), /Cloudflare Access/);
});

const planeEnv = { TRACKER_KIND: 'plane', PLANE_BASE_URL: 'https://plane.test', PLANE_WORKSPACE_SLUG: 'ws', PLANE_API_KEY: 'k' };

test('settings are checked before any call', () => {
  assert.throws(() => clientFromEnv({ ...planeEnv, TRACKER_KIND: 'jira' }), /Unknown TRACKER_KIND "jira"/);
  assert.throws(() => clientFromEnv({ ...planeEnv, PLANE_API_KEY: '' }), /PLANE_API_KEY/);
  assert.throws(() => clientFromEnv({ ...planeEnv, CF_ACCESS_CLIENT_ID: 'id' }), /both .* or neither/);
});

test('Cloudflare Access headers are sent on every call when both are set', async () => {
  const { fetchImpl, calls } = fakePlane();
  const client = clientFromEnv({ ...planeEnv, CF_ACCESS_CLIENT_ID: 'id', CF_ACCESS_CLIENT_SECRET: 'sec' }, fetchImpl);
  await applyActions([closes('started')], client);
  assert.ok(calls.length > 0);
  for (const c of calls) {
    assert.equal(c.headers['CF-Access-Client-Id'], 'id');
    assert.equal(c.headers['CF-Access-Client-Secret'], 'sec');
  }
});
