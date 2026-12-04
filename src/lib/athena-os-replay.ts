const stageDuration = 5_000;

for (const replay of document.querySelectorAll<HTMLElement>('[data-ao-demo]')) {
  const button = replay.querySelector<HTMLButtonElement>('[data-ao-play]');
  const controls = replay.querySelector<HTMLElement>('.ao-demo-controls');
  const progress = replay.querySelector<HTMLProgressElement>('[data-ao-progress]');
  const windowTitle = replay.querySelector<HTMLElement>('.ao-demo-viewport .am-window-bar > span:last-child');
  const position = replay.querySelector<HTMLElement>('[data-ao-position]');
  const announcement = replay.querySelector<HTMLElement>('[data-ao-announcement]');
  const stages = [...replay.querySelectorAll<HTMLElement>('[data-ao-step]')];
  const shots = [...replay.querySelectorAll<HTMLElement>('[data-ao-shot]')];
  const contexts = [...replay.querySelectorAll<HTMLElement>('[data-ao-context]')];
  if (!button || !controls || !position || !announcement || !stages.length || shots.length !== stages.length || contexts.length !== stages.length) continue;

  let current = 0;
  let timer: number | undefined;
  let finished = false;
  const formatStage = (number: number) => String(number).padStart(2, '0');

  function showStage(index: number) {
    current = index;
    stages.forEach((stage, i) => {
      if (i === index) stage.setAttribute('aria-current', 'step');
      else stage.removeAttribute('aria-current');
      shots[i].hidden = i !== index;
      contexts[i].hidden = i !== index;
    });
    if (progress) progress.value = index + 1;
    if (windowTitle) windowTitle.textContent = shots[index].dataset.windowTitle ?? '';
    position!.textContent = `${formatStage(index + 1)} / ${formatStage(stages.length)}`;
  }

  function tick() {
    if (current < stages.length - 1) {
      showStage(current + 1);
      return;
    }
    pause();
    finished = true;
    button!.textContent = 'Replay walkthrough';
    announcement!.textContent = 'Walkthrough complete.';
  }

  function pause() {
    window.clearInterval(timer);
    timer = undefined;
    button!.textContent = 'Resume walkthrough';
    announcement!.textContent = `Paused at stage ${current + 1} of ${stages.length}.`;
  }

  button.addEventListener('click', () => {
    if (timer !== undefined) {
      pause();
      return;
    }
    if (finished) showStage(0);
    finished = false;
    for (const image of replay.querySelectorAll('img')) image.loading = 'eager';
    timer = window.setInterval(tick, stageDuration);
    button.textContent = 'Pause walkthrough';
    announcement.textContent = 'Playing the illustrative walkthrough.';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer !== undefined) pause();
  });
  const jumpToStage = () => {
    const index = shots.findIndex((shot) => `#${shot.id}` === location.hash);
    if (index < 0) return;
    if (timer !== undefined) pause();
    showStage(index);
    finished = false;
    button.textContent = 'Play walkthrough';
    shots[index].scrollIntoView();
  };

  jumpToStage();
  window.addEventListener('hashchange', jumpToStage);
  controls.hidden = false;
}
