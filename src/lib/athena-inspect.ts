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
    if (focus) tabs[index].focus();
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
      activate(index);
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
      activate(target, true);
    });
  });
  const fromHash = () => tabs.findIndex((tab) => tab.hash === location.hash);
  window.addEventListener('hashchange', () => {
    const index = fromHash();
    if (index >= 0) activate(index);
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
