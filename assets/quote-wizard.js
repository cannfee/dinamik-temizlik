(() => {
  const form = document.querySelector('#quote-form.quote-wizard');
  if (!form) return;

  const lang = form.dataset.lang === 'en' ? 'en' : 'tr';
  const steps = [...form.querySelectorAll('.quote-wizard-step')];
  const progress = [...form.querySelectorAll('[data-step-nav]')];
  const back = form.querySelector('[data-wizard-back]');
  const next = form.querySelector('[data-wizard-next]');
  const status = form.querySelector('.wizard-validation');
  const sqm = form.querySelector('[data-sqm]');
  let current = 1;
  let selectedSize = '';

  const copy = lang === 'en'
    ? {required:'Choose an option to continue.',none:'None selected',select:'Please complete your selections before sending.'}
    : {required:'Devam etmek için bir seçim yapın.',none:'Seçilmedi',select:'Göndermeden önce seçimlerinizi tamamlayın.'};

  const selected = name => form.elements.namedItem(name)?.value?.trim() || '';
  const setStatus = message => { if (status) status.textContent = message; };

  const updateSummary = () => {
    const values = {
      area: selected('area') || '—',
      service: selected('service') || '—',
      size: selected('size') || '—',
      extra: [...form.querySelectorAll('input[name="extra"]:checked')].map(input => input.value).join(', ') || copy.none
    };
    for (const [key, value] of Object.entries(values)) {
      const target = form.querySelector(`[data-summary="${key}"]`);
      if (target) target.textContent = value;
    }
  };

  const updateSteps = () => {
    form.style.setProperty('--wizard-progress', `${current * 25}%`);
    for (const section of steps) {
      const active = Number(section.dataset.step) === current;
      section.hidden = !active;
      section.classList.toggle('is-active', active);
    }
    progress.forEach(button => {
      const number = Number(button.dataset.stepNav);
      button.disabled = number > current;
      button.classList.toggle('is-current', number === current);
      button.classList.toggle('is-complete', number < current);
      button.setAttribute('aria-current', number === current ? 'step' : 'false');
    });
    if (back) back.hidden = current === 1;
    if (next) next.hidden = current === 4;
    setStatus(current === 4
      ? (lang === 'en' ? 'Check your request summary and continue on WhatsApp.' : 'Talep özetinizi kontrol edip WhatsApp’a geçin.')
      : copy.required);
    updateSummary();
  };

  const hasSelection = step => {
    if (step === 1) return Boolean(selected('area'));
    if (step === 2) return Boolean(selected('service'));
    if (step === 3) return Boolean(selected('size'));
    return true;
  };

  form.addEventListener('click', event => {
    const choice = event.target.closest('.wizard-choice');
    if (choice) {
      const group = choice.dataset.choiceGroup;
      const input = form.elements.namedItem(group);
      if (input) input.value = choice.dataset.value || '';
      if (group === 'size') selectedSize = choice.dataset.value || '';
      form.querySelectorAll(`.wizard-choice[data-choice-group="${group}"]`).forEach(item => {
        const active = item === choice;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateSummary();
      setStatus('');
    }

    if (event.target.closest('[data-wizard-next]')) {
      if (!hasSelection(current)) {
        setStatus(copy.required);
        form.querySelector('.quote-wizard-step.is-active .wizard-choice')?.focus();
        return;
      }
      current = Math.min(4, current + 1);
      updateSteps();
      form.querySelector('.quote-wizard-step.is-active h2')?.focus({preventScroll:true});
      form.scrollIntoView({behavior:'smooth',block:'start'});
    }

    if (event.target.closest('[data-wizard-back]')) {
      current = Math.max(1, current - 1);
      updateSteps();
      form.scrollIntoView({behavior:'smooth',block:'start'});
    }

    const stepButton = event.target.closest('[data-step-nav]');
    if (stepButton && !stepButton.disabled) {
      current = Number(stepButton.dataset.stepNav);
      updateSteps();
    }
  });

  sqm?.addEventListener('input', () => {
    const base = selectedSize;
    const amount = sqm.value.trim();
    const size = amount ? `${base} · ${lang === 'en' ? 'approx.' : 'yaklaşık'} ${amount} m²` : base;
    const field = form.elements.namedItem('size');
    if (field) field.value = size;
    updateSummary();
  });

  form.addEventListener('change', updateSummary);
  form.addEventListener('submit', event => {
    const missing = [1,2,3].find(step => !hasSelection(step));
    if (missing) {
      event.preventDefault();
      current = missing;
      updateSteps();
      setStatus(copy.select);
      form.scrollIntoView({behavior:'smooth',block:'start'});
    }
  }, true);

  updateSteps();
})();
