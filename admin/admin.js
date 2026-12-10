const TARIF_HEURE = 5;
const ALL_SPOTS = Array.from({ length: 20 }, (_, i) => `A-${String(i + 1).padStart(2, '0')}`);
const TOTAL_PLACES = ALL_SPOTS.length;
const $ = id => document.getElementById(id);
const nqi = t => String(t).replace(/[<>"`]/g, '').replace(/'/g, '’').trim();
const estAujourdhui = d => !!d && new Date(d).toDateString() === new Date().toDateString();
const heureCourte = d => new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

let voitures = JSON.parse(localStorage.getItem('smartpark_voitures')) || [
  { id: 'TCK-101', driver: 'Youssef Alami', phone: '0661234567', plate: '45821-B-6', type: 'Voiture', spot: 'A-01', entryTime: new Date(Date.now() - 7200000).toISOString(), status: 'active', paid: 0 },
  { id: 'TCK-102', driver: 'Salma Bennani', phone: '0670981122', plate: '11209-A-1', type: 'Voiture', spot: 'A-04', entryTime: new Date(Date.now() - 3600000).toISOString(), status: 'active', paid: 0 },
  { id: 'TCK-103', driver: 'Karim Tazi', phone: '0655443322', plate: '88340-D-33', type: 'Camionnette', spot: 'A-07', entryTime: new Date().toISOString(), status: 'active', paid: 0 }
];
let ticketEnAttenteSortie = null;
let voituresChart = null, placesChart = null;
const cameras = {};

function sauverEtActualiser() {
  localStorage.setItem('smartpark_voitures', JSON.stringify(voitures));
  afficherDashboard();
}

function updateClock() {
  $('liveClock').textContent = new Date().toLocaleTimeString();
}

function toggleSidebar() {
  if (window.innerWidth > 960) {
    document.body.classList.toggle('mini');
  } else {
    $('sidebar').classList.toggle('open');
  }
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function () {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
    $('sidebar').classList.remove('open');
  });
});

function allerNouvelleEntree() {
  const input = $('plateInput');
  input.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => input.focus(), 300);
}

let toastTimer;
function showToast(message) {
  $('toastMsg').textContent = message;
  $('toastBox').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toastBox').classList.remove('show'), 3000);
}

function creerCharts() {
  if (typeof Chart === 'undefined') return;
  voituresChart = new Chart($('voituresChart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{ label: 'Total Voitures', data: [320, 410, 390, 520, 610, 680], borderColor: '#2563eb', backgroundColor: 'rgba(37, 99, 235, 0.1)', borderWidth: 2, tension: 0.35, fill: true }]
    },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });
  placesChart = new Chart($('placesChart'), {
    type: 'doughnut',
    data: { labels: ['Plein', 'Non Plein'], datasets: [{ data: [0, TOTAL_PLACES], backgroundColor: ['#dc2626', '#16a34a'], borderWidth: 0 }] },
    options: { cutout: '72%' }
  });
}

function afficherDashboard() {
  const actives = voitures.filter(v => v.status === 'active');
  const plein = actives.length;
  const nonPlein = Math.max(0, TOTAL_PLACES - plein);

  $('totalSpotsLabel').textContent = TOTAL_PLACES;
  $('nonPleinCount').textContent = nonPlein;
  $('pleinCount').textContent = `${plein} Plein`;
  $('libreSub').textContent = `${nonPlein} Non Plein`;
  $('voituresJourCount').textContent = voitures.filter(v => estAujourdhui(v.entryTime)).length;
  $('occupancyPercent').textContent = `${Math.round((plein / TOTAL_PLACES) * 100)}%`;
  $('revenueCount').textContent = voitures.filter(v => estAujourdhui(v.exitTime)).reduce((s, v) => s + v.paid, 0);

  if (placesChart) {
    placesChart.data.datasets[0].data = [plein, nonPlein];
    placesChart.update();
  }
  afficherPlanVisuel(actives);

  const filtre = $('tableFilterInput').value.trim().toUpperCase();
  $('voituresTableBody').innerHTML = voitures
    .slice()
    .reverse()
    .filter(v => !filtre || [v.plate, v.id, v.driver || ''].some(x => x.toUpperCase().includes(filtre)))
    .map(v => {
      const actif = v.status === 'active';
      return `<tr>
        <td><strong>${v.id}</strong></td>
        <td>${v.driver || 'Client Passage'}</td>
        <td>${v.plate}</td>
        <td>${v.type}</td>
        <td><strong>${v.spot}</strong></td>
        <td>${heureCourte(v.entryTime)}</td>
        <td><span class="status-pill ${actif ? 'status-in' : 'status-out'}">${actif ? 'Sur place' : `Sortie (${v.paid} DH)`}</span></td>
        <td>
          <button class="btn-sm btn-qr" onclick="ouvrirTicket('${v.id}')"><i class="fa-solid fa-print"></i> Ticket</button>
          ${actif ? `<button class="btn-sm btn-exit" onclick="preparerSortieParId('${v.id}')"><i class="fa-solid fa-right-from-bracket"></i> Sortie</button>` : ''}
        </td>
      </tr>`;
    })
    .join('');
}

function afficherPlanVisuel(actives) {
  const grid = $('placesGrid');
  const choisie = $('spotInput').value.trim().toUpperCase();
  grid.innerHTML = '';

  ALL_SPOTS.forEach(spot => {
    const car = actives.find(v => v.spot === spot);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = car ? 'spot-btn spot-plein' : `spot-btn spot-libre ${choisie === spot ? 'selected' : ''}`;
    btn.innerHTML = `${spot}<span class="spot-plate">${car ? car.plate : 'Libre'}</span>`;
    if (!car) {
      btn.onclick = () => {
        $('spotInput').value = spot;
        afficherDashboard();
        showToast(`Place ${spot} sélectionnée`);
      };
    }
    grid.appendChild(btn);
  });
}

function simulerScanClient(qrText) {
  $('clientQrInput').value = qrText;
  traiterQrClient(qrText);
}

function lireQrClientManuel(e) {
  e.preventDefault();
  const val = $('clientQrInput').value.trim();
  if (val) traiterQrClient(val);
}

function traiterQrClient(brut) {
  const texte = nqi(brut);
  const champ = (cle, defaut) => (texte.match(new RegExp(cle + ':([^|]+)', 'i'))?.[1] || defaut).trim();
  const nom = champ('Nom', 'Client Passage');
  const plate = champ('Matricule', texte).toUpperCase();
  const type = champ('Type', 'Voiture');
  const libre = ALL_SPOTS.find(s => !voitures.some(v => v.status === 'active' && v.spot === s)) || '';

  $('driverNameInput').value = nom;
  $('driverPhoneInput').value = champ('Tel', '');
  $('plateInput').value = plate;
  $('spotInput').value = libre;
  $('typeInput').value = ['Voiture', 'Moto', 'Camionnette'].includes(type) ? type : 'Voiture';

  $('scannedClientCard').style.display = 'block';
  $('scannedClientCard').innerHTML = `<strong>Client détecté :</strong> ${nom} • Matricule : <strong>${plate}</strong> • Place proposée : <strong>${libre || 'aucune'}</strong>`;
  afficherDashboard();
}

function ajouterVoiture(e) {
  e.preventDefault();
  const actives = voitures.filter(v => v.status === 'active');
  if (actives.length >= TOTAL_PLACES) return showToast('Parking complètement PLEIN !');

  const driver = nqi($('driverNameInput').value) || 'Client Passage';
  const phone = nqi($('driverPhoneInput').value);
  const plate = nqi($('plateInput').value).toUpperCase();
  const spot = nqi($('spotInput').value).toUpperCase();
  const type = $('typeInput').value;

  if (!plate) return showToast('Matricule obligatoire');
  if (!ALL_SPOTS.includes(spot)) return showToast('Place invalide (A-01 à A-20)');
  if (actives.some(v => v.spot === spot)) return showToast(`La place ${spot} est déjà occupée !`);
  if (actives.some(v => v.plate === plate)) return showToast(`Le véhicule ${plate} est déjà dans le parking`);

  const id = 'TCK-' + (Math.max(100, ...voitures.map(v => Number(v.id.slice(4)))) + 1);
  voitures.push({ id, driver, phone, plate, type, spot, entryTime: new Date().toISOString(), status: 'active', paid: 0 });

  e.target.reset();
  $('clientQrInput').value = '';
  $('scannedClientCard').style.display = 'none';
  sauverEtActualiser();
  ouvrirTicket(id);
  showToast(`Entrée validée • Ticket ${id}`);
}

function chercherTicketSortie(e) {
  e.preventDefault();
  const val = $('scanInput').value.trim();
  if (val) preparerSortieParId(val);
}

function preparerSortieParId(brut) {
  const query = nqi(brut);
  const cle = (query.match(/Ticket:([A-Z0-9-]+)/i)?.[1] || query).toUpperCase();
  const v = voitures.find(x => x.status === 'active' && (x.id === cle || x.plate === cle));
  const preview = $('exitPreviewBox');

  if (!v) {
    ticketEnAttenteSortie = null;
    preview.innerHTML = `<div class="exit-preview-empty" style="color:#dc2626;">Aucun ticket actif trouvé pour "${query}".</div>`;
    return;
  }

  const heures = Math.max(1, Math.ceil((Date.now() - new Date(v.entryTime)) / 3600000));
  const montant = heures * TARIF_HEURE;
  ticketEnAttenteSortie = { id: v.id, montant };

  preview.innerHTML = `
    <div class="exit-info-row"><span>Ticket :</span><strong>${v.id}</strong></div>
    <div class="exit-info-row"><span>Conducteur :</span><strong>${v.driver || 'Client Passage'}</strong></div>
    <div class="exit-info-row"><span>Matricule :</span><strong>${v.plate}</strong></div>
    <div class="exit-info-row"><span>Place libérée :</span><strong>${v.spot}</strong></div>
    <div class="exit-total">
      <span>À payer : ${montant} DH (${heures}h)</span>
      <button type="button" class="btn-success" onclick="confirmerSortie()"><i class="fa-solid fa-check"></i> Confirmer Sortie</button>
    </div>`;
}

function confirmerSortie() {
  if (!ticketEnAttenteSortie) return;
  const v = voitures.find(x => x.id === ticketEnAttenteSortie.id && x.status === 'active');
  if (!v) return;

  v.status = 'completed';
  v.paid = ticketEnAttenteSortie.montant;
  v.exitTime = new Date().toISOString();
  ticketEnAttenteSortie = null;

  $('scanInput').value = '';
  $('exitPreviewBox').innerHTML = `<div class="exit-preview-empty" style="color:#15803d;">Sortie validée ! La place <strong>${v.spot}</strong> est libre.</div>`;
  sauverEtActualiser();
  showToast(`Sortie confirmée • Place ${v.spot} libérée`);
}

async function basculerCamera(idDiv, onScan) {
  const div = $(idDiv);
  try {
    if (cameras[idDiv]) {
      const scanner = cameras[idDiv];
      delete cameras[idDiv];
      await scanner.stop();
      div.style.display = 'none';
      return;
    }
    div.style.display = 'block';
    const scanner = new Html5Qrcode(idDiv);
    let lu = false;
    await scanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: 200 }, text => {
      if (lu) return;
      lu = true;
      onScan(text);
      basculerCamera(idDiv, onScan);
    }, () => {});
    cameras[idDiv] = scanner;
  } catch {
    div.style.display = 'none';
    showToast('Caméra indisponible');
  }
}

function toggleEntryCamera() {
  basculerCamera('entry-qr-reader', simulerScanClient);
}

function toggleExitCamera() {
  basculerCamera('exit-qr-reader', text => {
    $('scanInput').value = text;
    preparerSortieParId(text);
  });
}

function ouvrirTicket(id) {
  const v = voitures.find(x => x.id === id);
  if (!v) return;

  const data = encodeURIComponent(`SmartPark | Ticket:${v.id} | Matricule:${v.plate} | Place:${v.spot}`);
  $('qrImage').src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${data}`;
  $('ticketDetailsBox').innerHTML = `
    <div><strong>Ticket :</strong> ${v.id}</div>
    <div><strong>Conducteur :</strong> ${v.driver || 'Client Passage'}</div>
    <div><strong>Matricule :</strong> ${v.plate}</div>
    <div><strong>Place :</strong> ${v.spot}</div>
    <div><strong>Entrée :</strong> ${new Date(v.entryTime).toLocaleDateString('fr-FR')} à ${heureCourte(v.entryTime)}</div>
    <div><strong>Tarif :</strong> ${TARIF_HEURE} DH / heure</div>`;
  $('qrModal').style.display = 'flex';
}

function fermerModal(e) {
  if (e.target.id === 'qrModal') $('qrModal').style.display = 'none';
}

setInterval(updateClock, 1000);
updateClock();
creerCharts();
afficherDashboard();

// Lien actif selon le scroll
const liens = [...document.querySelectorAll('.nav-link')];
// Bloquer le suivi pendant le scroll lancé par un clic
let bloque = false, minuterie;
function attendreFin() {
  clearTimeout(minuterie);
  minuterie = setTimeout(() => bloque = false, 150);
}
liens.forEach(l => l.addEventListener('click', () => {
  bloque = true;
  attendreFin();
}));

function suivreScroll() {
  if (bloque) return attendreFin();
  let actif = liens[0];
  liens.forEach(lien => {
    const section = document.querySelector(lien.getAttribute('href'));
    if (section.getBoundingClientRect().top <= 150) actif = lien;
  });
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    actif = liens[liens.length - 1];
  }
  liens.forEach(l => l.classList.toggle('active', l === actif));
}
window.addEventListener('scroll', suivreScroll, { passive: true });
suivreScroll();

// ===== OPTIONS =====
const topDroite = document.querySelector('.topbar-right');
topDroite.insertAdjacentHTML('afterbegin', `
  <button type="button" class="btn-secondary" id="modeBtn" aria-label="Mode sombre"><i class="fa-solid fa-moon"></i></button>`);
$('occupancyPercent').parentElement.insertAdjacentHTML('beforeend', '<div class="barre"><div id="barreOcc"></div></div>');

const infos = v => {
  const min = Math.max(0, Math.floor((Date.now() - new Date(v.entryTime)) / 60000));
  const montant = Math.max(1, Math.ceil((Date.now() - new Date(v.entryTime)) / 3600000)) * TARIF_HEURE;
  return { duree: `${Math.floor(min / 1440)}j ${Math.floor(min / 60) % 24}h ${min % 60}min`, montant };
};

// Chiffres animés
const anciens = {};
function animer(id, suffixe = '') {
  const el = $(id), fin = parseInt(el.textContent, 10), debut = anciens[id] ?? 0;
  anciens[id] = fin;
  cancelAnimationFrame(el.anim);
  if (fin === debut) return;
  const t0 = performance.now();
  el.textContent = debut + suffixe;
  const pas = t => {
    const p = Math.min(1, Math.max(0, (t - t0) / 600));
    el.textContent = Math.round(debut + (fin - debut) * p) + suffixe;
    if (p < 1) el.anim = requestAnimationFrame(pas);
  };
  el.anim = requestAnimationFrame(pas);
}

const dessiner = afficherDashboard;
afficherDashboard = function () {
  dessiner();
  const actives = voitures.filter(v => v.status === 'active');

  // Durée au survol d'une place occupée
  [...$('placesGrid').children].forEach((btn, i) => {
    const v = actives.find(x => x.spot === ALL_SPOTS[i]);
    if (v) btn.title = `${v.plate} • ${infos(v).duree} • ${infos(v).montant} DH`;
  });

  // Durée en direct dans le journal
  [...$('voituresTableBody').rows].forEach(ligne => {
    const v = actives.find(x => x.id === ligne.cells[0].textContent);
    if (v) ligne.cells[5].insertAdjacentHTML('beforeend', `<small class="duree">${infos(v).duree} • ${infos(v).montant} DH</small>`);
  });

  const taux = Math.round(actives.length / TOTAL_PLACES * 100);
  $('barreOcc').style.width = taux + '%';
  $('barreOcc').style.background = taux < 60 ? 'var(--c-ok, #16a34a)' : taux < 85 ? 'var(--c-warn, #f97316)' : 'var(--c-full, #dc2626)';

  animer('nonPleinCount');
  animer('voituresJourCount');
  animer('revenueCount');
  animer('occupancyPercent', '%');
};

// Mode sombre
function appliquerMode(sombre) {
  document.body.classList.toggle('dark', sombre);
  $('modeBtn').innerHTML = `<i class="fa-solid ${sombre ? 'fa-sun' : 'fa-moon'}"></i>`;
  localStorage.setItem('smartpark_dark', sombre ? '1' : '0');
  if (placesChart) {
    placesChart.data.datasets[0].backgroundColor = sombre ? ['#fb7185', '#2dd4bf'] : ['#dc2626', '#16a34a'];
    placesChart.options.plugins.legend = { labels: { color: sombre ? '#e2e8f0' : '#666' } };
    placesChart.update();
    Object.values(voituresChart.options.scales).forEach(axe => axe.ticks = { ...axe.ticks, color: sombre ? '#9fb0cc' : '#666' });
    voituresChart.update();
  }
}
$('modeBtn').onclick = () => appliquerMode(!document.body.classList.contains('dark'));
appliquerMode(localStorage.getItem('smartpark_dark') === '1');

afficherDashboard();
setInterval(() => afficherDashboard(), 60000);

// ===== STYLE =====
const iconesType = { Voiture: 'fa-car-side', Moto: 'fa-motorcycle', Camionnette: 'fa-van-shuttle' };
let occupeesAvant = null;
const dessinerStyle = afficherDashboard;
afficherDashboard = function () {
  dessinerStyle();
  const actives = voitures.filter(v => v.status === 'active');

  [...$('placesGrid').children].forEach((btn, i) => {
    const v = actives.find(x => x.spot === ALL_SPOTS[i]);
    if (v) btn.insertAdjacentHTML('afterbegin', `<i class="fa-solid ${iconesType[v.type] || 'fa-car-side'}"></i>`);
    else if (occupeesAvant?.has(ALL_SPOTS[i])) btn.classList.add('liberee');
  });
  occupeesAvant = new Set(actives.map(v => v.spot));
};
afficherDashboard();

if (voituresChart) {
  const degrade = $('voituresChart').getContext('2d').createLinearGradient(0, 0, 0, 300);
  degrade.addColorStop(0, 'rgba(37, 99, 235, 0.45)');
  degrade.addColorStop(1, 'rgba(37, 99, 235, 0)');
  voituresChart.data.datasets[0].backgroundColor = degrade;
  [voituresChart, placesChart].forEach(c => {
    c.options.plugins.tooltip = { backgroundColor: '#14366e', padding: 12, cornerRadius: 10, displayColors: false };
    c.update();
  });
}

// Apparition au scroll
if ('IntersectionObserver' in window) {
  const observateur = new IntersectionObserver(entrees => entrees.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    observateur.unobserve(e.target);
  }));
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.add('cache');
    observateur.observe(sec);
  });
}
