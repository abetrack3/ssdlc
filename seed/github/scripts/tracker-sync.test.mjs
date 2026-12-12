// Tests for tracker-sync.mjs. Run: node --test docs/sdlc/seed/github/scripts/
// Offline: the Plane API is replaced by an in-memory fake.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findTickets, planActions, planeClient, run } from './tracker-sync.mjs';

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

test('HTML comments, fenced code and unconfigured prefixes are ignored', () => {
  const body = '<!-- e.g. Closes PSTORE-7 -->\n```\nCloses PSTORE-8\n```\nUses SHA-256 and UTF-8. Closes OTHER-3';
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
  assert.deepEqual(a.map((x) => [x.key, x.target]), [['PSTORE-1', 'started'], ['PSTORE-2', null]]);
  assert.match(a[0].comment, /PR #5<\/a> opened for review: Add &lt;upload&gt;/);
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

test('other events and PRs without keys do nothing', () => {
  assert.deepEqual(planActions(event('synchronize'), { projects: P }), []);
  assert.deepEqual(planActions(event('opened', { body: 'no ticket', title: 'x' }), { projects: P }), []);
});

// In-memory stand-in for Plane's v1 API.
function fakePlane({ state = 's-backlog', itemsPath = 'work-items' } = {}) {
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
    if (!path.includes(`/${itemsPath}/`) && !path.includes('/states/')) return json(404, { detail: 'Not found' });
    if (opts.method === 'GET' && path === `/${itemsPath}/PSTORE-1/`) return json(200, item);
    if (opts.method === 'GET' && path === '/projects/p1/states/') return json(200, { results: states });
    if (opts.method === 'PATCH') return json(200, { ...item, state: JSON.parse(opts.body).state });
    if (opts.method === 'POST') return json(201, {});
    return json(404, {});
  };
  const client = planeClient({ baseUrl: 'https://plane.test/', workspace: 'ws', apiKey: 'k', fetchImpl });
  return { client, calls };
}

test('moves forward to the first state of the group, by sequence', async () => {
  const { client, calls } = fakePlane();
  const { lines, failures } = await run([{ key: 'PSTORE-1', target: 'started', comment: '<p>hi</p>' }], client);
  assert.equal(failures, 0);
  assert.equal(lines[0], 'PSTORE-1: moved Backlog → In Progress, commented');
  const patch = calls.find((c) => c.method === 'PATCH');
  assert.equal(patch.path, '/projects/p1/work-items/i1/');
  assert.deepEqual(patch.body, { state: 's-progress' });
  const post = calls.find((c) => c.method === 'POST');
  assert.equal(post.path, '/projects/p1/work-items/i1/comments/');
  assert.deepEqual(post.body, { comment_html: '<p>hi</p>' });
  assert.equal(post.headers['X-API-Key'], 'k');
});

test('never moves a ticket backwards, and never moves a cancelled one', async () => {
  for (const state of ['s-done', 's-cancelled', 's-review']) {
    const { client, calls } = fakePlane({ state });
    const { lines } = await run([{ key: 'PSTORE-1', target: 'started', comment: 'c' }], client);
    assert.match(lines[0], /no backward moves/);
    assert.equal(calls.filter((c) => c.method === 'PATCH').length, 0);
  }
});

test('falls back to /issues/ on older self-hosted Plane', async () => {
  const { client, calls } = fakePlane({ itemsPath: 'issues' });
  const { failures } = await run([{ key: 'PSTORE-1', target: 'completed', comment: 'c' }], client);
  assert.equal(failures, 0);
  assert.equal(calls.find((c) => c.method === 'PATCH').path, '/projects/p1/issues/i1/');
});

test('a failing ticket is reported and the rest still run', async () => {
  const { client } = fakePlane();
  const { lines, failures } = await run(
    [{ key: 'PSTORE-404', target: 'completed', comment: 'c' }, { key: 'PSTORE-1', target: null, comment: 'c' }],
    client,
  );
  assert.equal(failures, 1);
  assert.match(lines[0], /PSTORE-404: FAILED/);
  assert.equal(lines[1], 'PSTORE-1: commented');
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
