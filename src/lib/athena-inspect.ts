for (const widget of document.querySelectorAll<HTMLElement>('[data-athena-inspect]')) {
  const list = widget.querySelector('[data-inspect-tabs]');
  const tabs = Array.from(list?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
  if (!list || !tabs.length || panels.some((panel) => !panel || !widget.contains(panel))) continue;

  const previous = widget.querySelector<HTMLButtonElement>('[data-inspect-previous]');
  const next = widget.querySelector<HTMLButtonElement>('[data-inspect-next]');
  const indicator = widget.querySelector<HTMLElement>('[data-inspect-current]');
  let current = 0;
  list.setAttribute('role', 'tablist');
  const vertical = list.hasAttribute('data-inspect-vertical');
  if (vertical) {
    const desktop = window.matchMedia('(min-width: 741px)');
    const setOrientation = () => list.setAttribute('aria-orientation', desktop.matches ? 'vertical' : 'horizontal');
    setOrientation();
    desktop.addEventListener('change', setOrientation);
  }
  for (const item of list.children) item.setAttribute('role', 'presentation');

  function activate(index: number, focus = false) {
    current = index;
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position]!.hidden = !selected;
    });
    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === tabs.length - 1;
    if (indicator) indicator.textContent = `${index + 1} of ${tabs.length} · ${tabs[index].dataset.label}`;
    if (focus) tabs[index].focus({ preventScroll: !!track });
    if (track && list instanceof HTMLElement && list.scrollWidth > list.clientWidth) {
      const tab = tabs[index];
      const shift = tab.getBoundingClientRect().left - list.getBoundingClientRect().left;
      list.scrollLeft += shift + (tab.offsetWidth - list.clientWidth) / 2;
    }
  }

  const track = widget.closest<HTMLElement>('[data-capability-track]');
  let select = activate;
  if (track) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let step = 0;
    let inset = 0;
    const offset = () => inset - track.getBoundingClientRect().top;
    const sync = () => {
      if (!step) return;
      const index = Math.max(0, Math.min(tabs.length - 1, Math.round(offset() / step)));
      if (index !== current) activate(index, tabs.includes(document.activeElement as HTMLAnchorElement));
    };
    select = (index, focus = false) => {
      activate(index, focus);
      if (step) window.scrollBy({ top: index * step - offset(), behavior: 'instant' });
    };
    const layout = () => {
      const height = document.documentElement.clientHeight;
      inset = Math.max(12, Math.round((height - widget.offsetHeight) / 2));
      step = motion.matches || widget.offsetHeight > height - 24 ? 0 : Math.round(height * 0.56);
      track.style.setProperty('--cap-height', widget.offsetHeight + 'px');
      track.style.setProperty('--cap-travel', (tabs.length - 1) * step + 'px');
      widget.style.setProperty('--cap-inset', inset + 'px');
      track.toggleAttribute('data-pinned', step > 0);
      sync();
    };
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', layout);
    motion.addEventListener('change', layout);
    new ResizeObserver(layout).observe(widget);
    window.addEventListener('load', () => {
      layout();
      const index = fromHash();
      if (index >= 0) select(index);
    }, { once: true });
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index]!;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', (event) => {
      event.preventDefault();
      select(index);
    });
    tab.addEventListener('keydown', (event) => {
      const target = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowDown: vertical ? (index + 1) % tabs.length : undefined,
        ArrowUp: vertical ? (index + tabs.length - 1) % tabs.length : undefined,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      select(target, true);
    });
  });
  const fromHash = () => tabs.findIndex((tab) => tab.hash === location.hash);
  window.addEventListener('hashchange', () => {
    const index = fromHash();
    if (index >= 0) select(index);
  });
  previous?.addEventListener('click', () => {
    if (current > 0) {
      activate(current - 1);
      if (current === 0) next?.focus();
    }
  });
  next?.addEventListener('click', () => {
    if (current < tabs.length - 1) {
      activate(current + 1);
      if (current === tabs.length - 1) previous?.focus();
    }
  });
  activate(Math.max(0, fromHash()));
  widget.dataset.ready = '';
}
