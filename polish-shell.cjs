const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const services = [
  ['Ev Temizliği','Home Cleaning','ev-temizligi','home-cleaning'],
  ['Boş Ev Temizliği','Empty Home Cleaning','bos-ev-temizligi','move-in-out-cleaning'],
  ['İnşaat Sonrası Temizlik','Post-Renovation Cleaning','insaat-sonrasi-temizlik','post-construction-cleaning'],
  ['Villa & Rezidans','Villa & Residence','villa-rezidans-temizligi','villa-residence-cleaning'],
  ['Ofis & İşyeri','Office & Workplace','ofis-isyeri-temizligi','office-commercial-cleaning'],
  ['Mutfak & Banyo Temizliği','Kitchen & Bathroom Cleaning','mutfak-banyo-detayli-temizlik','kitchen-bathroom-cleaning'],
  ['Koltuk & Yatak Yıkama','Sofa & Mattress Cleaning','koltuk-yatak-yikama','sofa-mattress-washing'],
  ['Buharlı Temizlik','Steam Cleaning','buharli-dezenfeksiyon','steam-disinfection']
];
const areas = [
  ['Beylikdüzü','Beylikduzu','beylikduzu-temizlik-sirketi','beylikduzu-cleaning-company'],
  ['Esenyurt','Esenyurt','esenyurt-temizlik-sirketi','esenyurt-cleaning-company'],
  ['Büyükçekmece','Buyukcekmece','buyukcekmece-temizlik-sirketi','buyukcekmece-cleaning-company'],
  ['Bahçeşehir','Bahcesehir','bahcesehir-temizlik-sirketi','bahcesehir-cleaning-company'],
  ['Başakşehir','Basaksehir','basaksehir-temizlik-sirketi','basaksehir-cleaning-company'],
  ['Bakırköy & Florya','Bakirkoy & Florya','florya-bakirkoy-temizlik-sirketi','florya-bakirkoy-cleaning-company'],
  ['Avcılar','Avcilar','avcilar-temizlik-sirketi','avcilar-cleaning-company'],
  ['Küçükçekmece','Kucukcekmece','kucukcekmece-temizlik-sirketi','kucukcekmece-cleaning-company']
];
const files = [];
function walk(dir) {
  for (const item of fs.readdirSync(dir,{withFileTypes:true})) {
    if (['assets','.git'].includes(item.name)) continue;
    const full = path.join(dir,item.name);
    if (item.isDirectory()) walk(full);
    else if (item.name === 'index.html') files.push(full);
  }
}
walk(root);

function attr(html, selector) {
  const re = new RegExp(`<meta\\b(?=[^>]*${selector})[^>]*content="([^"]*)"[^>]*>`, 'i');
  return html.match(re)?.[1] || '';
}
function escapeAttr(value) { return String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }
function addSeo(html, file, lang) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || 'Dinamik Temizlik';
  const description = attr(html, 'name="description"') || (lang === 'tr' ? 'İstanbul Avrupa Yakası’nda ev ve iş yerleri için temizlik hizmetleri.' : 'Cleaning services for homes and workplaces on Istanbul’s European Side.');
  const canonical = html.match(/<link\b(?=[^>]*rel="canonical")(?=[^>]*href="([^"]+)")[^>]*>/i)?.[1] || 'https://dinamiktemizlik.net/';
  const isArticle = /application\/ld\+json[\s\S]*?"@type"\s*:\s*"(?:BlogPosting|Article)"/i.test(html);
  const ogImage = attr(html, 'property="og:image"') || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&h=630&q=84';
  const imageAlt = attr(html, 'property="og:image:alt"') || (lang === 'tr' ? 'Dinamik Temizlik hizmetleri' : 'Dinamik Temizlik cleaning services');
  html = html.replace(/<script\b(?=[^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/gi, match => {
    try { return JSON.parse(match.replace(/^<script[^>]*>|<\/script>$/gi,''))['@type'] === 'CleaningService' ? '' : match; }
    catch { return match; }
  });
  html = html.replace(/<meta\b(?=[^>]*(?:property="og:|name="twitter:"))[^>]*>\s*/gi,'');
  const social = [
    ['property','og:type',isArticle?'article':'website'],['property','og:site_name','Dinamik Temizlik'],['property','og:url',canonical],
    ['property','og:title',title],['property','og:description',description],['property','og:locale',lang==='tr'?'tr_TR':'en_US'],
    ['property','og:locale:alternate',lang==='tr'?'en_US':'tr_TR'],['property','og:image',ogImage],['property','og:image:alt',imageAlt],
    ['name','twitter:card','summary_large_image'],['name','twitter:title',title],['name','twitter:description',description],['name','twitter:image',ogImage],['name','twitter:image:alt',imageAlt]
  ].map(([kind,key,value])=>`<meta ${kind}="${key}" content="${escapeAttr(value)}">`).join('');
  html = html.replace('</head>',`${social}</head>`);
  const rel = path.relative(root,file).replace(/\\/g,'/');
  if (rel === 'index.html' || rel === 'en/index.html') {
    const org = {'@type':'Organization','@id':'https://dinamiktemizlik.net/#organization',name:'Dinamik Temizlik',url:'https://dinamiktemizlik.net/',telephone:'+905319584708',contactPoint:{'@type':'ContactPoint',telephone:'+905319584708',contactType:'customer support',availableLanguage:['Turkish','English']},areaServed:['Beylikdüzü','Esenyurt','Büyükçekmece','Bahçeşehir','Başakşehir','Bakırköy','Florya','Avcılar','Küçükçekmece']};
    const graph={'@context':'https://schema.org','@graph':[org,{'@type':'WebSite','@id':'https://dinamiktemizlik.net/#website',url:'https://dinamiktemizlik.net/',name:'Dinamik Temizlik',inLanguage:['tr','en'],publisher:{'@id':'https://dinamiktemizlik.net/#organization'}}]};
    html = html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(graph)}</script></head>`);
  }
  return html;
}

function nav(lang, currentAlt) {
  const tr = lang === 'tr';
  const s = i => tr ? `/hizmetlerimiz/${services[i][2]}/` : `/en/services/${services[i][3]}/`;
  const a = i => tr ? `/hizmet-bolgeleri/${areas[i][2]}/` : `/en/service-areas/${areas[i][3]}/`;
  const group = (label, icon, links, cls='') => `<div class="nav-dropdown-group ${cls}"><button class="nav-dropdown-toggle" type="button" aria-expanded="false">${label}<svg aria-hidden="true" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg></button><div class="nav-dropdown">${links.map(([href,text,desc])=>`<a href="${href}">${icon ? `<span class="dropdown-icon">${icon}</span>` : ''}<span><strong>${text}</strong>${desc ? `<small>${desc}</small>` : ''}</span></a>`).join('')}</div></div>`;
  const serviceLinks = [[tr?'/hizmetlerimiz/':'/en/services/',tr?'Tüm hizmetler':'All services',tr?'Hizmet dizinini aç':'Browse every service'],...services.map((x,i)=>[s(i),tr?x[0]:x[1],''])];
  const areaLinks = [[tr?'/hizmet-bolgeleri/':'/en/service-areas/',tr?'Tüm bölgeler':'All areas',tr?'Hizmet ağına göz atın':'Browse our service area'],...areas.map((x,i)=>[a(i),tr?x[0]:x[1],''])];
  const companyLinks = [
    [tr?'/hakkimizda/':'/en/about-us/',tr?'Hakkımızda':'About us',tr?'Çalışma yaklaşımımız':'How we work'],
    [tr?'/sss/':'/en/faq/','SSS',''],
    [tr?'/iletisim/':'/en/contact/',tr?'İletişim':'Contact',tr?'Bize ulaşın':'Get in touch'],
    [tr?'/hizmet-sartnamesi/':'/en/terms-of-service/',tr?'Hizmet şartları':'Terms of service','']
  ];
  const blogPath = tr ? '/blog/' : '/en/blog/';
  const blogCategories = [
    ['guides',tr?'Uzman Rehberler':'Expert Guides'],
    ['regional',tr?'Bölgesel Yazılar':'Regional Guides'],
    ['home',tr?'Ev & Villa Hijyeni':'Home & Villa Hygiene'],
    ['corporate',tr?'Kurumsal & Ofis':'Corporate & Office'],
    ['health',tr?'Sağlık & Alerji':'Health & Allergy']
  ];
  const blogLinks = [[blogPath,tr?'Blog ana sayfası':'Blog home',tr?'Tüm yazıları görüntüleyin':'Browse all articles'],...blogCategories.map(([key,label])=>[`${blogPath}#category=${key}`,label,''])];
  return `<a href="${tr?'/':'/en/'}">${tr?'Ana Sayfa':'Home'}</a>${group(tr?'Hizmetlerimiz':'Services','✦',serviceLinks,'services-menu')}${group(tr?'Hizmet Bölgeleri':'Service areas','⌖',areaLinks,'areas-menu')}${group(tr?'Kurumsal':'Company','•',companyLinks,'company-menu')}${group('Blog','✧',blogLinks,'guides-menu')}<a class="language-switch" href="${currentAlt}">${tr?'EN':'TR'}</a><a class="button button-whatsapp nav-whatsapp" href="https://wa.me/905319584708" target="_blank" rel="noopener"><span aria-hidden="true">◉</span> WhatsApp</a><a class="button button-primary nav-cta" href="${tr?'/fiyat-teklifi-al/':'/en/get-a-quote/'}">${tr?'Teklif alın':'Get a quote'}</a>`;
}

function footer(lang) {
  const tr = lang === 'tr';
  const home = tr ? '/' : '/en/';
  const servicesRoot = tr ? '/hizmetlerimiz/' : '/en/services/';
  const areasRoot = tr ? '/hizmet-bolgeleri/' : '/en/service-areas/';
  const quote = tr ? '/fiyat-teklifi-al/' : '/en/get-a-quote/';
  const terms = tr ? '/hizmet-sartnamesi/' : '/en/terms-of-service/';
  const serviceAnchors = services.map(x => `<a href="${tr ? `/hizmetlerimiz/${x[2]}/` : `/en/services/${x[3]}/`}">${tr ? x[0] : x[1]}</a>`).join('');
  const areaAnchors = areas.map(x => `<a href="${tr ? `/hizmet-bolgeleri/${x[2]}/` : `/en/service-areas/${x[3]}/`}">${tr ? x[0] : x[1]}</a>`).join('');
  const whatsAppText = encodeURIComponent(tr ? 'Merhaba, temizlik hizmetleriniz hakkında bilgi almak istiyorum.' : 'Hello, I would like information about your cleaning services.');
  return `<footer class="site-footer"><div class="wrap footer-grid footer-grid-complete"><div class="footer-brand-column"><a class="brand brand-light" href="${home}" aria-label="Dinamik Temizlik ${tr ? 'ana sayfa' : 'home'}"><img class="brand-logo" src="/assets/logo-light.svg" alt="Dinamik Temizlik"></a><p>${tr ? 'İstanbul Avrupa Yakası’nda ev ve iş yerleri için planlı temizlik hizmetleri. Hizmet kapsamı ve teklif, talebiniz değerlendirildikten sonra netleştirilir.' : 'Planned cleaning services for homes and workplaces on Istanbul’s European Side. Scope and pricing are confirmed after we review your request.'}</p><a class="footer-quote-link" href="${quote}">${tr ? 'Size özel teklif alın' : 'Request a tailored quote'} <span aria-hidden="true">→</span></a></div><div><h3>${tr ? 'Keşfedin' : 'Explore'}</h3><a href="${home}">${tr ? 'Ana sayfa' : 'Home'}</a><a href="${tr ? '/hakkimizda/' : '/en/about-us/'}">${tr ? 'Hakkımızda' : 'About us'}</a><a href="${tr ? '/sss/' : '/en/faq/'}">${tr ? 'Sık sorulan sorular' : 'Frequently asked questions'}</a><a href="${tr ? '/blog/' : '/en/blog/'}">${tr ? 'Temizlik rehberi' : 'Cleaning guides'}</a><a href="${tr ? '/iletisim/' : '/en/contact/'}">${tr ? 'İletişim' : 'Contact'}</a><a href="${terms}">${tr ? 'Hizmet şartları' : 'Terms of service'}</a></div><div><h3>${tr ? 'Hizmetler' : 'Services'}</h3><a class="footer-group-link" href="${servicesRoot}">${tr ? 'Tüm hizmetleri görün' : 'View all services'} <span aria-hidden="true">→</span></a>${serviceAnchors}</div><div><h3>${tr ? 'Hizmet bölgeleri' : 'Service areas'}</h3><a class="footer-group-link" href="${areasRoot}">${tr ? 'Tüm bölgeleri görün' : 'View all areas'} <span aria-hidden="true">→</span></a>${areaAnchors}</div><div><h3>${tr ? 'Bize ulaşın' : 'Get in touch'}</h3><a class="footer-phone" href="tel:+905319584708">+90 531 958 47 08</a><a href="https://wa.me/905319584708?text=${whatsAppText}" target="_blank" rel="noopener noreferrer">WhatsApp</a><span>${tr ? 'İstanbul, Türkiye' : 'Istanbul, Türkiye'}</span><a href="${quote}">${tr ? 'Teklif formu' : 'Quote form'}</a></div></div><div class="wrap footer-bottom"><span>© 2026 Dinamik Temizlik</span><span>${tr ? 'İstanbul Avrupa Yakası’nda hizmet verir.' : 'Serving Istanbul’s European Side.'}</span><a href="${terms}">${tr ? 'Hizmet şartları' : 'Terms of service'}</a></div></footer>`;
}

function topline(lang) {
  const tr = lang === 'tr';
  return `<div class="topline"><div class="wrap topline-inner"><span>${tr ? 'İstanbul Avrupa Yakası · Ev ve iş yeri temizliği' : 'Istanbul European Side · Home and workplace cleaning'}</span><a href="tel:+905319584708">+90 531 958 47 08</a></div></div>`;
}

for (const file of files) {
  let html = fs.readFileSync(file,'utf8');
  const lang = /<html[^>]+lang="en"/i.test(html) ? 'en' : 'tr';
  const alternateHref = html.match(new RegExp(`<link rel="alternate" hreflang="${lang === 'tr' ? 'en' : 'tr'}" href="([^"]+)"`))?.[1] ?? (lang === 'tr' ? '/en/' : '/');
  const alt = alternateHref.startsWith('http') ? new URL(alternateHref).pathname : alternateHref;
  const topbar = topline(lang);
  if (/<div class="topline">[\s\S]*?<\/div>\s*<\/div>/.test(html)) {
    html = html.replace(/<div class="topline">[\s\S]*?<\/div>\s*<\/div>/, topbar);
  } else {
    html = html.replace('<header class="site-header">',`${topbar}<header class="site-header">`);
  }
  html = html.replace(/<nav class="main-nav">[\s\S]*?<\/nav>/,`<nav class="main-nav">${nav(lang,alt)}</nav>`);
  html = html.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/,footer(lang));
  html = html.replace(/<a class="brand( brand-light)?" href="([^"]+)"><span class="brand-mark">d<span>\.<\/span><\/span><span>dinamik<span class="brand-sub">TEMİZLİK<\/span><\/span><\/a>/g,(match,light,href)=>`<a class="brand${light||''}" href="${href}" aria-label="Dinamik Temizlik ana sayfa"><img class="brand-logo" src="/assets/logo${light?'-light':''}.svg" alt="Dinamik Temizlik"></a>`);
  if (!html.includes('/assets/nav.js')) html = html.replace('<script defer src="/assets/site.js"></script>','<script defer src="/assets/site.js"></script><script defer src="/assets/nav.js"></script>');
  if (!html.includes('class="whatsapp-float"')) {
    const label = lang === 'tr' ? 'WhatsApp üzerinden Dinamik Temizlik’e ulaşın' : 'Contact Dinamik Cleaning on WhatsApp';
    const text = lang === 'tr' ? 'WhatsApp' : 'Chat';
    const floating = `<a class="whatsapp-float" href="https://wa.me/905319584708?text=Merhaba%2C%20temizlik%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" aria-label="${label}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.3 12.3 0 0 0 5.4 21.7L4 28l6.5-1.7A12.3 12.3 0 1 0 16 3.2Zm0 22.1c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4A9.9 9.9 0 1 1 16 25.3Zm5.5-7.4c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.1 8.1 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.5-.5c.2-.2.2-.4.3-.6s0-.4 0-.6-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.3c.2.2 2.3 3.6 5.6 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.4s.3-1.3.2-1.4-.3-.2-.6-.4Z" fill="currentColor"/></svg><span>${text}</span></a>`;
    html = html.replace('</body>',`${floating}</body>`);
  }
  html = addSeo(html,file,lang);
  fs.writeFileSync(file,html);
}

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="18" fill="#12203d"/><path d="M20 16h9c10 0 17 6 17 16s-7 16-17 16h-9V16Zm8 7v18h1c5 0 8-3 8-9s-3-9-8-9h-1Z" fill="#fff"/><path d="m49 6 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#d9b233"/></svg>`;
fs.writeFileSync(path.join(root,'favicon.svg'),favicon);
console.log(`Updated branded navigation, logo and WhatsApp access on ${files.length} pages.`);
