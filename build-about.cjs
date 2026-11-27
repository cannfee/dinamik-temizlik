function buildAboutPages() {
  const fs = require("fs");
  const path = require("path");
  const root = __dirname;
  const phone = "+90 531 958 47 08";
  const rawPhone = "+905319584708";
  const services = {
    tr: "/hizmetlerimiz/",
    en: "/en/services/"
  };
  const areas = [
    ["Beylikdüzü", "Beylikduzu", "beylikduzu-temizlik-sirketi", "beylikduzu-cleaning-company"],
    ["Esenyurt", "Esenyurt", "esenyurt-temizlik-sirketi", "esenyurt-cleaning-company"],
    ["Büyükçekmece", "Buyukcekmece", "buyukcekmece-temizlik-sirketi", "buyukcekmece-cleaning-company"],
    ["Bahçeşehir", "Bahcesehir", "bahcesehir-temizlik-sirketi", "bahcesehir-cleaning-company"],
    ["Başakşehir", "Basaksehir", "basaksehir-temizlik-sirketi", "basaksehir-cleaning-company"],
    ["Bakırköy & Florya", "Bakirkoy & Florya", "florya-bakirkoy-temizlik-sirketi", "florya-bakirkoy-cleaning-company"],
    ["Avcılar", "Avcilar", "avcilar-temizlik-sirketi", "avcilar-cleaning-company"],
    ["Küçükçekmece", "Kucukcekmece", "kucukcekmece-temizlik-sirketi", "kucukcekmece-cleaning-company"]
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  const page = lang => {
    const tr = lang === "tr";
    const story = tr
      ? "Dinamik Temizlik, İstanbul Avrupa Yakası’ndaki ev ve iş yerleri için planlı temizlik hizmetleri sunar. Her mekânın kullanım biçimi ve önceliği farklıdır; bu yüzden işe talebi dinleyerek, alanı ve beklentiyi netleştirerek başlarız."
      : "Dinamik Temizlik provides planned cleaning services for homes and workplaces across Istanbul’s European Side. Every space has different needs, so we begin by listening, understanding the property and agreeing on expectations.";
    const principles = tr ? [
      ["01", "Önce ihtiyacı anlarız", "Hizmet türünü, mekânın durumunu ve sizin için önemli noktaları öğreniriz."],
      ["02", "Kapsamı açıkça konuşuruz", "Teklif öncesinde yapılacak işleri ve varsa özel talepleri birlikte netleştiririz."],
      ["03", "Uygun yöntemi planlarız", "Yüzey, malzeme ve erişim koşullarını dikkate alarak iş planı oluştururuz."],
      ["04", "İletişimi sürdürürüz", "Randevu ve hizmet sürecindeki sorularınızı telefon veya WhatsApp üzerinden yanıtlarız."]
    ] : [
      ["01", "Understand your needs", "We ask about the service, property condition and the details that matter to you."],
      ["02", "Agree on scope", "Before quoting, we clarify the requested tasks and any special requirements."],
      ["03", "Plan an appropriate method", "We consider surfaces, materials and access when preparing the work plan."],
      ["04", "Keep communication clear", "You can contact us by phone or WhatsApp with questions about your request."]
    ];
    const process = tr ? [
      ["Talebinizi paylaşın", "Hizmet türü, ilçe ve mekân bilgilerini telefonla, WhatsApp’tan veya teklif formuyla iletin."],
      ["Kapsamı birlikte netleştirelim", "İstenen işleri, özel yüzeyleri ve ek talepleri konuşarak teklif için gerekli ayrıntıları tamamlayalım."],
      ["Randevu zamanını teyit edelim", "Uygunluk, kapsam ve tarih karşılıklı olarak netleştiğinde hizmet planı oluşturulur."]
    ] : [
      ["Tell us what you need", "Share the service, district and property details by phone, WhatsApp or the quote form."],
      ["Clarify the scope together", "Discuss requested tasks, delicate surfaces and additional requirements before the quote."],
      ["Confirm an appointment", "Once availability, scope and date are agreed, we can arrange the service plan."]
    ];
    const clothZones = tr ? [
      ["Kırmızı", "Banyo ve tuvalet", "Islak alanlar için ayrılan bezler diğer odalarda kullanılmaz.", "#c93442"],
      ["Sarı", "Mutfak ve gıda alanı", "Tezgâh ve gıda hazırlık yüzeyleri için ayrı bez kullanılır.", "#d39a11"],
      ["Mavi", "Cam ve aynalar", "Cam, ayna ve uygun parlak yüzeyler için ayrı bez tercih edilir.", "#1678b8"],
      ["Yeşil", "Salon ve odalar", "Yaşam alanlarındaki mobilya ve genel yüzeyler için ayrı bez kullanılır.", "#17845f"]
    ] : [
      ["Red", "Bathrooms and toilets", "Cloths assigned to wet areas are kept separate from other rooms.", "#c93442"],
      ["Yellow", "Kitchen and food areas", "Separate cloths are used for counters and food-preparation surfaces.", "#d39a11"],
      ["Blue", "Glass and mirrors", "A separate cloth is used for glass, mirrors and suitable polished surfaces.", "#1678b8"],
      ["Green", "Living areas and bedrooms", "Separate cloths are used for furniture and general surfaces in living spaces.", "#17845f"]
    ];
    const regionCards = areas.map(a => `<a class="about-region-card" href="${tr ? `/hizmet-bolgeleri/${a[2]}/` : `/en/service-areas/${a[3]}/`}"><span aria-hidden="true">⌖</span><strong>${esc(tr ? a[0] : a[1])}</strong><small>${tr ? "Bölge detaylarını inceleyin" : "Explore area details"} →</small></a>`).join("");
    const principleCards = principles.map(([number, title, desc]) => `<article class="about-principle"><span>${number}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></article>`).join("");
    const processCards = process.map(([title, desc], i) => `<article class="about-process-card"><span>0${i + 1}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></article>`).join("");
    const clothCards = clothZones.map(([color, zone, desc, tone]) => `<article class="about-cloth-card" style="--zone:${tone}"><span>${esc(color)}</span><h3>${esc(zone)}</h3><p>${esc(desc)}</p></article>`).join("");
    const t = (turkish, english) => tr ? turkish : english;
    return `<section class="page-hero about-hero"><div class="wrap"><div class="breadcrumbs"><a href="${tr ? "/" : "/en/"}">${t("Ana Sayfa", "Home")}</a> / ${t("Hakkımızda", "About us")}</div><span class="eyebrow">${t("DİNAMİK TEMİZLİK · ÇALIŞMA YAKLAŞIMIMIZ", "DİNAMİK TEMİZLİK · HOW WE WORK")}</span><h1>${t("Temizlikte açık plan, özenli uygulama.", "A clear plan. A careful clean.")}</h1><p class="hero-lead">${story}</p><div class="about-hero-actions"><a class="button button-primary" href="${tr ? "/fiyat-teklifi-al/" : "/en/get-a-quote/"}">${t("Teklif isteyin", "Request a quote")} →</a><a href="tel:${rawPhone}">${t("Bizi arayın", "Call us")} · ${phone}</a></div></div></section><section class="section wrap about-story"><div><span class="eyebrow">${t("HAKKIMIZDA", "ABOUT DINAMIK TEMİZLİK")}</span><h2>${t("Her mekâna aynı şablon değil, ihtiyacına uygun plan.", "A plan shaped around each space.")}</h2><p>${story}</p><p>${t("Konut temizliği, taşınma öncesi boş ev, tadilat sonrası, villa, ofis, koltuk ve buharlı temizlik taleplerini ayrı ayrı değerlendiriyoruz. Böylece yapılacak işler ve ayrıca konuşulması gereken ayrıntılar teklif aşamasında netleşiyor.", "We review home, move-in, post-renovation, villa, office, upholstery and steam-cleaning enquiries individually. This helps clarify which tasks are included and which details need separate discussion before a quote.")}</p><div class="about-facts"><div><strong>8</strong><span>${t("hizmet bölgesi", "service areas")}</span></div><div><strong>${t("Konut", "Home")}</strong><span>& ${t("iş yeri", "workplace")}</span></div><div><strong>${t("İhtiyaca göre", "Tailored")}</strong><span>${t("hizmet planı", "service planning")}</span></div></div></div><figure class="about-photo"><img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&h=900&q=84" alt="${t("Aydınlık bir evde temizlik hazırlığı", "Cleaning preparation in a bright home")}" width="1200" height="900" loading="lazy"><figcaption>${t("Talebe ve mekâna göre planlanan temizlik yaklaşımı", "Cleaning planned around your request and property")}</figcaption></figure></section><section class="section about-principles-section"><div class="wrap"><div class="section-head"><span class="eyebrow">${t("İŞ YAPIŞ BİÇİMİMİZ", "HOW WE WORK")}</span><h2>${t("Güven veren hizmet, net iletişimle başlar.", "Trust starts with clear communication.")}</h2><p>${t("Tekliften hizmet sonrasına kadar beklentileri açık tutan dört temel ilkeyle çalışıyoruz.", "We follow four simple principles to keep expectations clear from the first enquiry through service completion.")}</p></div><div class="about-principles-grid">${principleCards}</div></div></section><section class="section about-process-section"><div class="wrap"><div class="section-head"><span class="eyebrow">${t("TEKLİFTEN RANDEVUYA", "FROM ENQUIRY TO APPOINTMENT")}</span><h2>${t("Süreç nasıl ilerliyor?", "How the process works")}</h2><p>${t("Hizmet kapsamı ve uygunluk, talebiniz paylaşıldıktan sonra birlikte netleştirilir.", "Scope and availability are clarified together after you share your request.")}</p></div><div class="about-process-grid">${processCards}</div></div></section><section class="section about-cloth-section"><div class="wrap"><div class="about-cloth-heading"><div><span class="eyebrow">${t("ALANLARA GÖRE DÜZEN", "ZONE-BASED CLEANING")}</span><h2>${t("Renk kodlu bez düzeniyle alanları ayrı tutuyoruz.", "Color-coded cloths help keep work areas separate.")}</h2></div><p>${t("Kırmızı, sarı, mavi ve yeşil bezler farklı kullanım alanları için ayrılır. Bu düzen, bezlerin temizlik sırasında alanlar arasında gelişigüzel dolaşmasını önlemeye yardımcı olur.", "Red, yellow, blue and green cloths are assigned to different areas. This helps prevent cloths from moving casually between work zones during cleaning.")}</p></div><div class="about-cloth-grid">${clothCards}</div></div></section><section class="section wrap about-regions-section"><div class="section-head section-head-row"><div><span class="eyebrow">${t("HİZMET BÖLGELERİMİZ", "OUR SERVICE AREAS")}</span><h2>${t("İstanbul Avrupa Yakası’nda yanınızdayız.", "Serving Istanbul’s European Side.")}</h2><p>${t("Adres ve hizmet uygunluğunu talebinizi incelerken teyit ediyoruz.", "We confirm address and service availability while reviewing your enquiry.")}</p></div><a class="text-link" href="${tr ? "/hizmet-bolgeleri/" : "/en/service-areas/"}">${t("Tüm bölgeleri görüntüleyin →", "View all areas →")}</a></div><div class="about-regions-grid">${regionCards}</div></section><section class="about-final-cta"><div class="wrap"><div><span class="eyebrow">${t("BİRLİKTE PLANLAYALIM", "LET’S PLAN IT TOGETHER")}</span><h2>${t("Mekânınız için doğru kapsamı konuşalım.", "Let’s discuss the right scope for your space.")}</h2><p>${t("Hizmet türünüzü ve bölgenizi paylaşın; ihtiyaçlarınızı dinleyip sonraki adımı birlikte belirleyelim.", "Share your service and area. We’ll listen to your needs and agree on the next step together.")}</p></div><div><a class="button button-primary" href="${tr ? "/fiyat-teklifi-al/" : "/en/get-a-quote/"}">${t("Teklif formuna geçin", "Go to the quote form")} →</a><a class="about-phone" href="tel:${rawPhone}">${phone}</a></div></div></section>`;
  };
  for (const [lang, relative] of [["tr", "hakkimizda/index.html"], ["en", "en/about-us/index.html"]]) {
    const file = path.join(root, relative);
    let html = fs.readFileSync(file, "utf8");
    html = html.replace(/<main id="main">[\s\S]*?<\/main>/, `<main id="main">${page(lang)}</main>`);
    fs.writeFileSync(file, html, "utf8");
  }
}

buildAboutPages();
