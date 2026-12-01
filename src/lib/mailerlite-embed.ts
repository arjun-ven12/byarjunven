type MailerLiteWindow = Window & {
  ml_webform_success_49304903?: () => void;
  ml_jQuery?: (element: HTMLFormElement) => { data(name: string): unknown };
};

const host = document.querySelector<HTMLElement>('[data-mailerlite]');
const embed = host?.querySelector<HTMLElement>('.ml-embedded');
const consent = host?.querySelector<HTMLTemplateElement>('[data-mailerlite-consent]');
const fallback = host?.querySelector<HTMLElement>('.embed-fallback');

if (host && embed && consent && fallback) {
  host.dataset.loading = '';
  const provider = window as MailerLiteWindow;
  const deadline = Date.now() + 8_000;
  let prepared: HTMLFormElement | undefined;

  const mount = () => {
    const form = embed.querySelector<HTMLFormElement>('form.ml-block-form');
    const email = form?.querySelector<HTMLInputElement>('input[type="email"]');
    const row = form?.querySelector<HTMLElement>('.ml-form-horizontalRow');
    const submit = row?.querySelector<HTMLButtonElement>('button.primary[type="submit"]');
    const loading = row?.querySelector<HTMLButtonElement>('button.loading');
    const success = embed.querySelector<HTMLElement>('.ml-form-successBody');

    if (form && email && row && submit && loading && success && prepared !== form) {
      prepared = form;
      // Use MailerLite's own AJAX handler with a POST so addresses stay out of request URLs.
      form.dataset.forcePost = 'true';
      form.dataset.requestDataType = 'json';
      form.removeAttribute('target');
      form.removeAttribute('data-redirect');
      form.querySelector('#redirect_url')?.remove();
      form.noValidate = false;
      email.required = true;
      email.id = 'email-home';
      email.placeholder = 'you@example.com';
      email.maxLength = 254;
      email.autocapitalize = 'off';
      email.spellcheck = false;

      const label = document.createElement('label');
      label.className = 'form-label';
      label.htmlFor = email.id;
      label.textContent = 'Email address';
      form.prepend(label);
      row.classList.add('signup-row');
      submit.classList.add('button', 'button-light');
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      submit.append(arrow);
      loading.classList.add('button', 'button-light');
      loading.textContent = 'Subscribing…';
      const error = document.createElement('p');
      error.className = 'ml-server-error form-status';
      error.dataset.state = 'invalid';
      error.setAttribute('role', 'status');
      form.append(consent.content.cloneNode(true), error);

      // Keep vendor validation and submission, while avoiding its preset layout and duplicate mobile button.
      embed.querySelectorAll('style, .ml-mobileButton-horizontal').forEach((element) => element.remove());
      const message = success.querySelector('p') ?? success.appendChild(document.createElement('p'));
      message.textContent = 'Check your inbox to confirm your subscription.';
      success.classList.add('form-status');
      success.dataset.state = 'accepted';
      success.tabIndex = -1;
      const confirmation = new MutationObserver(() => {
        if (getComputedStyle(success).display !== 'none') {
          success.focus();
          confirmation.disconnect();
        }
      });
      confirmation.observe(success, { attributes: true, attributeFilter: ['style'] });
    }

    if (prepared && provider.ml_jQuery?.(prepared).data('ml-submit-bound') && typeof provider.ml_webform_success_49304903 === 'function') {
      host.dataset.ready = '';
      host.dataset.settled = '';
    } else if (Date.now() < deadline) {
      setTimeout(mount, 100);
    } else {
      host.dataset.settled = '';
      fallback.hidden = false;
    }
  };

  mount();
}
