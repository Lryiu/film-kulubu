// build-secki.js — build-seans.js tarafından çağrılır.
// data/film-seckisi-2026.json'dan /film-seckisi-2026/ sayfasını üretir.
// Afişler film-seckisi-2026/ klasöründe durur; dosyası olmayan filmde afiş yerine filmin adı yazılır.
const fs = require('fs');
const path = require('path');

module.exports = function secki({ ROOT, OUT, SITE, esc, jsonLd }) {
  const slug = 'film-seckisi-2026';
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', slug + '.json'), 'utf8'));
  const url = `${SITE}/${slug}/`;
  const og = `${url}og.jpg`;
  const title = `Film Seçkisi ${data.yil} — MESAFE Film Kulübü`;
  const filmler = data.uyeler.flatMap((u) => u.filmler.map((f) => ({ ...f, oneren: u.ad })));
  const desc = `MESAFE Film Kulübü üyelerinin ${data.yil} biterken önerdiği filmler: ${filmler.map((f) => f.ad).join(', ').replace(/\.$/, '')}.`;

  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: `Film Seçkisi ${data.yil}`, description: desc, url, inLanguage: 'tr', image: og,
      isPartOf: { '@type': 'WebSite', name: 'MESAFE Seans Defteri', url: SITE + '/' },
      mainEntity: { '@type': 'ItemList', itemListElement: filmler.map((f, i) => ({ '@type': 'ListItem', position: i + 1,
        item: { '@type': 'Movie', name: f.ad, alternateName: f.turkce, dateCreated: String(f.yil), director: { '@type': 'Person', name: f.yonetmen } } })) } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'MESAFE Seans Defteri', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: `Film Seçkisi ${data.yil}`, item: url } ] },
  ] };

  const film = (f) => {
    const var_ = f.gorsel && fs.existsSync(path.join(ROOT, slug, f.gorsel));
    const afis = var_
      ? `<img src="/${slug}/${esc(f.gorsel)}" alt="${esc(f.ad)} afişi" loading="lazy">`
      : `<div class="yazi" aria-hidden="true"><span>${esc(f.ad)}</span><small>${esc(f.yonetmen)}</small></div>`;
    return `<article class="film">
        <div class="kutu">${afis}</div>
        <div class="bilgi">
          <h3>${esc(f.ad)}</h3>
          ${f.turkce ? `<p class="tr">${esc(f.turkce)}</p>` : ''}
          <p class="kunye">${esc(f.yonetmen)} · ${f.yil}</p>
          ${f.soz ? `<blockquote>“${esc(f.soz)}”</blockquote>` : ''}
          ${f.hakkinda ? `<p class="hak">${esc(f.hakkinda)}</p>` : ''}
        </div>
      </article>`;
  };
  const uye = (u) => `<section class="uye${u.filmler.length === 1 ? ' tek' : u.filmler.length === 4 ? ' dort' : ''}">
      <header><span class="etiket">Öneren</span><h2>${esc(u.ad)}</h2></header>
      <div class="filmler">
      ${u.filmler.map(film).join('\n      ')}
      </div>
    </section>`;

  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0E1417">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MESAFE Seans Defteri">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${og}">
<meta property="og:image:secure_url" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Film Seçkisi ${data.yil}">
<meta property="og:locale" content="tr_TR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${og}">
<script type="application/ld+json">
${jsonLd(ld)}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Newsreader:ital,wght@0,400;0,500;1,400&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>
  :root{ --ink:#0E1417; --ink-2:#161F24; --cream:#EDE7D8; --cream-dim:#B9B2A0; --amber:#E4A23E; --rule:rgba(237,231,216,0.14); }
  *{box-sizing:border-box; margin:0; padding:0;}
  body{background:var(--ink); color:var(--cream); font-family:'Newsreader',serif; -webkit-font-smoothing:antialiased; overflow-x:hidden;}
  a{color:inherit; text-decoration:none;}
  a:focus-visible{outline:2px solid var(--amber); outline-offset:4px;}
  .wrap{max-width:1160px; margin:0 auto; padding:0 32px;}
  h1,h2,h3{font-family:'Fraunces',serif; font-weight:500;}
  nav.top{position:sticky; top:0; z-index:100; background:rgba(14,20,23,0.9); backdrop-filter:blur(10px); border-bottom:1px solid var(--rule);}
  nav.top .wrap{height:76px; display:flex; align-items:center; justify-content:space-between; gap:16px;}
  .wordmark{font-family:'Fraunces',serif; font-size:22px; font-weight:600;}
  .wordmark em{color:var(--amber); font-weight:500;}
  .toplinks{display:flex; gap:28px; font-family:'Space Mono',monospace; font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:var(--cream-dim);}
  .toplinks a{transition:color .2s;} .toplinks a:hover{color:var(--amber);}

  /* Başlık: afişlerle aynı hizada, koyu zeminde */
  .giris{display:grid; grid-template-columns:230px 1fr; gap:56px; padding:104px 0 96px;}
  .giris .ust{font-family:'Space Mono',monospace; font-size:11px; line-height:1.8; letter-spacing:.18em; text-transform:uppercase; color:var(--amber); padding-top:12px;}
  .giris h1{font-size:clamp(40px,5.4vw,68px); line-height:1.04; letter-spacing:-.015em;}
  .giris h1 em{font-weight:400; color:var(--amber);}
  .giris .alt{font-style:italic; font-size:20px; line-height:1.6; color:var(--cream-dim); margin-top:16px;}

  /* Öneren + ışıklı afiş kutuları */
  .uye{display:grid; grid-template-columns:230px 1fr; gap:56px; padding-bottom:120px;}
  .uye header{position:sticky; top:112px; align-self:start;}
  .etiket{font-family:'Space Mono',monospace; font-size:11px; letter-spacing:.18em; text-transform:uppercase; color:var(--amber);}
  .uye h2{font-style:italic; font-size:30px; line-height:1.18; margin-top:12px;}
  .filmler{display:grid; grid-template-columns:repeat(3,1fr); gap:56px 36px;}
  .kutu{aspect-ratio:2/3; padding:7px; background:#222D33; border-radius:3px; box-shadow:0 0 0 1px rgba(237,231,216,.16), 0 0 44px 0 rgba(228,162,62,.1); transition:box-shadow 1.1s ease;}
  .kutu img,.kutu .yazi{display:block; width:100%; height:100%; border-radius:1px; transition:filter 1.1s ease;}
  .kutu img{object-fit:cover;}
  .kutu .yazi{display:flex; flex-direction:column; justify-content:space-between; padding:20px 18px; background:linear-gradient(165deg, #1C272D, #12191D); color:var(--cream);}
  .kutu .yazi span{font-family:'Fraunces',serif; font-weight:500; font-size:29px; line-height:1.02; letter-spacing:-.02em;}
  .kutu .yazi small{font-family:'Space Mono',monospace; font-size:11px; line-height:1.5; color:var(--cream-dim);}
  .js .film:not(.yandi) .kutu{box-shadow:0 0 0 1px rgba(237,231,216,.1), 0 0 0 0 rgba(228,162,62,0);}
  .js .film:not(.yandi) .kutu > *{filter:brightness(.28) saturate(.5);}
  .bilgi{padding-top:26px;}
  .bilgi h3{font-size:26px; line-height:1.15; text-wrap:balance;}
  .bilgi .tr{font-style:italic; font-size:18px; line-height:1.4; color:var(--cream-dim); margin-top:4px;}
  .bilgi .kunye{font-family:'Space Mono',monospace; font-size:12px; line-height:1.6; color:var(--amber); margin-top:10px;}
  .bilgi .hak{font-size:17.5px; line-height:1.65; color:#D3CCBB; margin-top:14px;}
  .bilgi blockquote{font-family:'Fraunces',serif; font-style:italic; font-size:28px; line-height:1.36; margin-top:28px;}
  .dort .filmler{grid-template-columns:repeat(4,1fr); gap:48px 24px;}
  .dort .kutu{padding:6px;} .dort .bilgi{padding-top:20px;} .dort .bilgi h3{font-size:20px;} .dort .bilgi .tr{font-size:16.5px;} .dort .bilgi .kunye{font-size:11px;} .dort .bilgi .hak{font-size:16px; line-height:1.6;}
  .tek .filmler{grid-template-columns:1fr;}
  .tek .film{display:grid; grid-template-columns:minmax(0,320px) 1fr; gap:52px; align-items:center;}
  .tek .bilgi{padding-top:0;} .tek .bilgi h3{font-size:39px;} .tek .bilgi .hak{margin-top:22px;}

  footer{border-top:1px solid var(--rule); padding:36px 0 40px; font-family:'Space Mono',monospace; font-size:11px; letter-spacing:.06em; color:var(--cream-dim);}
  footer .wrap{display:flex; justify-content:space-between; gap:12px 20px; flex-wrap:wrap;}
  footer a:hover{color:var(--amber);}

  @media (max-width:1100px){ .dort .filmler{grid-template-columns:repeat(2,minmax(0,248px)); gap:52px 32px;} }
  @media (max-width:980px){
    .uye{grid-template-columns:1fr; gap:32px;} .giris{grid-template-columns:1fr; gap:14px;} .uye header{position:static;}
  }
  @media (max-width:640px){
    .wrap{padding:0 22px;} .wordmark{font-size:17px;} .toplinks{gap:14px; font-size:10.5px;} .toplinks .gizle{display:none;}
    .giris{padding:56px 0 64px;}
    .uye{padding-bottom:84px;} .uye h2{font-size:29px;}
    .filmler,.dort .filmler{grid-template-columns:1fr; gap:60px;} .dort .bilgi h3{font-size:26px;} .dort .bilgi .hak{font-size:17.5px;} .kutu{max-width:280px;}
    .tek .film{grid-template-columns:1fr; gap:26px;} .tek .bilgi h3{font-size:32px;} .bilgi blockquote{font-size:24px; margin-top:20px;}
  }
  @media (prefers-reduced-motion:reduce){ .kutu,.kutu > *{transition:none !important;} }
</style>
<script>if('IntersectionObserver' in window) document.documentElement.className='js';</script>
</head>
<body>
<nav class="top"><div class="wrap">
  <a class="wordmark" href="/">MESAFE <em>Seans Defteri</em></a>
  <div class="toplinks"><a href="/#arsiv">Arşiv</a><a href="/rehber/">Rehber</a><a class="gizle" href="/uyelerimiz/">Üyelerimiz</a><a class="gizle" href="/manifesto/">Manifesto</a></div>
</div></nav>

<main class="wrap">
  <div class="giris">
    <p class="ust">Yıl Sonu</p>
    <div>
      <h1>Film Seçkisi <em>${data.yil}</em></h1>
      <p class="alt">Üyelerimizin yıl biterken önerdiği filmler.</p>
    </div>
  </div>

    ${data.uyeler.map(uye).join('\n    ')}
</main>

<footer><div class="wrap">
  <span>MESAFE Film Kulübü · Sunan: <a href="https://lryiu.com/" target="_blank" rel="noopener">Lryiu</a></span>
  <span><a href="https://open.spotify.com/show/1GaFAqQgvZM0wSgx0Sr8Cq" target="_blank" rel="noopener" lang="en">Spotify</a> · <a href="https://www.mesafe.pub" target="_blank" rel="noopener">MESAFE Dergi</a></span>
</div></footer>
<script>
(function(){
  var f = document.querySelectorAll('.film');
  if(!('IntersectionObserver' in window)) return;
  var o = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('yandi'); o.unobserve(e.target); } }); }, { threshold:.3 });
  f.forEach(function(x, i){ x.querySelector('.kutu').style.transitionDelay = (i % 3) * 160 + 'ms'; o.observe(x); });
})();
</script>
</body>
</html>
`;
  const dir = path.join(OUT, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  return { loc: url };
};
