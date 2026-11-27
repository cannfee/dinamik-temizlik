module.exports = function homeReviews(lang) {
  const tr = lang === 'tr';
  const waText = encodeURIComponent(tr
    ? 'Merhaba, aldığım temizlik hizmetiyle ilgili deneyimimi paylaşmak istiyorum.'
    : 'Hello, I would like to share feedback about the cleaning service I received.');
  return `<section class="reviews-section" aria-labelledby="reviews-title" data-review-section>
    <div class="wrap reviews-layout">
      <div class="reviews-intro">
        <span class="eyebrow">${tr ? 'MÜŞTERİ YORUMU TASLAKLARI' : 'CUSTOMER REVIEW COPY DRAFTS'}</span>
        <h2 id="reviews-title">${tr ? 'Müşteri yorumları' : 'Customer feedback'}</h2>
        <p>${tr ? 'Aşağıdaki metinler gönderdiğiniz taslaklardan hazırlanmıştır; gerçek müşteri değerlendirmesi değildir.' : 'The copy below is based on your supplied drafts; these are not genuine customer reviews.'}</p>
        <div class="reviews-status"><span class="reviews-status-dot" aria-hidden="true"></span><span>${tr ? 'Temsili içeriktir; gerçek müşteri yorumu, Google değerlendirmesi veya puanı değildir. Google İşletme profiliniz açılınca gerçek değerlendirmeler ayrıca eklenebilir.' : 'Illustrative copy only; these are not real customer reviews, Google reviews or ratings. Genuine reviews can be added when your Google Business Profile is available.'}</span></div>
        <a class="button button-whatsapp" href="https://wa.me/905319584708?text=${waText}" target="_blank" rel="noopener noreferrer">${tr ? 'Deneyiminizi paylaşın' : 'Share your experience'} <span aria-hidden="true">→</span></a>
      </div>
      <div class="reviews-panel" data-reviews-panel>
        <div class="reviews-toolbar"><span data-reviews-count>${tr ? 'Örnek yorum metinleri' : 'Sample review copy'}</span><div class="reviews-controls"><button type="button" data-review-prev aria-label="${tr ? 'Önceki metinler' : 'Previous examples'}" disabled>←</button><button type="button" data-review-next aria-label="${tr ? 'Sonraki metinler' : 'Next examples'}" disabled>→</button></div></div>
        <div class="reviews-track" data-reviews-track tabindex="0" aria-label="${tr ? 'Müşteri yorumları' : 'Customer reviews'}"></div>
        <div class="reviews-empty" data-reviews-empty><span aria-hidden="true">✦</span><strong>${tr ? 'Gerçek müşteri yorumları burada yer alacak.' : 'Genuine customer reviews will appear here.'}</strong><p>${tr ? 'Yayımlama izni alınmış gerçek geri bildirimler geldiğinde bu taslaklar değiştirilebilir.' : 'These drafts can be replaced when genuine feedback is received with permission to publish.'}</p></div>
      </div>
    </div>
    <script defer src="/assets/reviews.js"></script>
  </section>`;
};
