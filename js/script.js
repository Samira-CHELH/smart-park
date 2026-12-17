/* Smart Park Agadir — frontend demo.
   All data below is DEMO DATA. Replace DEMO_AREAS / DEMO_HOURLY with calls to your backend (fetch('/api/...')). */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- DEMO DATA (swap for API) ---------- */
  const DEMO_AREAS = [
    { id: 1, name: 'Parking Al Inbiaat', address: 'Centre Ville, Agadir', free: 120, total: 200, min: 3, tint: ['#0878D1', '#092B4C'], image: 'assets/images/parking-inbiaat.jpg' },
    { id: 2, name: 'Parking Marina Agadir', address: 'Marina, Agadir', free: 45, total: 100, min: 5, tint: ['#0aa5c9', '#0b4373'], image: 'assets/images/parking-marina.jpg' },
    { id: 3, name: 'Parking Souk El Had', address: 'Souk El Had, Agadir', free: 0, total: 150, min: 7, tint: ['#5a8fd0', '#142C46'], image: 'assets/images/parking-souk-el-had.jpg' }
  ];
  // occupancy % for 8h..22h
  const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
  const DEMO_HOURLY = {
    week: [22, 28, 34, 46, 58, 52, 56, 68, 84, 90, 82, 70, 52, 38, 26],
    weekend: [18, 30, 48, 66, 80, 86, 84, 78, 72, 74, 80, 76, 60, 44, 30]
  };

  /* ---------- i18n (interface demo) ---------- */
  const I18N = {
    en: { nav_home: 'Home', nav_find: 'Find Parking', nav_areas: 'Parking Areas', nav_how: 'How It Works', nav_about: 'About Us', nav_login: 'Login', cta_find: 'Find Parking', eyebrow: 'SMART PARKING IN AGADIR', h1a: 'Find Your', h1b: 'Parking Spot.', h1c: 'Enjoy the Journey.', lead: 'Discover available parking spaces across Agadir. Scan, check availability, and park smarter — without wasting time.', ph: 'Where do you want to park?', b1: 'Find Available Parking', b2: 'Real-Time Availability', b3: 'Scan & Discover', areas_t: 'Find Available Parking Near You', areas_s: 'Explore parking areas across Agadir and check their current availability.', how_t: 'Smart Parking Made Simple', how_s: 'Finding a parking space has never been easier.', ins_t: 'Know Before You Go', ins_s: 'Discover parking trends and identify the best times to find an available space.', why_t: 'Why Choose Smart Park?', cta_t: 'Your Parking Spot Is Just a Search Away.', cta_s: 'Explore Agadir with a smarter parking experience.' },
    fr: { nav_home: 'Accueil', nav_find: 'Trouver un parking', nav_areas: 'Zones de parking', nav_how: 'Comment ça marche', nav_about: 'À propos', nav_login: 'Connexion', cta_find: 'Trouver un parking', eyebrow: 'PARKING INTELLIGENT À AGADIR', h1a: 'Trouvez votre', h1b: 'place de parking.', h1c: 'Profitez du trajet.', lead: 'Découvrez les places de parking disponibles à Agadir. Scannez, vérifiez la disponibilité et garez-vous plus intelligemment.', ph: 'Où voulez-vous vous garer ?', b1: 'Trouver une place libre', b2: 'Disponibilité en temps réel', b3: 'Scanner & découvrir', areas_t: 'Trouvez un parking près de vous', areas_s: 'Explorez les parkings d’Agadir et consultez leur disponibilité.', how_t: 'Le parking intelligent, simplement', how_s: 'Trouver une place n’a jamais été aussi simple.', ins_t: 'Anticipez avant de partir', ins_s: 'Découvrez les tendances et les meilleurs moments pour trouver une place.', why_t: 'Pourquoi choisir Smart Park ?', cta_t: 'Votre place est à une recherche de distance.', cta_s: 'Explorez Agadir avec un parking plus intelligent.' },
    ar: { nav_home: 'الرئيسية', nav_find: 'ابحث عن موقف', nav_areas: 'مناطق الوقوف', nav_how: 'كيف يعمل', nav_about: 'من نحن', nav_login: 'تسجيل الدخول', cta_find: 'ابحث عن موقف', eyebrow: 'مواقف ذكية في أكادير', h1a: 'اعثر على', h1b: 'موقف سيارتك.', h1c: 'واستمتع بالرحلة.', lead: 'اكتشف مواقف السيارات المتاحة في أكادير. امسح الرمز، تحقق من التوفر وأوقف سيارتك بذكاء.', ph: 'أين تريد أن تركن؟', b1: 'ابحث عن موقف متاح', b2: 'التوفر الفوري', b3: 'امسح واكتشف', areas_t: 'اعثر على موقف قريب منك', areas_s: 'استكشف مواقف أكادير وتحقق من توفرها.', how_t: 'الوقوف الذكي ببساطة', how_s: 'لم يكن العثور على موقف أسهل من قبل.', ins_t: 'اعرف قبل أن تذهب', ins_s: 'اكتشف الاتجاهات وأفضل الأوقات لإيجاد مكان متاح.', why_t: 'لماذا Smart Park؟', cta_t: 'موقفك على بعد بحث واحد.', cta_s: 'استكشف أكادير بتجربة وقوف أذكى.' }
  };
  function setLang(l) {
    const d = I18N[l] || I18N.en;
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(e => { if (d[e.dataset.i18n]) e.textContent = d[e.dataset.i18n]; });
    $$('[data-i18n-ph]').forEach(e => { e.placeholder = d[e.dataset.i18nPh]; });
    try { localStorage.setItem('sp-lang', l); } catch (_) {}
  }
  $('#lang').addEventListener('change', e => setLang(e.target.value));
  try { const s = localStorage.getItem('sp-lang'); if (s && I18N[s]) { $('#lang').value = s; setLang(s); } } catch (_) {}

  /* ---------- Navbar ---------- */
  const burger = $('#burger'), links = $('#links');
  burger.addEventListener('click', () => {
    const o = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  const wrap = $('.nav-wrap');
  addEventListener('scroll', () => wrap.classList.toggle('scrolled', scrollY > 40), { passive: true });
  const sections = ['top', 'find'].map(id => $('#' + id));
  const navLinks = $$('.links a');
  const spy = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id === 'find' ? 'top' : e.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && spy.observe(s));

  /* ---------- Parking cards ---------- */
  const status = a => a.free === 0 ? ['full', 'Full'] : a.free / a.total < 0.3 ? ['lim', 'Limited'] : ['ok', 'Available'];
  const colors = { ok: 'var(--ok)', lim: 'var(--lim)', full: 'var(--full)' };
  const pIcon = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>';
  function renderCards(list) {
    const box = $('#cards');
    box.innerHTML = list.map(a => {
      const [k, label] = status(a);
      const bg = a.image ? `<img src="${a.image}" alt="${a.name}">` : '';
      return `<article class="card rv">
        <div class="ph" style="background:linear-gradient(135deg,${a.tint[0]},${a.tint[1]})">${bg}${a.image ? '' : pIcon}
          <span class="badge"><i class="dot ${k}"></i>${label}</span></div>
        <div class="body">
          <h3>${a.name}</h3><p class="addr"> ${a.address}</p>
          <div class="bar"><i data-w="${Math.round(a.free / a.total * 100)}" style="background:${colors[k]}"></i></div>
          <div class="meta"><span>${a.free} / ${a.total} spaces</span><span> ${a.min} min</span></div>
          <button class="link" data-id="${a.id}">View Details →</button>
        </div></article>`;
    }).join('');
    $('#empty').hidden = list.length > 0;
    $$('.card', box).forEach(observeReveal);
    requestAnimationFrame(() => setTimeout(() => $$('.bar i', box).forEach(b => b.style.width = b.dataset.w + '%'), 200));
  }
  $('#cards').addEventListener('click', e => {
    const b = e.target.closest('.link'); if (!b) return;
    const a = DEMO_AREAS.find(x => x.id == b.dataset.id);
    // TODO backend: navigate to /parking/:id
    alert(`${a.name}\n${a.address}\n${a.free}/${a.total} spaces (demo data)`);
  });
  $('#searchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#q').value.trim().toLowerCase();
    const res = DEMO_AREAS.filter(a => !q || (a.name + ' ' + a.address).toLowerCase().includes(q));
    renderCards(res);
    $('#areas').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  function observeReveal(el) { el.classList.add('rv'); io.observe(el); }
  $$('.head,.steps li,.phone,.insights,.feat article,.team-card,.cta').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; observeReveal(el); });

  /* ---------- Decorative QR (NOT a scannable code) ---------- */
  (function drawQR() {
    const n = 25, c = 10; let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const finder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    let r = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() > .52) r += `<rect x="${x * c}" y="${y * c}" width="${c - 1}" height="${c - 1}" rx="2"/>`;
    const f = (x, y) => `<rect x="${x * c}" y="${y * c}" width="${7 * c}" height="${7 * c}" rx="10"/><rect x="${(x + 1) * c}" y="${(y + 1) * c}" width="${5 * c}" height="${5 * c}" rx="6" fill="#fff"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}" rx="4"/>`;
    $('#qr').innerHTML = `<svg viewBox="0 0 ${n * c} ${n * c}">${r}${f(0, 0)}${f(n - 7, 0)}${f(0, n - 7)}</svg>`;
  })();
  const qr = $('#qr'), qInfo = $('#qrInfo');
  const showQR = () => { qInfo.classList.toggle('show'); $('#qrCaption').textContent = qInfo.classList.contains('show') ? 'Example of the info a real QR would open' : 'Tap the QR code to preview'; };
  qr.addEventListener('click', showQR);
  qr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showQR(); } });

  /* ---------- Chart (SVG, demo data) ---------- */
  const chart = $('#chart');
  const W = 560, H = 260, P = { l: 34, r: 10, t: 14, b: 28 };
  const X = i => P.l + i * (W - P.l - P.r) / (HOURS.length - 1);
  const Y = v => P.t + (1 - v / 100) * (H - P.t - P.b);
  const col = v => v < 45 ? '#22B573' : v < 75 ? '#F5A623' : '#E94B4B';
  function smooth(pts) {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`; }
    return d;
  }
  function drawChart(key) {
    const data = DEMO_HOURLY[key];
    const pts = data.map((v, i) => [X(i), Y(v)]);
    const line = smooth(pts);
    const area = `${line} L${X(data.length - 1)},${Y(0)} L${X(0)},${Y(0)} Z`;
    let grid = '';
    [0, 50, 100].forEach(v => grid += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3edf6" stroke-dasharray="4 5"/><text x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}%</text>`);
    HOURS.forEach((h, i) => { if (i % 2 === 0) grid += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${h}h</text>`; });
    chart.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0878D1" stop-opacity=".35"/><stop offset="1" stop-color="#0878D1" stop-opacity="0"/></linearGradient></defs>
      ${grid}<path d="${area}" fill="url(#g)" id="ar" opacity="0"/><path d="${line}" fill="none" stroke="#0878D1" stroke-width="3" stroke-linecap="round" id="ln"/>
      ${data.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#fff" stroke="${col(v)}" stroke-width="3" class="pt" data-i="${i}"/>`).join('')}</svg><div class="tip" id="tip"></div>`;
    const ln = $('#ln', chart), L = ln.getTotalLength();
    ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L;
    ln.getBoundingClientRect();
    ln.style.transition = 'stroke-dashoffset 1.4s ease'; ln.style.strokeDashoffset = 0;
    setTimeout(() => { const a = $('#ar', chart); a.style.transition = 'opacity .8s'; a.style.opacity = 1; }, 600);
    const tip = $('#tip', chart);
    $$('.pt', chart).forEach(p => {
      p.style.cursor = 'pointer';
      p.addEventListener('mouseenter', () => {
        const i = +p.dataset.i, r = chart.getBoundingClientRect(), s = r.width / W;
        tip.textContent = `${HOURS[i]}h · ${data[i]}% occupied`;
        tip.style.left = X(i) * s + 'px'; tip.style.top = Y(data[i]) * s + 'px'; tip.classList.add('on');
      });
      p.addEventListener('mouseleave', () => tip.classList.remove('on'));
    });
    // stats
    const max = Math.max(...data), min = Math.min(...data);
    const hi = HOURS.filter((h, i) => data[i] >= max - 6), lo = HOURS.filter((h, i) => data[i] <= min + 8);
    $('#sPeak').textContent = `${hi[0]}h–${hi[hi.length - 1] + 1}h`;
    $('#sQuiet').textContent = `${lo[0]}h–${lo[lo.length - 1] + 1}h`;
    countTo($('#sAvg'), Math.round(data.reduce((a, b) => a + b) / data.length), '%');
  }
  function countTo(el, to, suf = '') {
    const t0 = performance.now();
    (function f(t) { const p = Math.min((t - t0) / 900, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => { $$('.tab').forEach(x => x.classList.remove('on')); t.classList.add('on'); drawChart(t.dataset.day); }));
  let drawn = false;
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !drawn) { drawn = true; drawChart('week'); o.disconnect(); } }, { threshold: .3 }).observe($('#insights'));

  /* ---------- Newsletter validation ---------- */
  $('#subForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#email').value.trim(), m = $('#subMsg');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    m.textContent = ok ? 'Thank you! (demo — connect your mailing service)' : 'Please enter a valid email address.';
    m.style.color = ok ? '#7be0b0' : '#ff9d9d';
    if (ok) $('#email').value = '';
  });

  renderCards(DEMO_AREAS);
})();
