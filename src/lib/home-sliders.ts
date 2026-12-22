for (const root of document.querySelectorAll<HTMLElement>('[data-slider]')) {
  const track = root.querySelector<HTMLElement>('[data-slides]')!;
  const slides = [...track.children] as HTMLElement[];
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-select]');
  const count = root.querySelector('[data-count]');
  const controls = root.querySelector<HTMLElement>('[data-controls]')!;
  const format = (n: number) => String(n).padStart(2, '0');
  let current = -1;
  const sync = () => {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (!slides[index] || current === index) return;
    current = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    if (count) count.textContent = format(index + 1) + ' / ' + format(slides.length);
    slides.forEach((slide, i) => {
      slide.toggleAttribute('data-current', i === index);
      slide.inert = i !== index;
    });
  };
  const go = (index: number) => {
    const target = (index + slides.length) % slides.length;
    track.scrollTo({ left: target * track.clientWidth });
  };
  buttons.forEach((button, i) => button.addEventListener('click', () => go(i)));
  root.querySelector('[data-prev]')?.addEventListener('click', () => go(current - 1));
  root.querySelector('[data-next]')?.addEventListener('click', () => go(current + 1));
  root.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    if (track.contains(document.activeElement)) track.focus({preventScroll:true});
    go(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  track.addEventListener('scroll', sync, { passive: true });
  const followLink = () => {
    const index = slides.findIndex(slide => slide.id && '#' + slide.id === location.hash);
    if (index >= 0) go(index);
  };
  window.addEventListener('hashchange', followLink);
  controls.hidden = slides.length < 2;
  sync();
  followLink();
}
