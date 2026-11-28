const fs = require('fs');
const path = require('path');
const root = __dirname;
const photos = [
  'https://images.unsplash.com/photo-1758273238415-01ec03d9ef27?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1776482128012-a47f853abd57?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1773754532196-014342510e64?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1751945965597-71171ec7a458?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1781637590564-01c65dbf2039?auto=format&fit=crop&w=1200&q=82',
  'https://images.pexels.com/photos/4239116/pexels-photo-4239116.jpeg?auto=compress&cs=tinysrgb&w=1200'
];
const serviceSlugs = ['ev-temizligi','bos-ev-temizligi','insaat-sonrasi-temizlik','villa-rezidans-temizligi','ofis-isyeri-temizligi','mutfak-banyo-detayli-temizlik','koltuk-yatak-yikama','buharli-dezenfeksiyon'];
const serviceSlugsEn = ['home-cleaning','move-in-out-cleaning','post-construction-cleaning','villa-residence-cleaning','office-commercial-cleaning','kitchen-bathroom-cleaning','sofa-mattress-washing','steam-disinfection'];
const areaSlugs = ['beylikduzu-temizlik-sirketi','esenyurt-temizlik-sirketi','buyukcekmece-temizlik-sirketi','bahcesehir-temizlik-sirketi','basaksehir-temizlik-sirketi','florya-bakirkoy-temizlik-sirketi','avcilar-temizlik-sirketi','kucukcekmece-temizlik-sirketi'];
const areaSlugsEn = ['beylikduzu-cleaning-company','esenyurt-cleaning-company','buyukcekmece-cleaning-company','bahcesehir-cleaning-company','basaksehir-cleaning-company','florya-bakirkoy-cleaning-company','avcilar-cleaning-company','kucukcekmece-cleaning-company'];
function allHtml(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    const full=path.join(dir,entry.name);
    return entry.isDirectory()?allHtml(full):entry.name==='index.html'?[full]:[];
  });
}
for(const file of allHtml(root)){
  let html=fs.readFileSync(file,'utf8');
  if(!html.includes('premium.css'))html=html.replace('<link rel="stylesheet" href="/assets/site.css">','<link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/premium.css">');
  if(!html.includes('fonts.googleapis.com/css2?family=Playfair'))html=html.replace('<link rel="stylesheet" href="/assets/premium.css">','<link rel="stylesheet" href="/assets/premium.css"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">');
  let s=0,a=0;
  html=html.replace(/<a class="service-card"/g,()=>`<a class="service-card" style="--cover:url('${photos[s++%photos.length]}')"`);
  html=html.replace(/<a class="area-card"/g,()=>`<a class="area-card" style="--cover:url('${photos[a++%photos.length]}')"`);
  const normalized=file.replace(/\\/g,'/');
  const si=[...serviceSlugs,...serviceSlugsEn].findIndex(slug=>normalized.includes('/'+slug+'/'))%serviceSlugs.length;
  const ai=[...areaSlugs,...areaSlugsEn].findIndex(slug=>normalized.includes('/'+slug+'/'))%areaSlugs.length;
  if(si>=0)html=html.replace('<div class="service-illustration">',`<div class="service-illustration" style="--cover:url('${photos[si%photos.length]}')">`);
  if(ai>=0)html=html.replace('<div class="area-art">',`<div class="area-art" style="--cover:url('${photos[(ai+1)%photos.length]}')">`);
  html=html.replaceAll('Ücretsiz teklif iste','Teklif isteyin').replaceAll('Teklif Al</a>','Teklif talep edin</a>').replaceAll('Hemen Ara','Telefonla görüş').replaceAll('Call now','Call us');
  fs.writeFileSync(file,html,'utf8');
}
