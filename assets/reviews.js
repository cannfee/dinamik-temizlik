(() => {
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const safeUrl = value => { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch (_) { return ''; } };
  const formatDate = value => {
    if (!value) return '';
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(document.documentElement.lang === 'en' ? 'en' : 'tr-TR', {month:'long',year:'numeric'}).format(date);
  };
  document.querySelectorAll('[data-review-section]').forEach(async section => {
    const track = section.querySelector('[data-reviews-track]');
    const empty = section.querySelector('[data-reviews-empty]');
    const count = section.querySelector('[data-reviews-count]');
    const previous = section.querySelector('[data-review-prev]');
    const next = section.querySelector('[data-review-next]');
    const en = document.documentElement.lang === 'en';
    let reviews = [];
    try {
      const response = await fetch('/assets/reviews.json', {cache:'no-cache'});
      if (response.ok) reviews = await response.json();
    } catch (_) { reviews = []; }
    if (!Array.isArray(reviews)) reviews = [];
    reviews = reviews.filter(item => item && item.reviewerName && ((item.isSample === true && typeof item.textTr === 'string' && typeof item.textEn === 'string') || (typeof item.text === 'string' && item.text.trim() && item.permission === true)));
    if (!reviews.length) return;
    const sampleCount = reviews.filter(item => item.isSample === true).length;
    count.textContent = sampleCount ? (en ? `${sampleCount} sample review texts · illustrative` : `${sampleCount} temsili yorum metni`) : (en ? `${reviews.length} customer ${reviews.length === 1 ? 'review' : 'reviews'}` : `${reviews.length} müşteri yorumu`);
    empty.hidden = true;
    track.innerHTML = reviews.map(review => {
      const isSample = review.isSample === true;
      const reviewText = isSample ? (en ? review.textEn : review.textTr) : review.text;
      const service = en ? (review.serviceEn || review.service) : review.service;
      const location = en ? (review.locationEn || review.location) : review.location;
      const rating = Math.max(1, Math.min(5, Number(review.rating) || 5));
      const date = formatDate(review.date);
      const sourceUrl = safeUrl(review.sourceUrl);
      return `<article class="review-card${isSample ? ' review-card-sample' : ''}"><div class="review-card-top">${isSample ? `<span class="review-sample-label">${en ? 'Illustrative draft · not a real review' : 'Temsili taslak · gerçek yorum değildir'}</span>` : `<span class="review-stars" aria-label="${rating} / 5">${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</span>`}${date ? `<time>${escapeHtml(date)}</time>` : ''}</div>${service ? `<span class="review-service">${escapeHtml(service)}</span>` : ''}<blockquote>“${escapeHtml(reviewText)}”</blockquote><div class="review-author"><span class="review-avatar" aria-hidden="true">${escapeHtml(String(review.reviewerName).trim().charAt(0).toLocaleUpperCase())}</span><div><strong>${escapeHtml(review.reviewerName)}</strong>${location ? `<small>${escapeHtml(location)}</small>` : ''}</div>${sourceUrl ? `<a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${en ? 'View original review' : 'Asıl yorumu görüntüle'}">↗</a>` : ''}</div></article>`;
    }).join('');
    const updateControls = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth - 2);
      previous.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    const step = () => Math.max(280, track.querySelector('.review-card')?.getBoundingClientRect().width + 16 || 360);
    previous.disabled = false;
    next.disabled = false;
    previous.addEventListener('click', () => track.scrollBy({left:-step(),behavior:'smooth'}));
    next.addEventListener('click', () => track.scrollBy({left:step(),behavior:'smooth'}));
    track.addEventListener('scroll', updateControls, {passive:true});
    window.addEventListener('resize', updateControls);
    let timer, paused = false;
    const stop = () => { paused = true; clearInterval(timer); };
    const start = () => {
      paused = false; clearInterval(timer);
      if (reviews.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => {
        if (paused || document.hidden) return;
        const max = track.scrollWidth - track.clientWidth;
        track.scrollTo({left:track.scrollLeft >= max - 4 ? 0 : track.scrollLeft + step(),behavior:'smooth'});
      }, 6000);
    };
    section.addEventListener('pointerenter', stop);
    section.addEventListener('pointerleave', start);
    section.addEventListener('focusin', stop);
    section.addEventListener('focusout', start);
    track.addEventListener('touchstart', stop, {passive:true});
    let dragPointer = null, dragStart = 0, scrollStart = 0, dragged = false;
    track.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragPointer = event.pointerId; dragStart = event.clientX; scrollStart = track.scrollLeft; dragged = false;
      track.setPointerCapture(event.pointerId); stop();
    });
    track.addEventListener('pointermove', event => {
      if (event.pointerId !== dragPointer) return;
      const delta = event.clientX - dragStart;
      if (Math.abs(delta) > 5) { dragged = true; track.classList.add('is-dragging'); event.preventDefault(); }
      track.scrollLeft = scrollStart - delta;
    });
    const releaseDrag = event => {
      if (event.pointerId !== dragPointer) return;
      dragPointer = null; track.classList.remove('is-dragging');
      setTimeout(() => { dragged = false; }, 0); start();
    };
    track.addEventListener('pointerup', releaseDrag);
    track.addEventListener('pointercancel', releaseDrag);
    track.addEventListener('click', event => { if (dragged) { event.preventDefault(); event.stopPropagation(); } }, true);
    start(); updateControls();
  });
})();
