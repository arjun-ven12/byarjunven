import { subscriptionMessages, type SubscriptionStatus } from './subscription';

if (location.hostname.endsWith('.workers.dev') || ['localhost', '127.0.0.1'].includes(location.hostname)) {
  const availablePalettes = new Set(['original', 'refined', 'mineral', 'monochrome', 'warm-hybrid', 'balanced-hybrid', 'porcelain', 'editorial-white']);
  const requested = new URLSearchParams(location.search).get('palette');
  const storageKey = 'arjun-preview-palette';
  let palette = requested;
  try {
    if (requested && availablePalettes.has(requested)) sessionStorage.setItem(storageKey, requested);
    else if (!requested) palette = sessionStorage.getItem(storageKey);
  } catch {
    // Explicit preview links still work when browser storage is unavailable.
  }
  if (palette && availablePalettes.has(palette)) {
    if (palette === 'original') delete document.documentElement.dataset.palette;
    else document.documentElement.dataset.palette = palette;
    const background = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background);
  }
}


function referral() {
  const campaign = new URLSearchParams(window.location.search).get('utm_source')?.toLowerCase();
  const networks = new Set(['instagram', 'linkedin', 'github', 'x', 'twitter', 'facebook', 'newsletter']);
  if (campaign && networks.has(campaign)) return campaign === 'twitter' ? 'x' : campaign;
  if (!document.referrer) return campaign ? 'other' : 'direct';
  try {
    const host = new URL(document.referrer).hostname.toLowerCase();
    if (host === location.hostname) return 'internal';
    for (const [domain, name] of Object.entries({
      'instagram.com': 'instagram', 'linkedin.com': 'linkedin', 'lnkd.in': 'linkedin',
      'github.com': 'github', 'x.com': 'x', 'twitter.com': 'x', 't.co': 'x',
      'facebook.com': 'facebook', 'google.com': 'search', 'bing.com': 'search', 'duckduckgo.com': 'search',
    })) {
      if (host === domain || host.endsWith('.' + domain)) return name;
    }
    return 'other';
  } catch {
    return 'other';
  }
}

function analytics(event: 'pageview' | 'product_cta', product?: string) {
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  if (import.meta.env.DEV) return;
  const payload = new URLSearchParams({ event, page: location.pathname, referral: referral() });
  if (product) payload.set('product', product);
  navigator.sendBeacon?.('/api/analytics', payload);
}

declare global {
  interface Navigator { readonly globalPrivacyControl?: boolean; }
}

function highlightSection() {
  if (location.pathname !== '/') return;
  const headerCta = document.querySelector('.header-cta');
  if (location.hash === '#newsletter') headerCta?.setAttribute('aria-current', 'location');
  else headerCta?.removeAttribute('aria-current');
  for (const nav of document.querySelectorAll('.primary-nav, .mobile-nav')) {
    const anchors = nav.querySelectorAll<HTMLAnchorElement>('a');
    const active = Array.from(anchors).find((anchor) => anchor.hash && anchor.hash === location.hash);
    for (const anchor of anchors) {
      if (anchor === active) anchor.setAttribute('aria-current', 'location');
      else if (!active && anchor.getAttribute('href') === '/') anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    }
  }
}
highlightSection();
addEventListener('hashchange', highlightSection);

const mobileNav = document.querySelector<HTMLElement>('[data-mobile-nav]');
const more = mobileNav?.querySelector<HTMLDetailsElement>('details');
const moreToggle = more?.querySelector<HTMLElement>('summary');
if (mobileNav && more && moreToggle) {
  document.addEventListener('click', (event) => {
    if (!more.open || !(event.target instanceof Element)) return;
    if (!more.contains(event.target) || event.target.closest('a')) {
      if (more.contains(event.target)) moreToggle.focus({ preventScroll: true });
      more.open = false;
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !more.open) return;
    if (more.contains(document.activeElement)) moreToggle.focus();
    more.open = false;
  });
  document.addEventListener('focusin', (event) => {
    if (!(event.target instanceof HTMLElement) || mobileNav.contains(event.target)) return;
    more.open = false;
    const dock = mobileNav.getBoundingClientRect();
    const target = event.target.getBoundingClientRect();
    if (event.target.tabIndex >= 0 && dock.height && target.bottom > dock.top && target.top < innerHeight) {
      event.target.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  });
}

analytics('pageview');
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLElement>('[data-product-event]');
  if (link) analytics('product_cta', link.dataset.productEvent);
});

for (const form of document.querySelectorAll<HTMLFormElement>('[data-newsletter]')) {
  const paused = form.parentElement?.querySelector<HTMLElement>('[data-letters-paused]');
  if (paused) {
    fetch('/api/letters/status', { signal: AbortSignal.timeout(4000) })
      .then(async response => {
        if (!response.ok || (await response.json()).configured !== false) return;
        form.style.display = 'none';
        paused.hidden = false;
        const signoff = form.parentElement?.querySelector<HTMLElement>('.signoff');
        if (signoff) signoff.hidden = true;
      })
      .catch(() => { /* Preserve the regular submission path if this check fails. */ });
  }
  const status = form.querySelector<HTMLElement>('.form-status');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!status || !button) continue;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    status.dataset.state = 'pending';
    status.textContent = 'Subscribing…';
    button.disabled = true;
    try {
      const payload = new URLSearchParams();
      for (const [name, value] of new FormData(form)) {
        if (typeof value === 'string') payload.append(name, value);
      }
      payload.set('page', location.pathname);
      if (!navigator.globalPrivacyControl && navigator.doNotTrack !== '1') payload.set('referral', referral());
      const response = await fetch(form.action, {
        method: 'POST', headers: { Accept: 'application/json' }, body: payload, signal: AbortSignal.timeout(12000),
      });
      const result = await response.json() as { status?: SubscriptionStatus };
      const key = result?.status;
      const state = key && Object.hasOwn(subscriptionMessages, key) && (key === 'accepted') === response.ok
        ? key
        : 'unavailable';
      status.dataset.state = state;
      status.textContent = subscriptionMessages[state];
      if (state === 'accepted') form.reset();
    } catch {
      status.dataset.state = 'unavailable';
      status.textContent = subscriptionMessages.unavailable;
    } finally {
      button.disabled = false;
    }
  });
}

const reader = document.querySelector<HTMLElement>('[data-reader]');
const progress = reader?.querySelector<HTMLProgressElement>('.reading-progress');
if (reader && progress) {
  progress.hidden = false;
  let scheduled = false;
  function update() {
    if (!reader || !progress) return;
    const box = reader.getBoundingClientRect();
    const travel = Math.max(1, box.height - innerHeight);
    progress.value = Math.min(100, Math.max(0, Math.round(-box.top * 100 / travel)));
    scheduled = false;
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(reader);
  update();
}
