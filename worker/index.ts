import { productDomains, publicProductURL, siteOrigin } from '../src/lib/product-domains.ts';
import type { SubscriptionStatus } from '../src/lib/subscription';
import { plannerPath } from '../src/lib/athena-planner.ts';
import { planObjective, plannerAvailable, plannerResponse, type PlannerEnv } from './athena-planner.ts';

interface Env extends PlannerEnv {
  ASSETS: { fetch: typeof fetch };
  SIGNUP_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  ANALYTICS?: { writeDataPoint(point: { indexes: string[]; blobs: string[]; doubles: number[] }): void };
  PREVIEW_SITE?: string;
  MAILERLITE_API_KEY?: string;
  MAILERLITE_GROUP_ID?: string;
  MAILERLITE_SOURCE_FIELD?: string;
}

const sourceNames = new Set(['home', 'newsletter', 'writing', 'article']);
const productNames = new Set(['athena', 'quants-trade']);
const referralNames = new Set(['direct', 'internal', 'instagram', 'linkedin', 'github', 'x', 'facebook', 'newsletter', 'search', 'other']);
const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const pathPattern = /^\/(?:writing\/(?:[a-z0-9-]+\/)*|products\/(?:athena\/(?:[a-z]+(?:-[a-z]+)*\/)?|quants-trade\/)|work\/(?:blacksealed|displayzen)\/|letters\/|privacy\/)?$/;
const responseHeaders = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

const isPagePath = (page: string) => page.length <= 160 && pathPattern.test(page);

function analyticsAllowed(request: Request) {
  return request.headers.get('Sec-GPC') !== '1' && request.headers.get('DNT') !== '1';
}

function record(env: Env, event: string, page: string, referral: string, tag = '') {
  try {
    env.ANALYTICS?.writeDataPoint({ indexes: [event], blobs: [page, referral, tag], doubles: [1] });
  } catch {
    // Metrics are best-effort and must not change the response to a visitor.
  }
}

function result(request: Request, status: SubscriptionStatus, httpStatus: number) {
  if (request.headers.get('Accept')?.includes('application/json')) {
    const headers = new Headers(responseHeaders);
    if (status === 'limited') headers.set('Retry-After', '60');
    return Response.json({ status }, { status: httpStatus, headers });
  }
  return new Response(null, {
    status: 303,
    headers: { ...responseHeaders, Location: `/letters/status/${status}/` },
  });
}

async function parseForm(request: Request, maxBytes = 4096): Promise<URLSearchParams | undefined> {
  if (request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/x-www-form-urlencoded') return;
  if (Number(request.headers.get('Content-Length')) > maxBytes || !request.body) return;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return;
      }
      text += decoder.decode(value, { stream: true });
    }
    return new URLSearchParams(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

async function subscribe(request: Request, env: Env, form: URLSearchParams) {
  if (form.get('website')) return result(request, 'accepted', 200);
  const email = (form.get('email') ?? '').trim().toLowerCase();
  const source = form.get('source') ?? '';
  if (email.length > 254 || !emailPattern.test(email) || form.get('consent') !== 'yes' || !sourceNames.has(source)) {
    return result(request, 'invalid', 400);
  }
  if (!env.MAILERLITE_API_KEY || !env.MAILERLITE_GROUP_ID) return result(request, 'unavailable', 503);
  const field = env.MAILERLITE_SOURCE_FIELD;
  try {
    const ip = request.headers.get('CF-Connecting-IP') ?? 'local';
    if (env.SIGNUP_LIMIT && !(await env.SIGNUP_LIMIT.limit({ key: ip })).success) {
      return result(request, 'limited', 429);
    }
    const response = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.MAILERLITE_API_KEY}`, Accept: 'application/json', 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        email,
        groups: [env.MAILERLITE_GROUP_ID],
        ...(field && /^[a-z0-9_]{1,40}$/.test(field) ? { fields: { [field]: source } } : {}),
      }),
    });
    if (response.status === 429) return result(request, 'limited', 429);
    if (!response.ok) {
      if (response.status === 422) {
        const detail: unknown = await response.json().catch(() => null);
        if (detail && typeof detail === 'object' && 'errors' in detail &&
          detail.errors && typeof detail.errors === 'object' && 'email' in detail.errors) {
          return result(request, 'invalid', 400);
        }
      }
      return result(request, 'unavailable', 502);
    }
    const subscriber = await response.json() as { data?: { status?: unknown } } | null;
    if (subscriber?.data?.status !== 'active' && subscriber?.data?.status !== 'unconfirmed') {
      return result(request, 'unavailable', 502);
    }
    const referral = form.get('referral') ?? '';
    const page = form.get('page') ?? '';
    if (response.status === 201 && analyticsAllowed(request) && referralNames.has(referral) && isPagePath(page)) {
      record(env, 'newsletter_signup', page, referral, source);
    }
    return result(request, 'accepted', 200);
  } catch {
    return result(request, 'unavailable', 502);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const productDomain = productDomains.find(({ origin }) => origin === url.origin);
    if (request.method === 'GET' || request.method === 'HEAD') {
      const destination = publicProductURL(url.pathname);
      if (destination && (productDomain || url.origin === siteOrigin)) {
        destination.search = url.search;
        return Response.redirect(destination, 308);
      }
    }
    if (url.pathname === '/api/letters/status' && request.method === 'GET') {
      const configured = Boolean(env.MAILERLITE_API_KEY && env.MAILERLITE_GROUP_ID);
      return Response.json({ configured }, { headers: responseHeaders });
    }
    const isPlanner = url.pathname === plannerPath;
    if (isPlanner && request.method === 'GET') {
      return Response.json({ available: plannerAvailable(env) }, { headers: responseHeaders });
    }
    if (!isPlanner && url.pathname !== '/api/subscribe' && url.pathname !== '/api/analytics') {
      if (url.pathname.startsWith('/api/')) return new Response(null, { status: 404, headers: responseHeaders });
      const assetURL = new URL(url);
      if (productDomain && !/^\/(?:_astro\/|images\/|favicon\.svg$|robots\.txt$)/.test(url.pathname)) {
        if (!url.pathname.endsWith('/') && !url.pathname.split('/').at(-1)?.includes('.')) {
          assetURL.pathname += '/';
          return Response.redirect(assetURL, 308);
        }
        assetURL.pathname = productDomain.prefix + url.pathname;
      }
      const asset = await env.ASSETS.fetch(new Request(assetURL, request));
      if (env.PREVIEW_SITE !== 'true' || !asset.headers.get('Content-Type')?.includes('text/html')) return asset;
      const preview = new Response(asset.body, asset);
      preview.headers.set('X-Robots-Tag', 'noindex');
      return preview;
    }
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { ...responseHeaders, Allow: isPlanner ? 'GET, POST' : 'POST' } });
    }
    const origin = request.headers.get('Origin');
    if (origin !== url.origin || request.headers.get('Sec-Fetch-Site') === 'cross-site') {
      return new Response(null, { status: 403, headers: responseHeaders });
    }
    const isAnalytics = url.pathname === '/api/analytics';
    if (isAnalytics && (!env.ANALYTICS || !analyticsAllowed(request))) {
      return new Response(null, { status: 204, headers: responseHeaders });
    }
    const form = await parseForm(request, isPlanner ? 8192 : 4096).catch(() => undefined);
    if (isPlanner) return form ? planObjective(request, env, form) : plannerResponse({ status: 'invalid' }, 400);
    if (!form) return isAnalytics ? new Response(null, { status: 400, headers: responseHeaders }) : result(request, 'invalid', 400);
    if (!isAnalytics) return subscribe(request, env, form);
    const event = form.get('event') ?? '';
    const submittedPage = form.get('page') ?? '';
    const page = productDomain && submittedPage.startsWith('/') ? productDomain.prefix + submittedPage : submittedPage;
    const referral = form.get('referral') ?? '';
    const product = form.get('product') ?? '';
    if (isPagePath(page) && referralNames.has(referral)) {
      if (event === 'pageview' || (event === 'product_cta' && productNames.has(product))) {
        record(env, event, page, referral, event === 'product_cta' ? product : '');
      }
    }
    return new Response(null, { status: 204, headers: responseHeaders });
  },
};
