const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const domain = 'https://dinamiktemizlik.net';
const phone = '+90 531 958 47 08';
const articles = [
  {
    slug: 'istanbul-temizlik-fiyati-nasil-belirlenir',
    enSlug: 'cleaning-prices-istanbul-guide',
    tr: {
      title: 'İstanbul’da Temizlik Fiyatı Nasıl Belirlenir? 2026 Rehberi',
      desc: 'Ev ve iş yeri temizliğinde teklifin hangi bilgilere göre hazırlandığını öğrenin. Metrekare, eşya durumu, kapsam ve ek talepler için pratik rehber.',
      intro: 'Temizlik hizmetinde tek bir fiyat her ev ve iş yeri için doğru olmaz. İhtiyaç ve iş kapsamı netleştikçe teklif de daha anlaşılır hale gelir. Bu rehber, fiyat sorarken hangi bilgileri paylaşmanızın faydalı olacağını anlatır.',
      sections: [
        ['Teklifte hangi bilgiler etkili olur?', 'Alan büyüklüğü başlangıç noktasıdır; fakat tek başına yeterli değildir. Oda sayısı, eşya durumu, yüzeylerin mevcut hali ve temizliğin tek seferlik mi yoksa düzenli mi istendiği de değerlendirilir.', 'Boş ev, eşyalı ev, tadilat sonrası temizlik ve ofis temizliği farklı iş adımlarına sahip olabilir. Cam, dolap içleri, balkon, döşeme yıkama veya yüksek alanlar gibi ek talepler de kapsamı değiştirir.'],
        ['Teklif istemeden önce hazırlayın', 'Talebinizi hızla netleştirmek için hizmet türünü, ilçe ve mahalleyi, yaklaşık oda sayısını veya alan büyüklüğünü ve tercih ettiğiniz tarihi not edin. Tadilat kalıntısı ya da hassas yüzey varsa bunu baştan belirtin.', 'Mekânın birkaç fotoğrafını paylaşmak, özellikle yoğun kir, eşya durumu veya erişimi zor alanlar için ilk değerlendirmeyi kolaylaştırabilir. Fotoğraf göndermek zorunlu değildir; gerekli görülürse ek bilgi istenir.'],
        ['Teklifleri karşılaştırırken sorun', 'Yalnızca toplam tutara değil, fiyata hangi odaların ve iş adımlarının dahil olduğuna bakın. Malzeme, cam, dolap içleri ve ek hizmetlerin kapsamda olup olmadığını yazılı ya da mesajla netleştirin.', 'Randevu süresi, ödeme yöntemi ve kapsam dışı işler hakkında önceden konuşmak sonradan yaşanabilecek yanlış anlamaları azaltır. Belirsiz kalan kalemleri teklif onayından önce sorun.'],
        ['Size özel teklif nasıl alınır?', 'Dinamik Temizlik teklif formunda hizmet, alan, bölge ve tarih bilgilerini seçip WhatsApp’ta hazır mesaj oluşturabilirsiniz. Mesaj gönderilmeden önce açılır; bilgileri kontrol edip kendiniz gönderirsiniz.', 'Net fiyat, talep ve kapsam değerlendirildikten sonra paylaşılır. Bu sayfada sabit veya doğrulanmamış fiyat aralıkları vermiyoruz; her işin koşulu farklı olabilir.']
      ]
    },
    en: {
      title: 'How Cleaning Quotes Are Set in Istanbul: 2026 Guide',
      desc: 'Learn which details shape a home or office cleaning quote, from size and furnishing to scope and additional requests.',
      intro: 'One flat price cannot describe every home or workplace. A quote becomes clearer once the requested work is understood. This guide explains what information helps when requesting a cleaning quote.',
      sections: [
        ['What can affect a quote?', 'Property size is a starting point, but it is not the only factor. Room count, furnishing, surface condition and whether the service is one-off or recurring also matter.', 'An empty home, furnished home, post-renovation clean and office clean may involve different tasks. Requests such as windows, cabinet interiors, balconies, upholstery or hard-to-reach areas can change the scope.'],
        ['What to prepare before asking', 'Note the service, district and neighbourhood, approximate room count or size, and preferred date. Mention renovation residue or delicate finishes early.', 'A few photos can help with an initial review, especially where there is heavy buildup, furniture or difficult access. Photos are optional; we may ask for more details if needed.'],
        ['Questions to ask when comparing quotes', 'Look beyond the total and check which rooms and tasks are included. Confirm whether supplies, windows, cabinet interiors and additional services are part of the scope.', 'Discuss timing, payment and exclusions in advance. Ask about anything unclear before approving the quote.'],
        ['Requesting a tailored quote', 'Use the Dinamik Temizlik form to select the service, property, area and date. It prepares a WhatsApp message that opens for you to review before you send it.', 'A final price is shared after the request and scope are reviewed. We do not publish fixed or unverified price ranges because each job can differ.']
      ]
    }
  },
  {
    slug: 'insaat-sonrasi-temizlik-rehberi',
    enSlug: 'post-renovation-cleaning-guide',
    tr: {
      title: 'Tadilat Sonrası Temizlik Nasıl Planlanır?',
      desc: 'Tadilat sonrası ince toz, boya ve yüzey kalıntıları için temizlik öncesi hazırlık, kapsam ve hassas yüzey kontrolü rehberi.',
      intro: 'Tadilat bittikten sonra mekânda ince toz, ambalaj, bant ve farklı yüzeylerde kalıntılar bulunabilir. Temizliğe başlamadan önce işin kapsamını ve hassas yüzeyleri belirlemek, doğru yöntemi seçmeye yardımcı olur.',
      sections: [
        ['Önce mekânın durumunu değerlendirin', 'Ekiplerin güvenle çalışabileceği bir alan ve mümkünse tamamlanmış montajlar temizlik planını kolaylaştırır. Hâlâ süren boya, marangozluk veya tesisat işi varsa temizlik sonrası tekrar kirlenme olabileceğini hesaba katın.', 'Camda, zeminde veya armatürlerde boya, harç ya da silikon kalıntısı varsa bunları önceden belirtin. Her kalıntı her yüzeyden aynı yöntemle çıkarılamaz; yanlış müdahale çizik veya matlaşmaya yol açabilir.'],
        ['Oda oda bir kapsam belirleyin', 'Mutfakta dolap içleri, ankastre çevresi ve tezgâh; banyoda armatür, seramik ve erişilebilir derzler; yaşam alanlarında ise toz, kapı, pervaz ve zemin gibi kalemleri ayrı ayrı konuşun.', 'Camların iç ve dış yüzleri, balkon, depo ve ortak alanların dahil olup olmadığını da netleştirin. “İnşaat sonrası temizlik” ifadesi her işletmede aynı işleri kapsamayabilir.'],
        ['Hassas yüzeyleri koruyun', 'Doğal taş, cilalı ahşap, kaplama, özel cam ve hassas metal yüzeylerin türünü mümkünse ürün veya proje bilgisiyle paylaşın. Görünmeyen küçük bir alanda yöntem denemek değerlendirmeye yardımcı olabilir.', 'Ürün etiketleri ve yüzey üreticisinin bakım talimatları dikkate alınmalıdır. Kesici alet, aşındırıcı sünger veya uygun olmayan kimyasalı gelişigüzel kullanmayın.'],
        ['Teklif ve teslim kapsamını yazılı netleştirin', 'Alan fotoğrafları, oda sayısı, yapılacak işlerin listesi ve erişim koşulları teklifin daha isabetli hazırlanmasını sağlar. Kapsam dışı kalabilecek ağır kalıntıları ve ek işleri önceden sorun.', 'İş bittiğinde birlikte gözden geçirilecek noktaları önceden belirlemek, beklentilerin aynı olmasını sağlar.']
      ]
    },
    en: {
      title: 'How to Plan Post-Renovation Cleaning',
      desc: 'A practical guide to fine dust, paint residue, scope planning and delicate finishes after renovation.',
      intro: 'After renovation, a property may contain fine dust, packaging, tape and residue on different surfaces. Identifying the scope and delicate finishes helps determine a suitable approach.',
      sections: [
        ['Assess the space first', 'A clear work area and completed installations make planning easier. If painting, carpentry or plumbing is still in progress, account for the possibility of new dust after cleaning.', 'Mention paint, grout or silicone residue on glass, floors or fixtures in advance. Residue cannot always be removed the same way from every surface; the wrong method may scratch or dull a finish.'],
        ['Agree the scope room by room', 'Discuss cabinet interiors, appliance edges and counters in the kitchen; fixtures, tile and accessible grout in bathrooms; and dust, doors, trim and floors in living areas.', 'Also confirm whether glass, balconies, storage rooms and shared areas are included. “Post-renovation cleaning” does not mean the same tasks at every company.'],
        ['Protect delicate finishes', 'Share details about natural stone, polished wood, coated surfaces, specialty glass and delicate metals. Product or project information can help assess them.', 'Follow product labels and manufacturer care guidance. Avoid using blades, abrasive pads or unsuitable chemicals without checking the surface.'],
        ['Confirm scope and handover', 'Photos, room count, a task list and access details help prepare a more suitable quote. Ask in advance about heavy residue or additional work that may fall outside scope.', 'Agreeing on what to review at completion helps ensure everyone shares the same expectations.']
      ]
    }
  },
  {
    slug: 'buharli-temizlik-nedir-yuzey-secimi',
    enSlug: 'steam-cleaning-surface-guide',
    tr: {
      title: 'Buharlı Temizlik Nedir? Hangi Yüzeylerde Değerlendirilir?',
      desc: 'Buharlı temizlik yönteminin ne olduğunu, hangi yüzeylerde ön değerlendirme gerektiğini ve hizmet öncesi sorulacakları öğrenin.',
      intro: 'Buharlı temizlikte su buharı, uygun ekipmanla belirli yüzeylere uygulanır. Her malzeme ısı ve neme aynı tepkiyi vermediği için hizmet öncesi yüzey uygunluğu mutlaka değerlendirilmelidir.',
      sections: [
        ['Buhar uygulaması nasıl çalışır?', 'Cihaz suyu ısıtarak buhar üretir; operatör bu buharı ekipman ucuyla seçilen alana uygular. Kullanım şekli, cihazın özelliklerine ve yüzeyin bakım talimatlarına göre değişir.', 'Buhar her kiri tek başına çözmez ve bütün yüzeyleri dezenfekte ettiği varsayılmamalıdır. Sonuç; yüzey, kir türü, temas süresi, ekipman ve uygulama tekniğine bağlıdır.'],
        ['Yüzey uygunluğunu neden kontrol etmek gerekir?', 'Isıya, neme veya basınca hassas kaplamalar; cilalı ahşap, bazı laminatlar, boyalı yüzeyler ve belirli tekstiller için özel dikkat gerekir. Uygunluk konusunda emin değilseniz önce üretici bakım talimatlarını inceleyin.', 'Küçük ve görünmeyen bir alanda ön değerlendirme yapılması, görünüm veya kaplama açısından riskleri fark etmeye yardımcı olabilir. Buhar uygulaması her yüzey için doğru seçenek değildir.'],
        ['Hizmet öncesinde neleri paylaşmalı?', 'Temizlenecek alanı, malzeme türünü ve varsa yüzey bakım bilgilerini belirtin. Eski leke, hassas kaplama veya daha önce denenmiş ürünler varsa bunları da bildirin.', 'Teklif aşamasında hangi alanlara buhar uygulanabileceğini ve hangi alanlar için farklı bir yöntem gerekebileceğini sorun. Böylece hizmet kapsamı baştan anlaşılır olur.'],
        ['Beklentiyi gerçekçi tutun', 'Buharlı temizlik, bazı uygun yüzeylerde temizlik sürecinin bir parçası olabilir; profesyonel değerlendirme ve doğru ekipman seçiminin yerini tutmaz.', 'Dinamik Temizlik buharlı uygulama taleplerini yüzey ve kullanım amacına göre değerlendirir. Uygun alanlar ve yöntem, randevudan önce netleştirilir.']
      ]
    },
    en: {
      title: 'What Is Steam Cleaning? Choosing Suitable Surfaces',
      desc: 'Learn how steam cleaning works, why surfaces need an assessment and what to discuss before booking.',
      intro: 'Steam cleaning applies heated water vapour to selected surfaces with suitable equipment. Since materials react differently to heat and moisture, surface suitability should be assessed before service.',
      sections: [
        ['How does steam cleaning work?', 'A machine heats water to produce steam, which an operator applies through a selected tool. Use varies with equipment features and the surface care instructions.', 'Steam does not remove every type of soil on its own, and it should not be assumed to disinfect every surface. Results depend on the material, soil, contact time, equipment and technique.'],
        ['Why check surface suitability?', 'Finishes sensitive to heat, moisture or pressure, including polished wood, some laminates, painted finishes and certain textiles, need extra care. Check manufacturer guidance where suitability is uncertain.', 'An initial assessment on a small, inconspicuous area may help identify risks to appearance or finish. Steam is not the right option for every material.'],
        ['What to share before service', 'Describe the area, material and any care information. Mention old stains, delicate coatings or products that have already been tried.', 'Ask which areas are suitable for steam and which may need another method. This makes the agreed scope clearer.'],
        ['Set realistic expectations', 'Steam can be one part of cleaning suitable surfaces; it does not replace a professional assessment or suitable equipment selection.', 'Dinamik Temizlik reviews steam requests based on the surface and intended use. Suitable areas and methods are confirmed before booking.']
      ]
    }
  },
  {
    slug: 'tasinma-oncesi-bos-ev-temizlik-listesi',
    enSlug: 'empty-home-moving-checklist',
    tr: {
      title: 'Taşınmadan Önce Boş Ev Temizliği Kontrol Listesi',
      desc: 'Taşınma öncesi boş ev temizliğini oda oda planlayın: mutfak, banyo, camlar, dolaplar ve randevu öncesi hazırlık.',
      intro: 'Eşya taşınmadan önce boş ev temizliği yapmak, dolap ve zemin gibi alanlara erişimi kolaylaştırır. Aşağıdaki liste, hangi işleri talep edeceğinizi ve neleri önceden netleştireceğinizi planlamanıza yardımcı olur.',
      sections: [
        ['Randevu öncesi hazırlık', 'Elektrik ve suyun kullanılabilir olduğundan emin olun; anahtar teslimi, bina girişi ve otopark gibi erişim ayrıntılarını paylaşın. Evde devam eden montaj veya tadilat varsa temizlikten önce tamamlanıp tamamlanmayacağını belirtin.', 'Dolap içleri, balkon, camlar, ankastreler ve depo alanının dahil olup olmadığını önceden kararlaştırın. Boş ev temizliği her teklifte aynı kapsamda olmayabilir.'],
        ['Mutfak kontrolü', 'Tezgâh, lavabo, dış dolap yüzeyleri, ankastre çevresi ve zemin için hangi işlerin istendiğini listeleyin. Dolap içleri ve cihaz içleri ayrıca belirtilmelidir.', 'Yağ, yapışkan kalıntı veya hassas tezgâh malzemesi varsa fotoğraf ve bakım bilgisi paylaşın. Ürün seçimi yüzey talimatlarına uygun olmalıdır.'],
        ['Banyo ve yaşam alanları', 'Banyoda armatür, duş alanı, lavabo, klozet, seramik ve erişilebilir derzleri; diğer odalarda toz, kapı, pervaz, süpürgelik ve zeminleri değerlendirin.', 'Cam, pencere rayı, balkon ve yüksek alanları ayrı iş kalemi olarak konuşun. Güvenli erişim veya ek süre gerektirebilecek noktaları randevudan önce belirtin.'],
        ['İş bitiminde gözden geçirme', 'Beklentiniz öncelikle taşınmaya hazırlık mı, yoksa belirli alanların detaylı temizliği mi? Bu ayrımı teklif aşamasında paylaşın.', 'İş tamamlandığında öncelik verdiğiniz alanları birlikte gözden geçirin. Herhangi bir eksik fark ederseniz hizmet ekibiyle aynı gün iletişim kurun.']
      ]
    },
    en: {
      title: 'Empty Home Cleaning Checklist Before Moving',
      desc: 'Plan an empty-home clean room by room, including kitchen, bathroom, windows, cabinets and access before the appointment.',
      intro: 'Cleaning before belongings arrive makes areas such as cabinets and floors easier to reach. This checklist helps you plan requested tasks and details to confirm in advance.',
      sections: [
        ['Prepare before the appointment', 'Make sure water and electricity are available, and share access details such as keys, building entry and parking. Mention any installation or renovation work that may still be underway.', 'Agree in advance whether cabinet interiors, balconies, windows, appliances and storage spaces are included. Empty-home cleaning can have different scopes.'],
        ['Kitchen checklist', 'List what you need for counters, sink, cabinet exteriors, appliance edges and floors. Cabinet interiors and appliance interiors should be specified separately.', 'Share photos and care information for grease, sticky residue or delicate counter materials. Products should suit the surface guidance.'],
        ['Bathrooms and living areas', 'Consider fixtures, shower area, sink, toilet, tile and accessible grout in bathrooms; and dust, doors, trim, skirting and floors in other rooms.', 'Discuss glass, window tracks, balconies and high areas separately. Mention anything that may need safe access or extra time.'],
        ['Review at completion', 'Clarify whether the priority is move-in readiness or detailed work in selected areas. Share this during quoting.', 'Review priority areas together at completion. If you notice an omission, contact the service team promptly.']
      ]
    }
  },
  {
    slug: 'temizlik-sirketi-secerken-sorulacak-sorular',
    enSlug: 'choosing-cleaning-company',
    tr: {
      title: 'Temizlik Şirketi Seçerken Sorulacak 8 Soru',
      desc: 'Temizlik hizmeti almadan önce kapsam, ekipman, yüzey güvenliği, randevu, ödeme ve iletişim için sorabileceğiniz pratik sorular.',
      intro: 'Temizlik hizmeti seçerken yalnızca fiyatı değil, hizmetin nasıl planlandığını da anlamak önemlidir. Bu sorular farklı teklifleri benzer kapsamda karşılaştırmanıza ve beklentileri baştan netleştirmenize yardımcı olur.',
      sections: [
        ['Kapsam ve hazırlık', '1. Hangi odalar ve işler teklife dahil? 2. Cam, dolap içi, balkon veya cihaz temizliği ayrıca mı planlanıyor? 3. Randevu öncesinde hangi hazırlıkları yapmalıyım?', 'Bu sorular hizmet sınırlarını ve sizin yapmanız gereken hazırlıkları görünür kılar. Kapsamın mesaj veya teklif metninde yazılı olmasını isteyebilirsiniz.'],
        ['Yöntem ve yüzeyler', '4. Hassas yüzeyler için uygun yöntemi nasıl belirlersiniz? 5. Malzeme ve ekipman hizmete dahil mi? 6. Daha önce leke çıkarıcı kullanılmışsa bunu paylaşmalı mıyım?', 'Yüzey türünü ve mevcut lekeyi doğru anlatmak uygun yöntemin değerlendirilmesini kolaylaştırır. Bir yöntem her kumaş veya zemin için uygun olmayabilir.'],
        ['Zaman ve iletişim', '7. Tahmini süre ve randevu saati nasıl belirleniyor? 8. Kapsam veya erişim bilgisi değişirse kiminle iletişim kurmalıyım?', 'Özellikle ofis, büyük konut ve tadilat sonrası işlerde programı ve erişim düzenini önceden konuşmak faydalıdır.'],
        ['Teklifleri adil karşılaştırın', 'Her işletmeye aynı oda sayısını, iş listesini ve ek talepleri gönderin. Böylece teklifleri yalnızca toplam tutarla değil, kapsam ve hizmet koşullarıyla da değerlendirebilirsiniz.', 'Dinamik Temizlik talep formu hizmet, alan, bölge ve tarih bilgilerini WhatsApp mesajına aktarır. Mesajı göndermeden önce gözden geçirip düzenleyebilirsiniz.']
      ]
    },
    en: {
      title: '8 Questions to Ask Before Choosing a Cleaning Company',
      desc: 'Questions about scope, equipment, delicate surfaces, scheduling, payment and communication before booking cleaning.',
      intro: 'When choosing a cleaning service, it helps to understand how the work will be planned as well as the price. These questions make it easier to compare quotes on a similar scope and set expectations early.',
      sections: [
        ['Scope and preparation', '1. Which rooms and tasks are included? 2. Are windows, cabinet interiors, balconies or appliance cleaning separate? 3. What should I prepare before the appointment?', 'These questions clarify boundaries and any preparation you need to do. You can ask for the scope in writing or in the quote message.'],
        ['Methods and surfaces', '4. How do you choose a method for delicate surfaces? 5. Are supplies and equipment included? 6. Should I mention stain removers used previously?', 'Accurate details about material and stains help assess a suitable method. One method may not suit every fabric or floor.'],
        ['Timing and communication', '7. How are appointment time and estimated duration decided? 8. Who should I contact if scope or access details change?', 'It is useful to discuss scheduling and access in advance, especially for offices, large homes and post-renovation work.'],
        ['Compare quotes fairly', 'Send each company the same room count, task list and additional requests. Then compare scope and service conditions, not only the total.', 'The Dinamik Temizlik form puts service, property, area and date details into a WhatsApp message. You can review and edit it before sending.']
      ]
    }
  },
  {
    slug: 'ofis-temizligi-planlama-rehberi',
    enSlug: 'office-cleaning-planning-guide',
    tr: {
      title: 'Ofis Temizliği Nasıl Planlanır? İşletmeler İçin Rehber',
      desc: 'Ofis temizliği sıklığı, ortak alanlar, çalışma saatleri ve görev kapsamını planlamak için işletmelere pratik rehber.',
      intro: 'Ofis temizliği planı; çalışan sayısı, ziyaretçi trafiği, kullanım yoğunluğu ve çalışma düzenine göre şekillenir. İyi tanımlanmış bir iş listesi hem günlük işleyişi korur hem de hizmetin ölçülebilir olmasını sağlar.',
      sections: [
        ['Öncelikli alanları belirleyin', 'Giriş, toplantı odaları, ortak mutfak, tuvalet ve yoğun kullanılan geçiş alanlarının kullanım sıklığını değerlendirin. Her alan aynı sıklıkta veya aynı yöntemle temizlenmek zorunda değildir.', 'Elektronik ekipman ve çalışan masaları için işletme içi kuralları paylaşın. Kişisel eşya ve evrakların nasıl ele alınacağını açıkça belirleyin.'],
        ['Zaman ve erişim düzeni', 'Temizlik mesai öncesi, sonrası veya işletmeye uygun başka bir zaman aralığında planlanabilir. Bina giriş kartı, alarm, asansör ve kapalı alan erişim kurallarını önceden netleştirin.', 'Ofiste müşteri kabul saatleri veya belirli günlerde yoğunluk varsa programı buna göre konuşun. Tek seferlik hizmet ile periyodik planın ihtiyaçları farklı olabilir.'],
        ['İş listesini somutlaştırın', 'Masa ve ortak yüzeyler, mutfak, sanitasyon alanları, zeminler, camlar ve çöp boşaltma gibi görevleri tek tek belirtin. Tüketim malzemelerinin temini ve yenilenmesi de ayrı bir sorudur.', 'Beklenti değiştiğinde listenin nasıl güncelleneceğini ve ek işlerin nasıl onaylanacağını kararlaştırın. Bu yaklaşım yönetici ve hizmet ekibi için ortak bir referans oluşturur.'],
        ['İlk görüşmede paylaşılacak bilgiler', 'Yaklaşık metrekare, kat ve oda sayısı, çalışan/ziyaretçi trafiği, uygun saatler, erişim koşulları ve özel yüzey bilgileri teklif değerlendirmesini kolaylaştırır.', 'Dinamik Temizlik tek seferlik veya periyodik ofis temizliği taleplerini işyerinin büyüklüğü ve kullanım yoğunluğuna göre değerlendirir. Program ve kapsam teklif aşamasında netleştirilir.']
      ]
    },
    en: {
      title: 'How to Plan Office Cleaning: A Guide for Businesses',
      desc: 'A practical guide to planning office cleaning frequency, shared spaces, working hours and task scope.',
      intro: 'An office cleaning plan depends on staff, visitor traffic, usage and working patterns. A clear task list supports daily operations and makes the service easier to review.',
      sections: [
        ['Identify priority areas', 'Consider how often entrances, meeting rooms, shared kitchens, washrooms and high-traffic routes are used. Not every area needs the same frequency or method.', 'Share internal rules for electronics and desks. Clarify how personal items and documents should be handled.'],
        ['Schedule and access', 'Cleaning can be planned before or after working hours, or another suitable time. Confirm building access, alarm, lift and restricted-area rules in advance.', 'Discuss busy days and customer hours when scheduling. One-off and recurring services may have different requirements.'],
        ['Make the task list specific', 'List desks and shared surfaces, kitchens, washrooms, floors, windows and waste removal separately. Supply replenishment is another item to confirm.', 'Agree how the list can be updated and how extra work will be approved. This gives the manager and service team a shared reference.'],
        ['What to share at the first discussion', 'Approximate area, floors and room count, staff and visitor traffic, suitable hours, access rules and special surfaces help assess a quote.', 'Dinamik Temizlik reviews one-off or recurring office requests based on workplace size and usage. Scope and schedule are confirmed during quoting.']
      ]
    }
  }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const trRoot = '/blog/';
const enRoot = '/en/blog/';
const staticHeader = (lang, current) => {
  const tr = lang === 'tr';
  const home = tr ? '/' : '/en/';
  const services = tr ? '/hizmetlerimiz/' : '/en/services/';
  const areas = tr ? '/hizmet-bolgeleri/' : '/en/service-areas/';
  const about = tr ? '/hakkimizda/' : '/en/about-us/';
  const contact = tr ? '/iletisim/' : '/en/contact/';
  const quote = tr ? '/fiyat-teklifi-al/' : '/en/get-a-quote/';
  const blog = tr ? trRoot : enRoot;
  const faq = tr ? '/sss/' : '/en/faq/';
  return `<a class="skip-link" href="#main">${tr ? 'İçeriğe geç' : 'Skip to content'}</a><header class="site-header"><div class="wrap header-inner"><a class="brand" href="${home}"><span class="brand-mark">d<span>.</span></span><span>dinamik<span class="brand-sub">TEMİZLİK</span></span></a><button class="menu-toggle" aria-label="${tr ? 'Menüyü aç' : 'Open menu'}" aria-expanded="false">☰</button><nav class="main-nav"><a href="${home}">${tr ? 'Ana Sayfa' : 'Home'}</a><a href="${services}">${tr ? 'Hizmetler' : 'Services'}</a><a href="${areas}">${tr ? 'Bölgeler' : 'Areas'}</a><a href="${blog}"${current === 'blog' ? ' aria-current="page"' : ''}>${tr ? 'Rehber' : 'Guides'}</a><a href="${faq}">${tr ? 'SSS' : 'FAQ'}</a><a href="${about}">${tr ? 'Hakkımızda' : 'About'}</a><a href="${contact}">${tr ? 'İletişim' : 'Contact'}</a><a class="language-switch" href="${tr ? '/en/blog/' : '/blog/'}">${tr ? 'EN' : 'TR'}</a><a class="button button-primary nav-cta" href="${quote}">${tr ? 'Teklif alın' : 'Get a quote'}</a></nav></div></header>`;
};
const footer = lang => `<section class="cta-band"><div><span class="eyebrow eyebrow-light">${lang === 'tr' ? 'Size özel planlama' : 'A plan for your space'}</span><h2>${lang === 'tr' ? 'Temizlik ihtiyacınızı birlikte netleştirelim.' : 'Let’s clarify your cleaning needs.'}</h2><p>${lang === 'tr' ? 'Hizmet türü, konum ve tercih ettiğiniz zamanı paylaşın; kapsam ve teklif için görüşelim.' : 'Share the service, location and preferred time to discuss scope and a quote.'}</p></div><div class="cta-actions"><a class="button button-light" href="${lang === 'tr' ? '/fiyat-teklifi-al/' : '/en/get-a-quote/'}">${lang === 'tr' ? 'Teklif isteyin' : 'Request a quote'}</a><a class="button button-outline-light" href="tel:+905319584708">${phone}</a></div></section><footer class="site-footer"><div class="wrap footer-grid"><div><a class="brand brand-light" href="${lang === 'tr' ? '/' : '/en/'}"><span class="brand-mark">d<span>.</span></span><span>dinamik<span class="brand-sub">TEMİZLİK</span></span></a><p>${lang === 'tr' ? 'İstanbul Avrupa Yakası’nda ev ve iş yerleri için planlı temizlik hizmetleri.' : 'Planned cleaning services for homes and workplaces on Istanbul’s European Side.'}</p></div><div><h3>${lang === 'tr' ? 'Keşfedin' : 'Explore'}</h3><a href="${lang === 'tr' ? '/hizmetlerimiz/' : '/en/services/'}">${lang === 'tr' ? 'Hizmetler' : 'Services'}</a><a href="${lang === 'tr' ? '/hizmet-bolgeleri/' : '/en/service-areas/'}">${lang === 'tr' ? 'Bölgeler' : 'Areas'}</a><a href="${lang === 'tr' ? '/sss/' : '/en/faq/'}">${lang === 'tr' ? 'Sık sorulanlar' : 'FAQs'}</a><a href="${lang === 'tr' ? '/blog/' : '/en/blog/'}">${lang === 'tr' ? 'Temizlik rehberi' : 'Cleaning guides'}</a></div><div><h3>${lang === 'tr' ? 'İletişim' : 'Contact'}</h3><a href="tel:+905319584708">${phone}</a><a href="https://wa.me/905319584708" target="_blank" rel="noopener">WhatsApp</a></div></div><div class="wrap footer-bottom"><span>© 2026 Dinamik Temizlik</span><a href="${lang === 'tr' ? '/hizmet-sartnamesi/' : '/en/terms-of-service/'}">${lang === 'tr' ? 'Hizmet şartları' : 'Terms of service'}</a></div></footer><div class="mobile-bar"><a class="mobile-wa" href="https://wa.me/905319584708" target="_blank" rel="noopener">WhatsApp</a><a class="mobile-call" href="tel:+905319584708">${lang === 'tr' ? 'Telefonla görüş' : 'Call us'}</a></div>`;
function page(lang, title, description, pathName, alternate, body, schema = '') {
  const langLong = lang === 'tr' ? 'tr' : 'en';
  return `<!doctype html><html lang="${langLong}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#12203d"><link rel="canonical" href="${domain}${pathName}"><link rel="alternate" hreflang="${langLong}" href="${domain}${pathName}"><link rel="alternate" hreflang="${lang === 'tr' ? 'en' : 'tr'}" href="${domain}${alternate}"><link rel="alternate" hreflang="x-default" href="${domain}${lang === 'tr' ? pathName : alternate}"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/premium.css"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"><script defer src="/assets/site.js"></script>${schema}</head><body>${staticHeader(lang, pathName === (lang === 'tr' ? trRoot : enRoot) ? 'blog' : '')}<main id="main">${body}</main>${footer(lang)}</body></html>`;
}
function cards(lang) {
  return articles.map(a => {
    const data = a[lang];
    const href = `${lang === 'tr' ? trRoot : enRoot}${lang === 'tr' ? a.slug : a.enSlug}/`;
    return `<article class="guide-card"><span class="eyebrow">${lang === 'tr' ? 'Temizlik rehberi' : 'Cleaning guide'}</span><h2><a href="${href}">${esc(data.title)}</a></h2><p>${esc(data.desc)}</p><a class="text-link" href="${href}">${lang === 'tr' ? 'Rehberi oku →' : 'Read the guide →'}</a></article>`;
  }).join('');
}
function hub(lang, kind) {
  const tr = lang === 'tr';
  if (kind === 'blog') {
    const title = tr ? 'Temizlik Rehberi: Ev, Ofis ve Taşınma İçin Bilgiler' : 'Cleaning Guides for Homes, Offices and Moving';
    const desc = tr ? 'Temizlik hizmeti seçimi, fiyat teklifi, boş ev, tadilat sonrası ve ofis temizliği hakkında pratik rehberler.' : 'Practical guides to cleaning quotes, empty homes, post-renovation cleaning and office cleaning.';
    const body = `<section class="page-hero"><div class="wrap"><div class="breadcrumbs"><a href="${tr ? '/' : '/en/'}">${tr ? 'Ana Sayfa' : 'Home'}</a> / ${tr ? 'Temizlik Rehberi' : 'Cleaning Guides'}</div><span class="eyebrow">${tr ? 'Bilgi merkezi' : 'Information centre'}</span><h1>${title}</h1><p class="hero-lead">${desc}</p></div></section><section class="section wrap guide-index"><div class="guide-intro"><h2>${tr ? 'İhtiyacınıza göre bilgi edinin.' : 'Find guidance for your needs.'}</h2><p>${tr ? 'Hizmet kapsamı ve hazırlık her mekânda farklı olabilir. Rehberlerimiz doğru soruları sormanıza ve teklif öncesi bilgileri hazırlamanıza yardımcı olur.' : 'Scope and preparation can vary by property. Our guides help you ask the right questions and prepare information for a quote.'}</p></div><div class="guide-grid">${cards(lang)}</div><p class="muted-note">${tr ? 'Rehberlerdeki bilgiler genel bilgilendirme amaçlıdır. Nihai hizmet kapsamı, yüzey özellikleri ve talebiniz teklif öncesinde ayrıca değerlendirilir.' : 'Guides provide general information. Final scope, surface requirements and your request are reviewed when quoting.'}</p></section>`;
    return {title: `${tr ? 'Temizlik Rehberi' : 'Cleaning Guides'} | Dinamik Temizlik`, desc, body};
  }
  if (kind === 'services') {
    const title = tr ? 'Ev ve İş Yerleri İçin Temizlik Hizmetleri' : 'Cleaning Services for Homes and Workplaces';
    const desc = tr ? 'Ev, boş ev, tadilat sonrası, villa, ofis, mutfak ve banyo, koltuk ve buharlı temizlik hizmetlerimizi keşfedin.' : 'Explore home, empty-home, post-renovation, villa, office, kitchen and bathroom, upholstery and steam cleaning.';
    const serviceLinks = tr ? [
      ['Ev Temizliği','ev-temizligi','Eşyalı evler için alan ve önceliklere göre planlanan temizlik.'],['Boş Ev Temizliği','bos-ev-temizligi','Taşınma öncesi ve sonrası boş mekân temizliği.'],['İnşaat Sonrası Temizlik','insaat-sonrasi-temizlik','Tadilat veya inşaat sonrası yüzey ve ince toz temizliği.'],['Villa & Rezidans Temizliği','villa-rezidans-temizligi','Geniş ve çok katlı yaşam alanları için kapsam planı.'],['Ofis & İşyeri Temizliği','ofis-isyeri-temizligi','İşleyiş ve kullanım yoğunluğuna uygun ofis temizliği.'],['Mutfak & Banyo Detaylı Temizliği','mutfak-banyo-detayli-temizlik','Ev temizliği kapsamında mutfak ve banyo yüzeylerinin ihtiyaca göre planlanması.'],['Koltuk & Yatak Yıkama','koltuk-yatak-yikama','Kumaş ve eşyanın durumuna göre yerinde temizlik.'],['Buharlı Temizlik','buharli-dezenfeksiyon','Yüzey uygunluğu değerlendirilerek buharlı uygulama.']
    ] : [
      ['Home Cleaning','home-cleaning','Cleaning planned around the areas and priorities in your home.'],['Empty Home Cleaning','move-in-out-cleaning','Empty-property cleaning before or after a move.'],['Post-Renovation Cleaning','post-construction-cleaning','Surface and fine-dust cleaning after renovation or construction.'],['Villa & Residence Cleaning','villa-residence-cleaning','Scope planning for larger and multi-storey homes.'],['Office & Workplace Cleaning','office-commercial-cleaning','Office cleaning suited to operations and usage.'],['Kitchen & Bathroom Cleaning','kitchen-bathroom-cleaning','Kitchen and bathroom surfaces planned as part of home cleaning.'],['Sofa & Mattress Cleaning','sofa-mattress-washing','On-site cleaning based on fabric and condition.'],['Steam Cleaning','steam-disinfection','Steam application after surface suitability review.']
    ];
    const serviceImages = [
      ['photo-1581578731548-c64695cc6952','Aydınlık bir evde temizlik hazırlığı','Cleaning preparation in a bright home'],
      ['photo-1600210492486-724fe5c67fb0','Taşınmaya hazır boş ve aydınlık daire','Bright empty apartment ready for moving'],
      ['photo-1503387762-592deb58ef4e','Tadilat sonrası temizlenen modern iç mekân','Modern interior after renovation cleanup'],
      ['photo-1600607687920-4e2a09cf159d','Geniş camlı modern villa yaşam alanı','Modern villa living space with large windows'],
      ['photo-1497366216548-37526070297c','Düzenli ve aydınlık ofis çalışma alanı','Bright and organised office workspace'],
      ['https://images.pexels.com/photos/4239116/pexels-photo-4239116.jpeg?auto=compress&cs=tinysrgb&w=1200','Banyoda lavabo temizliği','A bathroom sink being cleaned'],
      ['photo-1555041469-a586c61ea9bc','Kumaş koltuk ve aydınlık oturma alanı','Fabric sofa in a bright living space'],
      ['photo-1527515637462-cff94eecc1ac','Temizlik ekipmanları ve mikrofiber bezler','Cleaning equipment and microfiber cloths']
    ];
    const items = serviceLinks.map((s,i) => {
      const [photo,altTr,altEn] = serviceImages[i];
      const href = tr ? `/hizmetlerimiz/${s[1]}/` : `/en/services/${s[1]}/`;
      const alt = tr ? altTr : altEn;
      const src = photo.startsWith('http') ? photo : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1000&h=620&q=82`;
      return `<article class="guide-card service-guide-card"><a class="service-guide-image" href="${href}" aria-label="${esc(s[0])}"><img src="${src}" alt="${esc(alt)}" loading="lazy" width="1000" height="620"><span>${tr ? 'Hizmet' : 'Service'}</span></a><div class="service-guide-copy"><h2><a href="${href}">${esc(s[0])}</a></h2><p>${esc(s[2])}</p><a class="text-link" href="${href}">${tr ? 'Hizmet detayları →' : 'Service details →'}</a></div></article>`;
    }).join('');
    const body = `<section class="page-hero"><div class="wrap"><div class="breadcrumbs"><a href="${tr ? '/' : '/en/'}">${tr ? 'Ana Sayfa' : 'Home'}</a> / ${tr ? 'Hizmetler' : 'Services'}</div><span class="eyebrow">${tr ? 'Hizmet dizini' : 'Service directory'}</span><h1>${title}</h1><p class="hero-lead">${desc} ${tr ? 'Kapsam, mekânın durumu ve talebinize göre teklif aşamasında netleştirilir.' : 'Scope is confirmed during quoting based on the property and your request.'}</p></div></section><section class="section wrap"><div class="guide-grid">${items}</div><div class="guide-callout"><h2>${tr ? 'Hangi hizmet uygun olduğundan emin değil misiniz?' : 'Not sure which service is right?'}</h2><p>${tr ? 'Mekânı ve önceliklerinizi anlatın; kapsamı birlikte belirleyelim.' : 'Tell us about the space and your priorities so we can clarify the scope together.'}</p><a class="button button-primary" href="${tr ? '/fiyat-teklifi-al/' : '/en/get-a-quote/'}">${tr ? 'Teklif isteyin' : 'Request a quote'}</a></div></section>`;
    return {title: `${title} | Dinamik Temizlik`, desc, body};
  }
  const title = tr ? 'Temizlik Hizmetleri Hakkında Sık Sorulan Sorular' : 'Cleaning Service Frequently Asked Questions';
  const desc = tr ? 'Temizlik kapsamı, teklif, malzeme, randevu, yüzeyler ve hizmet bölgeleri hakkında sık sorulan soruların yanıtları.' : 'Answers about cleaning scope, quotes, supplies, appointments, surfaces and service areas.';
  const qa = tr ? [
    ['FİYATLANDIRMA','Temizlik fiyatı nasıl belirleniyor?','Fiyat; mekânın büyüklüğü, mevcut durumu, istenen işler ve ek alanlara göre hazırlanır. Oda sayısı tek başına her zaman yeterli bilgi olmayabilir. Talebinizi inceledikten sonra kapsamı ve fiyatı sizinle netleştiririz.'],
    ['TEKLİF','Teklif almak için hangi bilgileri paylaşmalıyım?','Hizmet türü, ilçe ve mahalle, yaklaşık oda sayısı veya metrekare, eşyalı/boş olma durumu ve tercih ettiğiniz tarih ilk değerlendirmeye yardımcı olur. Özel yüzey veya yoğun kalıntı varsa bunu da belirtin.'],
    ['TEKLİF','Web sitesindeki form kesin fiyat verir mi?','Form, seçtiğiniz bilgileri kontrol edip WhatsApp üzerinden bize iletmeniz için hazırlar. Kesin fiyat ve hizmet kapsamı, talebinizin ayrıntıları değerlendirildikten sonra paylaşılır.'],
    ['REZERVASYON','Teklif formunu göndermek randevuyu kesinleştirir mi?','Hayır. Form bir talep mesajı oluşturur; randevu rezervasyonu değildir. Tarih, uygunluk ve kapsam ekibimizle görüştükten sonra karşılıklı teyit edilir.'],
    ['REZERVASYON','Ne kadar önceden randevu almalıyım?','Uygunluk takvime, bölgeye ve hizmet türüne göre değişir. İstediğiniz tarihi mümkün olduğunca erken iletin; yakın tarihli talepleri de ayrıca sorabilirsiniz. Randevu ancak teyit edildiğinde kesinleşir.'],
    ['LOJİSTİK','Hangi bölgelerde hizmet veriyorsunuz?','İstanbul Avrupa Yakası’nda Beylikdüzü, Esenyurt, Büyükçekmece, Bahçeşehir, Başakşehir, Bakırköy/Florya, Avcılar ve Küçükçekmece için talepleri değerlendiriyoruz. Adres ve hizmet uygunluğu ayrıca teyit edilir.'],
    ['LOJİSTİK','Ekibin ulaşım saati veya süresi nasıl belirlenir?','Ulaşım planı randevu adresi, gün ve saat, trafik ve ekip programına bağlıdır. Bu nedenle sabit bir varış süresi vaat etmiyoruz; tahmini saat aralığını randevu teyidinde konuşuyoruz.'],
    ['HİZMET KAPSAMI','Boş ev temizliğinde dolap içleri ve camlar dahil mi?','Hangi dolap içlerinin, camların ve diğer alanların yapılacağı teklifte ayrıca belirtilmelidir. Evin durumunu ve beklentinizi paylaşırsanız dahil olan işleri başlamadan önce netleştirebiliriz.'],
    ['HİZMET KAPSAMI','İnşaat veya tadilat sonrası her kalıntı çıkarılabilir mi?','Boya, harç, silikon ve etiket kalıntıları yüzeye göre farklı yöntem gerektirir. Önce kalıntı ve yüzey türünü değerlendiririz; çizilme veya kaplama hasarı riski bulunan işlerde uygun yöntemi ayrıca konuşuruz.'],
    ['HİZMET KAPSAMI','Koltuk ve yatak temizliğinde lekeler tamamen çıkar mı?','Sonuç kumaşın türüne, lekenin içeriğine ve ne kadar süredir bulunduğuna göre değişir. Her leke için kesin çıkarma garantisi verilemez; kumaş etiketi ve leke bilgisi önceden değerlendirilir.'],
    ['EKİPMAN','Temizlik malzemeleri ve ekipmanları siz mi getiriyorsunuz?','Malzeme ve ekipman hizmete göre değişebilir. Talebinizi iletirken bunu sorun; kullanılacak yöntem ve nelerin dahil olduğu teklifte netleştirilsin.'],
    ['YÜZEY BAKIMI','Buharlı temizlik her zemine ve mobilyaya uygulanır mı?','Hayır. Isı veya neme hassas ahşap, laminat, kaplama ve tekstillerde üretici bakım talimatı önemlidir. Yüzeyin uygunluğu net değilse buhar uygulaması vaat edilmez; alternatif yöntem değerlendirilir.'],
    ['ÜRÜN GÜVENLİĞİ','Bebekli veya evcil hayvanlı evler için özel talep iletebilir miyim?','Evet. Evdeki hassasiyetleri ve tercihlerinizi teklif öncesinde belirtin. Ürün bilgisi ve kullanım koşullarını teyit ederek hangi seçeneğin uygun olacağını birlikte değerlendiririz; “tamamen risksiz” gibi genel bir garanti vermeyiz.'],
    ['KURUMSAL','Ofis temizliğini mesai dışında veya düzenli yaptırabilir miyiz?','Tek seferlik ya da periyodik talebinizi iletebilirsiniz. Mesai dışı saatler, erişim kuralları, görev listesi ve sıklık işletmenizin programına göre görüşülür; uygunluk ayrıca teyit edilir.'],
    ['GÜVENLİK','Çalışanlar ve ekip hakkında hangi bilgileri alabilirim?','Randevudan önce güvenlik veya ekip süreciyle ilgili sorularınızı bize iletin. Yalnızca teyit edebildiğimiz bilgileri paylaşır, hizmet kapsamı ve ekip planını rezervasyon öncesinde netleştiririz.'],
    ['ÖDEME','Ödeme yöntemi nasıl belirleniyor?','Ödeme yöntemi ve zamanı, hizmet kapsamı ve teklif koşulları görüşülürken netleştirilir. Randevuyu onaylamadan önce bu bilgiyi ekibimizden teyit edebilirsiniz.'],
    ['DEĞİŞİKLİK','Randevu tarihini değiştirmem gerekirse ne yapmalıyım?','Mümkün olan en kısa sürede telefon veya WhatsApp üzerinden bize ulaşın. Yeni tarih, ekip takvimi ve hizmet uygunluğuna göre birlikte teyit edilir.'],
    ['TESLİM','Temizlik sonrasında bir alan gözden kaçarsa ne yapmalıyım?','Teslim sırasında ilgili alanı ekiple birlikte kontrol edip hemen belirtin. Sonradan fark ettiğiniz bir konu olursa, hizmet bilgileriyle birlikte bize ulaşın; durumu ve izlenecek adımı değerlendirelim.']
  ] : [
    ['PRICING','How is the cleaning price determined?','Pricing is based on property size, condition, requested tasks and any additional areas. Room count alone may not provide enough detail. We review your request, then confirm scope and price with you.'],
    ['QUOTES','What information should I share for a quote?','The service, district and neighbourhood, approximate room count or floor area, whether the property is furnished, and your preferred date help with an initial review. Mention delicate surfaces or heavy residue too.'],
    ['QUOTES','Does the website form give a final price?','The form prepares your selected details for you to review and send on WhatsApp. A final price and scope are shared after we have reviewed the request.'],
    ['BOOKING','Does submitting the quote form confirm an appointment?','No. The form creates an enquiry message; it is not a booking. Date, availability and scope are confirmed with our team before an appointment is set.'],
    ['BOOKING','How far in advance should I book?','Availability depends on the calendar, area and service. Share your preferred date as early as possible; you can also ask about nearer dates. An appointment is confirmed only after we agree on it.'],
    ['LOGISTICS','Which areas do you serve?','We review enquiries across Istanbul’s European Side, including Beylikduzu, Esenyurt, Buyukcekmece, Bahcesehir, Basaksehir, Bakirkoy/Florya, Avcilar and Kucukcekmece. Address and service availability are confirmed separately.'],
    ['LOGISTICS','How is the team’s arrival time estimated?','Travel planning depends on the address, date and time, traffic and the team schedule. We do not promise a fixed travel time; an estimated arrival window is discussed when the appointment is confirmed.'],
    ['SERVICE SCOPE','Are cabinet interiors and windows included in an empty-home clean?','The cabinets, windows and other areas included should be listed in the quote. Share the property condition and expectations so we can confirm the work before it begins.'],
    ['SERVICE SCOPE','Can every type of construction residue be removed?','Paint, grout, silicone and sticker residue may require different methods depending on the surface. We assess the residue and material first and discuss any risk to the finish before agreeing on the work.'],
    ['SERVICE SCOPE','Will every upholstery stain come out?','Results vary with fabric, stain type and age. Complete removal cannot be guaranteed for every stain; the care label and stain details are reviewed in advance.'],
    ['EQUIPMENT','Do you bring cleaning supplies and equipment?','Supplies and equipment can vary by service. Ask when enquiring so the method and included items can be clarified in your quote.'],
    ['SURFACE CARE','Can steam be used on every floor and piece of furniture?','No. Manufacturer care guidance matters for wood, laminate, coated surfaces and textiles that may be sensitive to heat or moisture. If suitability is unclear, steam is not promised and another method can be considered.'],
    ['PRODUCTS','Can I make a special request for a home with a baby or pet?','Yes. Share sensitivities and preferences before quoting. We can confirm product information and use conditions and discuss suitable options; we do not make blanket “risk-free” claims.'],
    ['BUSINESS','Can office cleaning be scheduled outside work hours or regularly?','You can request one-off or recurring cleaning. After-hours timing, access rules, task lists and frequency are discussed around your operations and confirmed based on availability.'],
    ['SAFETY','What information can I get about the team?','Send any questions about team or safety procedures before booking. We share information we can verify and clarify the service scope and team plan before confirming the appointment.'],
    ['PAYMENT','How is payment arranged?','Payment method and timing are agreed while discussing the service scope and quote terms. Confirm these details with our team before approving the appointment.'],
    ['CHANGES','What if I need to change my appointment date?','Contact us by phone or WhatsApp as soon as possible. A new date is confirmed together based on the team schedule and service availability.'],
    ['HANDOVER','What should I do if an area was missed after cleaning?','Check the relevant area with the team at handover and point it out then. If you notice something later, contact us with the service details so we can review the situation and next steps.']
  ];
  const entities = qa.map(([,q,a]) => ({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}));
  const schema = `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:entities})}</script>`;
  const criteria = tr ? [
    ['Mekân büyüklüğü','Oda sayısı, kat planı veya yaklaşık metrekare.'],['Mevcut durum','Eşyalı/boş olması, kirlilik ve tadilat kalıntıları.'],['İstenen işler','Dolap içi, cam, balkon ve diğer ek alanlar.'],['Erişim ve zaman','Adres, bina kuralları ve tercih edilen randevu.']
  ] : [
    ['Property size','Room count, layout or approximate floor area.'],['Current condition','Furnished or empty, soil level and renovation residue.'],['Requested tasks','Cabinet interiors, windows, balconies and extras.'],['Access and timing','Address, building rules and preferred appointment.']
  ];
  const faqCards = qa.map(([category,q,a],index)=>`<details class="faq-card"${index===0?' open':''}><summary><span class="faq-category">${esc(category)}</span><strong>${esc(q)}</strong><span class="faq-chevron" aria-hidden="true">⌄</span></summary><div class="faq-answer"><p>${esc(a)}</p></div></details>`).join('');
  const quoteUrl = tr ? '/fiyat-teklifi-al/' : '/en/get-a-quote/';
  const contactUrl = tr ? '/iletisim/' : '/en/contact/';
  const waText = encodeURIComponent(tr ? 'Merhaba, temizlik hizmeti hakkında bir sorum var.' : 'Hello, I have a question about cleaning services.');
  const body = `<section class="faq-page-premium"><div class="wrap"><div class="faq-premium-grid"><div class="faq-left"><div class="breadcrumbs"><a href="${tr ? '/' : '/en/'}">${tr ? 'Ana Sayfa' : 'Home'}</a> / ${tr ? 'Sık Sorulan Sorular' : 'Frequently Asked Questions'}</div><span class="eyebrow faq-eyebrow">✧ &nbsp;${tr ? 'Şeffaf bilgilendirme' : 'Clear information'}</span><h1>${tr ? 'Temizlik Fiyatları ve Merak Edilenler' : 'Cleaning Prices & Frequently Asked Questions'}</h1><p class="faq-lead">${tr ? 'Hizmet kapsamı, teklif, randevu ve temizlik yöntemleri hakkında merak ettiklerinize açık yanıtlar.' : 'Straightforward answers about service scope, quotes, appointments and cleaning methods.'}</p><section class="faq-pricing-card"><h2><span aria-hidden="true">✧</span>${tr ? 'Fiyatı neler belirler?' : 'What affects the price?'}</h2><div class="faq-criteria-grid">${criteria.map(([heading,copy])=>`<div><strong>${esc(heading)}</strong><p>${esc(copy)}</p></div>`).join('')}</div><a class="faq-text-link" href="${quoteUrl}">${tr ? 'Teklif formunda bilgilerinizi seçin' : 'Choose your details in the quote form'} <span aria-hidden="true">→</span></a></section><aside class="faq-contact-card"><span class="faq-contact-dot" aria-hidden="true"></span><div><strong>${tr ? 'Yanıt bulamadınız mı?' : 'Still have a question?'}</strong><p>${tr ? 'Talebinizi ve adresinizi paylaşın; hizmet uygunluğunu birlikte netleştirelim.' : 'Share your request and address so we can clarify service availability.'}</p></div><div class="faq-contact-actions"><a class="button button-primary" href="tel:+905319584708">${tr ? 'Hemen ara' : 'Call us'}</a><a class="button button-whatsapp" href="https://wa.me/905319584708?text=${waText}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></aside></div><div class="faq-right"><div class="faq-list faq-list-premium">${faqCards}</div></div></div></div></section>`;
  return {title: `${title} | Dinamik Temizlik`, desc, body, schema};
}
function articlePage(article, lang) {
  const tr = lang === 'tr';
  const data = article[lang];
  const base = tr ? trRoot : enRoot;
  const other = tr ? enRoot : trRoot;
  const slug = tr ? article.slug : article.enSlug;
  const otherSlug = tr ? article.enSlug : article.slug;
  const canonical = `${base}${slug}/`;
  const alternate = `${other}${otherSlug}/`;
  const toc = data.sections.map((s,i)=>`<a href="#section-${i+1}">${esc(s[0])}</a>`).join('');
  const sections = data.sections.map((s,i)=>`<section id="section-${i+1}"><h2>${esc(s[0])}</h2><p>${esc(s[1])}</p><p>${esc(s[2])}</p></section>`).join('');
  const schema = `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Article','headline':data.title,'description':data.desc,'inLanguage':lang,'mainEntityOfPage':domain+canonical,'author':{'@type':'Organization','name':'Dinamik Temizlik'},'publisher':{'@type':'Organization','name':'Dinamik Temizlik'}})}</script>`;
  const body = `<section class="page-hero"><div class="wrap"><div class="breadcrumbs"><a href="${tr ? '/' : '/en/'}">${tr ? 'Ana Sayfa' : 'Home'}</a> / <a href="${base}">${tr ? 'Temizlik Rehberi' : 'Cleaning Guides'}</a> / ${esc(data.title)}</div><span class="eyebrow">${tr ? 'Temizlik rehberi' : 'Cleaning guide'}</span><h1>${esc(data.title)}</h1><p class="hero-lead">${esc(data.intro)}</p><div class="article-meta">${tr ? 'Dinamik Temizlik bilgi merkezi' : 'Dinamik Cleaning information centre'} <span>·</span> ${tr ? 'Güncelleme: Kasım 2026' : 'Updated: November 2026'}</div></div></section><article class="section wrap article-layout"><aside class="article-toc"><strong>${tr ? 'Bu rehberde' : 'In this guide'}</strong>${toc}<a href="${tr ? '/fiyat-teklifi-al/' : '/en/get-a-quote/'}">${tr ? 'Teklif isteyin →' : 'Request a quote →'}</a></aside><div class="article-content">${sections}<div class="guide-callout"><h2>${tr ? 'Size özel bilgi mi gerekiyor?' : 'Need guidance for your space?'}</h2><p>${tr ? 'Mekânınızı ve talebinizi paylaşın; uygun hizmet kapsamını birlikte konuşalım.' : 'Share the property and your request so we can discuss a suitable scope.'}</p><a class="button button-primary" href="${tr ? '/fiyat-teklifi-al/' : '/en/get-a-quote/'}">${tr ? 'Teklif formuna geçin' : 'Go to the quote form'}</a></div><p class="muted-note">${tr ? 'Bu içerik genel bilgilendirme içindir. Her hizmetin kapsamı ve uygulanabilir yöntem, mekân ve yüzey özelliklerine göre ayrıca değerlendirilir.' : 'This article provides general information. Service scope and suitable methods are reviewed for each property and surface.'}</p></div></article>`;
  return page(lang, `${data.title} | Dinamik Temizlik`, data.desc, canonical, alternate, body, schema);
}

const urls = [];
for (const lang of ['tr','en']) {
  const blogPath = lang === 'tr' ? '/blog/' : '/en/blog/';
  const servicesPath = lang === 'tr' ? '/hizmetlerimiz/' : '/en/services/';
  const faqPath = lang === 'tr' ? '/sss/' : '/en/faq/';
  const blog = hub(lang,'blog');
  const services = hub(lang,'services');
  const faq = hub(lang,'faq');
  const blogIndexPath = path.join(root, blogPath.replace(/^\//,'').replace(/\/$/,''), 'index.html');
  const servicesIndexPath = path.join(root, servicesPath.replace(/^\//,'').replace(/\/$/,''), 'index.html');
  const faqIndexPath = path.join(root, faqPath.replace(/^\//,'').replace(/\/$/,''), 'index.html');
  fs.mkdirSync(path.dirname(blogIndexPath),{recursive:true});
  fs.mkdirSync(path.dirname(servicesIndexPath),{recursive:true});
  fs.mkdirSync(path.dirname(faqIndexPath),{recursive:true});
  fs.writeFileSync(blogIndexPath,page(lang,blog.title,blog.desc,blogPath,lang==='tr'?'/en/blog/':'/blog/',blog.body));
  fs.writeFileSync(servicesIndexPath,page(lang,services.title,services.desc,servicesPath,lang==='tr'?'/en/services/':'/hizmetlerimiz/',services.body));
  fs.writeFileSync(faqIndexPath,page(lang,faq.title,faq.desc,faqPath,lang==='tr'?'/en/faq/':'/sss/',faq.body,faq.schema));
  urls.push(blogPath,servicesPath,faqPath);
  for (const article of articles) {
    const articlePath = `${blogPath}${lang === 'tr' ? article.slug : article.enSlug}/`;
    const dest = path.join(root, articlePath.replace(/^\//,''),'index.html');
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.writeFileSync(dest,articlePage(article,lang));
    urls.push(articlePath);
  }
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    if (['assets','.git'].includes(entry.name)) continue;
    const full = path.join(dir,entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'index.html') htmlFiles.push(full);
  }
}
walk(root);
for (const file of htmlFiles) {
  if (file.includes(`${path.sep}blog${path.sep}`) || file.endsWith(`${path.sep}blog${path.sep}index.html`) || file.includes(`${path.sep}sss${path.sep}`) || file.includes(`${path.sep}faq${path.sep}`)) continue;
  const rel = path.relative(root,file).split(path.sep).join('/');
  const lang = rel.startsWith('en/') ? 'en' : 'tr';
  const link = lang === 'tr' ? '<a href="/blog/">Rehber</a>' : '<a href="/en/blog/">Guides</a>';
  let html = fs.readFileSync(file,'utf8');
  if (!html.includes(lang === 'tr' ? 'href="/blog/"' : 'href="/en/blog/"')) {
    html = html.replace('<a class="button button-primary nav-cta"',`${link}<a class="button button-primary nav-cta"`);
  }
  fs.writeFileSync(file,html);
}

const sitemapPath = path.join(root,'sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath,'utf8');
for (const url of urls) {
  if (!sitemap.includes(`<loc>${domain}${url}</loc>`)) sitemap = sitemap.replace('</urlset>',`<url><loc>${domain}${url}</loc></url></urlset>`);
}
fs.writeFileSync(sitemapPath,sitemap);
console.log(`Created bilingual guides and information hubs: ${urls.length} URLs.`);
