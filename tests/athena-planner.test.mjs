import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import worker from '../worker/index.ts';
import { parsePlan } from '../worker/athena-planner.ts';

const origin = 'https://arjunven.com';
const url = origin + '/api/athena/plan';
const sample = 'Organize a community garden with the neighborhood association.';
const send = (objective = sample, headers = {}) => new Request(url, {
  method: 'POST',
  headers: { Origin: origin, 'CF-Connecting-IP': '192.0.2.1', ...headers },
  body: new URLSearchParams({ objective }),
});
const output = {
  kind: 'plan', question: '', objective: 'Organize a community garden.',
  research: ['Identify available sites and water access.'],
  strategy: 'Agree on a site and a schedule with the association.',
  specialists: [{ role: 'Organizer', contribution: 'Coordinate tasks with volunteers.' }],
  tasks: [
    { title: 'Find candidate sites', task: 'Request a list of eligible plots.', dependsOn: [] },
    { title: 'Confirm site and access', task: 'Select a location with reliable water.', dependsOn: [1] },
    { title: 'Share the draft schedule', task: 'Assign planting and maintenance shifts.', dependsOn: [2] },
  ],
  tools: ['A shared spreadsheet'],
  deliverables: ['A planting and maintenance plan'],
  approvals: ['Obtain permission to use the plot.'],
  assumptions: ['The neighborhood association has access to candidate plots.'],
};
const empty = {
  objective: '', strategy: '', research: [], specialists: [], tasks: [], tools: [],
  deliverables: [], approvals: [], assumptions: [],
};
const completion = (data) => ({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(data) } }] });
const safe = { response: '\n\nsafe' };

function fixture(responses) {
  const calls = [];
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/athena-planner/0001_daily_budget.sql', import.meta.url), 'utf8'));
  return {
    calls, db,
    env: {
      PLANNER_ENABLED: 'true',
      PLANNER_LIMIT: { limit: async ({ key }) => ({ success: key === '192.0.2.1' }) },
      PLANNER_BUDGET: {
        prepare: (sql) => ({ bind: (...params) => ({ first: async () => db.prepare(sql).get(...params) }) }),
      },
      PLANNER_AI: {
        run: async (model, input) => {
          calls.push({ model, input });
          return responses[calls.length - 1];
        },
      },
    },
  };
}

test('planner rejects malformed, cross-origin and oversized requests without inference', async () => {
  const f = fixture([]);
  try {
    assert.equal((await worker.fetch(send('short'), f.env)).status, 400);
    assert.equal((await worker.fetch(send('a'.repeat(651)), f.env)).status, 400);
    assert.equal((await worker.fetch(send('🚀'.repeat(800)), f.env)).status, 400);
    assert.equal((await worker.fetch(send(sample, { Origin: 'https://example.com' }), f.env)).status, 403);
    assert.equal((await worker.fetch(send(sample), {})).status, 503);
    assert.deepEqual(await (await worker.fetch(new Request(url), {})).json(), { available: false });
    assert.equal((await worker.fetch(new Request(origin + '/api/athena/access', { method: 'POST' }), f.env)).status, 404);
    assert.equal(f.calls.length, 0);
  } finally { f.db.close(); }
});

test('planner moderates input and output and only returns bounded plan data', async () => {
  const f = fixture([safe, completion(output), safe]);
  try {
    const response = await worker.fetch(send(), f.env);
    const result = await response.json();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(result.plan.objective, output.objective);
    assert.deepEqual(result.plan.assumptions, output.assumptions);
    assert.equal(f.calls.length, 3);
    assert.deepEqual(f.calls[1].input.messages[1], { role: 'user', content: sample });
    assert.equal(Object.hasOwn(f.calls[1].input, 'tools'), false);
    assert.notEqual(f.calls[1].input.store, true);
    assert.equal(f.db.prepare('SELECT used FROM athena_planner_budget').get().used, 1);
  } finally { f.db.close(); }
});

test('planner declines unsafe input, blocks unsafe output, and can request clarification', async () => {
  for (const [responses, expected] of [
    [[{ response: 'unsafe\nS2' }], 'unsupported'],
    [[safe, completion(output), { response: 'unsafe\nS2' }], 'unsupported'],
    [[safe, completion({ ...empty, kind: 'clarify', question: 'Which audience is this for?' }), safe], 'clarify'],
    [[safe, completion({ ...output, tools: ['<script>'] })], 'unavailable'],
    [[{ response: 'unexpected' }], 'unavailable'],
  ]) {
    const f = fixture(responses);
    try {
      const result = await worker.fetch(send(), f.env);
      assert.equal((await result.json()).status, expected);
      assert.equal(f.calls.length, responses.length);
    } finally { f.db.close(); }
  }
});

test('planner enforces rate and daily limits before calling either model', async () => {
  const f = fixture([]);
  try {
    assert.equal((await worker.fetch(send(sample, { 'CF-Connecting-IP': '192.0.2.2' }), f.env)).status, 429);
    f.db.prepare('INSERT INTO athena_planner_budget (id, day, used) VALUES (1, ?, 60)').run(new Date().toISOString().slice(0, 10));
    const limited = await worker.fetch(send(), f.env);
    assert.equal(limited.status, 429);
    assert.ok(Number(limited.headers.get('Retry-After')) > 0);
    assert.equal(f.calls.length, 0);
  } finally { f.db.close(); }
});

test('planner rejects forward dependencies, extra fields, and oversized output', () => {
  assert.equal(parsePlan({ ...output, tasks: [{ ...output.tasks[0], dependsOn: [2] }, ...output.tasks.slice(1)] }), undefined);
  assert.deepEqual(parsePlan({ ...empty, kind: 'unsupported', question: '' }), { status: 'unsupported' });
  assert.deepEqual(parsePlan({ ...output, kind: 'clarify', question: 'Which audience?' }), { status: 'clarify', message: 'Which audience?' });
  const withQuestion = parsePlan({ ...output, question: 'Which crops should volunteers prioritize?' });
  assert.equal(withQuestion.plan.assumptions[0], 'Which crops should volunteers prioritize?');
  assert.equal(parsePlan({ ...output, question: '<script>' }), undefined);
  assert.equal(parsePlan({ ...output, assumptions: ['One', 'Two', 'Three', 'Four'] }), undefined);
  assert.equal(parsePlan({ ...output, tool_call: 'attempt' }), undefined);
  assert.equal(parsePlan({ ...output, objective: 'a'.repeat(201) }), undefined);
});
