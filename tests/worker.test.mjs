import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../worker/index.ts';

const origin = 'https://arjunven.com';
const signup = {
  email: 'Writer@example.com',
  consent: 'yes',
  source: 'home',
  page: '/',
  referral: 'linkedin',
};
const makeRequest = (path, fields, options = {}) => new Request(origin + path, {
  method: 'POST',
  body: new URLSearchParams(fields),
  headers: { Origin: origin, Accept: 'application/json', ...options },
});
const subscribe = (fields = signup, options) => makeRequest('/api/subscribe', fields, options);
const env = {
  MAILERLITE_API_KEY: 'test-key',
  MAILERLITE_GROUP_ID: '1234',
  MAILERLITE_SOURCE_FIELD: 'signup_source',
};

test('newsletter rejects invalid, cross-origin, and oversized submissions', async () => {
  const invalid = await worker.fetch(subscribe({ ...signup, consent: 'no' }), env);
  assert.equal(invalid.status, 400);
  assert.deepEqual(await invalid.json(), { status: 'invalid' });
  assert.equal((await worker.fetch(subscribe(signup, { Origin: 'https://example.com' }), env)).status, 403);
  assert.equal((await worker.fetch(subscribe({ ...signup, website: 'x'.repeat(4200) }), env)).status, 400);
  assert.equal((await worker.fetch(new Request(origin + '/api/subscribe'), env)).status, 405);
});

test('newsletter supports no-script status pages and stops automated submissions', async () => {
  const unavailable = await worker.fetch(subscribe(signup, { Accept: 'text/html' }), {});
  assert.equal(unavailable.status, 303);
  assert.equal(unavailable.headers.get('Location'), '/letters/status/unavailable/');
  assert.equal((await worker.fetch(subscribe({ ...signup, website: 'spam' }), {})).status, 200);
  const limited = await worker.fetch(subscribe(), {
    ...env, SIGNUP_LIMIT: { limit: async () => ({ success: false }) },
  });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '60');
  assert.deepEqual(await limited.json(), { status: 'limited' });
});

test('newsletter sends explicit opt-in to MailerLite and records only new submissions', async (t) => {
  let upstreamStatus = 201;
  let payload = { data: { status: 'unconfirmed' } };
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json(payload, { status: upstreamStatus }));
  const events = [];
  const analytics = { writeDataPoint: (point) => events.push(point) };
  const options = { ...env, ANALYTICS: analytics };
  const accepted = await worker.fetch(subscribe(), options);
  assert.deepEqual(await accepted.json(), { status: 'accepted' });
  const [url, request] = upstream.mock.calls[0].arguments;
  assert.equal(url, 'https://connect.mailerlite.com/api/subscribers');
  assert.equal(request.headers.Authorization, 'Bearer test-key');
  assert.deepEqual(JSON.parse(request.body), {
    email: 'writer@example.com', groups: ['1234'], fields: { signup_source: 'home' },
  });
  assert.deepEqual(events[0], { indexes: ['newsletter_signup'], blobs: ['/', 'linkedin', 'home'], doubles: [1] });
  upstreamStatus = 200;
  payload = { data: { status: 'active' } };
  assert.equal((await worker.fetch(subscribe(), options)).status, 200);
  assert.equal(events.length, 1);
  upstreamStatus = 201;
  assert.equal((await worker.fetch(subscribe(signup, { 'Sec-GPC': '1' }), options)).status, 200);
  assert.equal(events.length, 1);
  upstreamStatus = 200;
  payload = { data: { status: 'unsubscribed' } };
  assert.equal((await worker.fetch(subscribe(), options)).status, 502);
  payload = {};
  assert.equal((await worker.fetch(subscribe(), options)).status, 502);
  upstreamStatus = 422;
  payload = { errors: { email: ['Unsupported address'] } };
  assert.deepEqual(await (await worker.fetch(subscribe(), options)).json(), { status: 'invalid' });
  payload = { errors: { groups: ['Unknown group'] } };
  assert.equal((await worker.fetch(subscribe(), options)).status, 502);
  upstreamStatus = 429;
  assert.equal((await worker.fetch(subscribe(), options)).status, 429);
  upstreamStatus = 500;
  const failed = await worker.fetch(subscribe(), options);
  assert.equal(failed.status, 502);
  assert.deepEqual(await failed.json(), { status: 'unavailable' });
});

test('analytics stores coarse events and honors privacy signals', async () => {
  const points = [];
  const settings = { ANALYTICS: { writeDataPoint: (point) => points.push(point) } };
  const data = { event: 'product_cta', page: '/products/athena/', referral: 'instagram', product: 'athena' };
  const send = (body, headers) => worker.fetch(makeRequest('/api/analytics', body, headers), settings);
  assert.equal((await send(data)).status, 204);
  await send({ ...data, page: '/products/athena/pricing/' });
  await send(data, { DNT: '1' });
  await send({ ...data, referral: 'private@example.com' });
  await send({ ...data, page: '/products/athena/?email=person@example.com' });
  await send({ ...data, event: 'unknown' });
  assert.deepEqual(points, [
    { indexes: ['product_cta'], blobs: ['/products/athena/', 'instagram', 'athena'], doubles: [1] },
    { indexes: ['product_cta'], blobs: ['/products/athena/pricing/', 'instagram', 'athena'], doubles: [1] },
  ]);
});

test('newsletter configuration check discloses only a boolean and never enrols anyone', async () => {
  for (const bindings of [{}, { MAILERLITE_GROUP_ID: '1234' }, env]) {
    const response = await worker.fetch(new Request(origin + '/api/letters/status'), bindings);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.deepEqual(await response.json(), { configured: bindings === env });
  }
});

test('product domains redirect legacy links and serve existing assets', async () => {
  const calls = [];
  const assetEnv = { ASSETS: {
    fetch(request) {
      calls.push(new URL(request.url).pathname);
      return new Response('asset');
    },
  } };
  const oldLink = await worker.fetch(new Request(origin + '/products/athena/pricing/?from=home'), assetEnv);
  assert.equal(oldLink.status, 308);
  assert.equal(oldLink.headers.get('location'), 'https://athena.arjunven.com/pricing/?from=home');

  const quant = await worker.fetch(new Request(origin + '/products/quants-trade/'), assetEnv);
  assert.equal(quant.headers.get('location'), 'https://quantstrade.arjunven.com/');

  await worker.fetch(new Request('https://athena.arjunven.com/pricing/'), assetEnv);
  await worker.fetch(new Request('https://quantstrade.arjunven.com/'), assetEnv);
  await worker.fetch(new Request('https://athena.arjunven.com/_astro/app.js'), assetEnv);
  assert.deepEqual(calls, ['/products/athena/pricing/', '/products/quants-trade/', '/_astro/app.js']);

  const slash = await worker.fetch(new Request('https://athena.arjunven.com/pricing'), assetEnv);
  assert.equal(slash.headers.get('location'), 'https://athena.arjunven.com/pricing/');
});
