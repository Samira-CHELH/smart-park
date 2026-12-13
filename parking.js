const VEHICLE_META = {
  voiture: { label: "Voiture", icon: "fa-car" },
  moto: { label: "Moto", icon: "fa-motorcycle" },
  camionnette: { label: "Camionnette", icon: "fa-van-shuttle" },
  bus_camion: { label: "Bus / Camion", icon: "fa-bus" }
};

// 18 parkings à travers tous les quartiers d'Agadir uniquement
const parkings = [
  {
    id: 1,
    name: "Parking Marina Agadir",
    zone: "Marina & Plage",
    area: "Secteur Balnéaire, Marina d'Agadir",
    availableSpots: 34,
    totalSpots: 180,
    price: 5,
    rating: 4.9,
    lat: 30.4258,
    lng: -9.6133,
    vehicles: ["voiture", "moto"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Parking Corniche & Plage d'Agadir",
    zone: "Marina & Plage",
    area: "Boulevard du 20 Août, Front de Mer",
    availableSpots: 46,
    totalSpots: 220,
    price: 5,
    rating: 4.8,
    lat: 30.4136,
    lng: -9.6039,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Parking Vallée des Oiseaux",
    zone: "Marina & Plage",
    area: "Boulevard Hassan II / Vallée des Oiseaux",
    availableSpots: 19,
    totalSpots: 95,
    price: 4,
    rating: 4.7,
    lat: 30.4178,
    lng: -9.5985,
    vehicles: ["voiture", "moto"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Parking Place Al Amal",
    zone: "Marina & Plage",
    area: "Avenue Mohammed V / Place Al Amal",
    availableSpots: 27,
    totalSpots: 140,
    price: 4,
    rating: 4.8,
    lat: 30.4162,
    lng: -9.5968,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Parking Talborjt Centre",
    zone: "Centre & Talborjt",
    area: "Boulevard Mohammed Cheikh Saâdi, Talborjt",
    availableSpots: 12,
    totalSpots: 90,
    price: 4,
    rating: 4.6,
    lat: 30.4222,
    lng: -9.5911,
    vehicles: ["voiture", "moto"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Parking Jardin Ibn Zaidoun",
    zone: "Centre & Talborjt",
    area: "Avenue Prince Moulay Abdellah, Nouveau Talborjt",
    availableSpots: 23,
    totalSpots: 110,
    price: 3,
    rating: 4.6,
    lat: 30.4204,
    lng: -9.5882,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Parking Avenue Général Kettani",
    zone: "Centre & Talborjt",
    area: "Quartier Administratif / Wilaya d'Agadir",
    availableSpots: 15,
    totalSpots: 85,
    price: 4,
    rating: 4.5,
    lat: 30.4150,
    lng: -9.5904,
    vehicles: ["voiture", "moto"],
    image: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Parking Souk El Had",
    zone: "Souk El Had & Dakhla",
    area: "Avenue Abderrahim Bouabid / Porte 6",
    availableSpots: 0,
    totalSpots: 250,
    price: 3,
    rating: 4.5,
    lat: 30.4095,
    lng: -9.5852,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Parking Cité Dakhla",
    zone: "Souk El Had & Dakhla",
    area: "Avenue Allal El Fassi, Quartier Dakhla",
    availableSpots: 31,
    totalSpots: 120,
    price: 3,
    rating: 4.6,
    lat: 30.4048,
    lng: -9.5635,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Parking Quartier Salam",
    zone: "Souk El Had & Dakhla",
    area: "Avenue des FAR, Cité Salam",
    availableSpots: 28,
    totalSpots: 130,
    price: 3,
    rating: 4.7,
    lat: 30.4012,
    lng: -9.5558,
    vehicles: ["voiture", "moto", "camionnette", "bus_camion"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Parking Agadir Bay / Founty",
    zone: "Founty & Sonaba",
    area: "Cité Founty, Secteur Hôtelier",
    availableSpots: 42,
    totalSpots: 150,
    price: 5,
    rating: 4.8,
    lat: 30.3975,
    lng: -9.5915,
    vehicles: ["voiture", "moto", "camionnette", "bus_camion"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Parking Sonaba & Palais des Congrès",
    zone: "Founty & Sonaba",
    area: "Baie des Palmiers, Sonaba",
    availableSpots: 37,
    totalSpots: 165,
    price: 5,
    rating: 4.7,
    lat: 30.3910,
    lng: -9.5948,
    vehicles: ["voiture", "moto", "bus_camion"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "Parking Hay Mohammadi",
    zone: "Hay Mohammadi & Tilila",
    area: "Boulevard Mohamed V, Hay Mohammadi",
    availableSpots: 52,
    totalSpots: 170,
    price: 3,
    rating: 4.7,
    lat: 30.4185,
    lng: -9.5462,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "Parking Grand Stade Adrar",
    zone: "Hay Mohammadi & Tilila",
    area: "Route de Marrakech / Tilila",
    availableSpots: 110,
    totalSpots: 350,
    price: 3,
    rating: 4.8,
    lat: 30.4272,
    lng: -9.5405,
    vehicles: ["voiture", "moto", "camionnette", "bus_camion"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    name: "Parking Anza Plage & Surf",
    zone: "Anza & Port",
    area: "Corniche d'Anza, Agadir Nord",
    availableSpots: 29,
    totalSpots: 115,
    price: 2,
    rating: 4.6,
    lat: 30.4492,
    lng: -9.6540,
    vehicles: ["voiture", "moto", "camionnette"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "Parking Port de Pêche d'Agadir",
    zone: "Anza & Port",
    area: "Boulevard du Port / Zone Portuaire",
    availableSpots: 18,
    totalSpots: 140,
    price: 3,
    rating: 4.5,
    lat: 30.4310,
    lng: -9.6245,
    vehicles: ["voiture", "moto", "camionnette", "bus_camion"],
    image: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 17,
    name: "Parking Centre Tikiouine",
    zone: "Tikiouine & Aéroport",
    area: "Avenue Principale, Tikiouine",
    availableSpots: 33,
    totalSpots: 120,
    price: 2,
    rating: 4.6,
    lat: 30.3695,
    lng: -9.4932,
    vehicles: ["voiture", "moto", "camionnette", "bus_camion"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 18,
    name: "Parking Aéroport Agadir Al Massira",
    zone: "Tikiouine & Aéroport",
    area: "Terminal Passagers, Agadir Al Massira",
    availableSpots: 95,
    totalSpots: 400,
    price: 10,
    rating: 4.9,
    lat: 30.3225,
    lng: -9.4131,
    vehicles: ["voiture", "moto", "camionnette", "bus_camion"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80"
  }
];

let userLat = 30.4165;
let userLng = -9.5930;

let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem("smartpark_agadir_favs")) || [];
} catch (e) {
  favorites = [];
}

let isLiveMode = true;
try {
  const savedLive = localStorage.getItem("smartpark_agadir_live_mode");
  if (savedLive !== null) {
    isLiveMode = savedLive === "true";
  }
} catch (e) {
  isLiveMode = true;
}

let liveIntervalId = null;
const liveDeltas = new Map();
let showOnlyFavorites = false;
let selectedVehicle = "voiture";
let selectedParkingPrice = 0;
let openModalParkingId = null;

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
  return +(R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))).toFixed(1);
}

function updateDistances() {
  parkings.forEach(p => {
    p.distance = calculateDistance(userLat, userLng, p.lat, p.lng);
  });
}

function renderFavoritesSection() {
  const favListEl = document.getElementById("favoritesList");
  const favSectionCountEl = document.getElementById("favSectionCount");
  const toggleBtn = document.getElementById("toggleFavFilterBtn");

  if (favSectionCountEl) {
    favSectionCountEl.textContent = favorites.length;
  }

  if (toggleBtn) {
    toggleBtn.classList.toggle("active", showOnlyFavorites);
  }

  if (!favListEl) return;

  const favParkings = parkings.filter(p => favorites.includes(p.id));

  if (favParkings.length === 0) {
    favListEl.innerHTML = `
      <div class="favorites-empty">
        Aucun parking favori enregistré pour le moment à Agadir. Cliquez sur l'icône <i class="fa-solid fa-heart"></i> d'un parking pour l'ajouter ici.
      </div>
    `;
    return;
  }

  favListEl.innerHTML = favParkings.map(p => {
    const isAvailable = p.availableSpots > 0;
    return `
      <div class="fav-item-card">
        <div class="fav-item-info">
          <strong>${p.name}</strong>
          <span>${p.zone} • ${p.price} MAD / h • ${p.distance} km</span>
        </div>
        <div class="fav-item-meta">
          <span class="fav-spots-pill ${isAvailable ? '' : 'full'}">
            ${isAvailable ? `${p.availableSpots} libres` : 'Plein'}
          </span>
          <button type="button" class="fav-remove-btn" data-fav-id="${p.id}" title="Retirer des favoris">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(favId => favId !== id);
  } else {
    favorites.push(id);
  }
  try {
    localStorage.setItem("smartpark_agadir_favs", JSON.stringify(favorites));
  } catch (e) {}
  filterAndSort();
}

function renderParkings(list) {
  const parkingGrid = document.getElementById("parkingGrid");
  parkingGrid.innerHTML = "";

  const totalAvailableSpots = list.reduce((sum, p) => sum + p.availableSpots, 0);
  const availableParkings = list.filter(p => p.availableSpots > 0);
  const nearestParking = availableParkings.length > 0
    ? availableParkings.reduce((prev, curr) => prev.distance < curr.distance ? prev : curr)
    : null;

  document.getElementById("kpiTotalParkings").textContent = `${list.length} parkings`;
  document.getElementById("kpiAvailableSpots").textContent = `${totalAvailableSpots} places`;
  document.getElementById("kpiNearestName").textContent = nearestParking
    ? `${nearestParking.name} (${nearestParking.distance} km)`
    : "Aucune place libre";

  renderFavoritesSection();

  if (list.length === 0) {
    parkingGrid.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-car-burst" style="font-size: 2.2rem; margin-bottom: 12px; color: #2563EB;"></i>
        <h3>Aucun parking trouvé à Agadir</h3>
        <p>Aucun parking ne correspond à vos critères actuels dans ce quartier.</p>
        <button type="button" id="resetFiltersBtn">Réinitialiser les filtres</button>
      </div>
    `;
    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);
    return;
  }

  const now = Date.now();

  list.forEach(p => {
    const isAvailable = p.availableSpots > 0;
    const isNearest = nearestParking && p.id === nearestParking.id;
    const isFav = favorites.includes(p.id);
    const availablePercent = Math.round((p.availableSpots / p.totalSpots) * 100);
    const barColor = !isAvailable ? "#b91c1c" : availablePercent < 20 ? "#d97706" : "#15803d";

    const recentDeltaObj = liveDeltas.get(p.id);
    const showDelta = isLiveMode && recentDeltaObj && (now - recentDeltaObj.time < 3400);
    const deltaText = showDelta ? `${recentDeltaObj.delta > 0 ? '+' : ''}${recentDeltaObj.delta}` : "";

    const vehicleBadgesHTML = p.vehicles.map(vKey => {
      const meta = VEHICLE_META[vKey];
      const isHighlighted = selectedVehicle === vKey;
      return `<span class="v-badge ${isHighlighted ? 'highlighted' : ''}"><i class="fa-solid ${meta.icon}"></i> ${meta.label}</span>`;
    }).join("");

    const card = document.createElement("div");
    card.className = `card${showDelta ? " live-updated" : ""}`;
    card.innerHTML = `
      <div class="card-image-wrap">
        ${isNearest ? `<span class="nearest-tag"><i class="fa-solid fa-bolt"></i> Plus proche</span>` : ""}
        <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${p.id}" title="Ajouter aux favoris">
          <i class="fa-solid fa-heart"></i>
        </button>
        <span class="distance-tag"><i class="fa-solid fa-route"></i> ${p.distance} km</span>
        <img src="${p.image}" alt="${p.name}" referrerpolicy="no-referrer" onerror="this.src='https://placehold.co/600x320/0B1A30/FFFFFF?text=SmartPark+Agadir'">
      </div>

      <div class="card-body">
        <div class="card-top-meta">
          <span class="city-pill">${p.zone}</span>
          <span class="rating"><i class="fa-solid fa-star"></i> ${p.rating}</span>
        </div>

        <h3 class="card-title">${p.name}</h3>
        <p class="card-loc"><i class="fa-solid fa-location-dot"></i> ${p.area}</p>

        <div class="vehicle-badges">
          ${vehicleBadgesHTML}
        </div>

        <div class="status-row">
          <div class="status-left">
            <div class="status-badge ${isAvailable ? 'available' : 'full'}">
              <span class="dot"></span>
              ${isAvailable ? `${p.availableSpots} libres` : 'Plein'}
            </div>
            ${showDelta ? `<span class="live-delta-badge ${recentDeltaObj.delta > 0 ? 'up' : 'down'}">${deltaText}</span>` : ""}
          </div>
          <span class="capacity-text">${p.availableSpots} / ${p.totalSpots} places</span>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width: ${availablePercent}%; background: ${barColor};"></div>
        </div>

        <div class="card-footer">
          <div class="price">${p.price} MAD <span>/ h</span></div>
          <button type="button" class="btn-secondary-link" data-details-id="${p.id}">
            <i class="fa-solid fa-calculator"></i> Détails &amp; Tarif
          </button>
        </div>

        <div class="card-actions">
          <a class="btn-primary-cta" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}" target="_blank" rel="noopener noreferrer">
            <i class="fa-solid fa-diamond-turn-right"></i> Voir l'itinéraire
          </a>
        </div>
      </div>
    `;
    parkingGrid.appendChild(card);
  });
}

function filterAndSort() {
  const searchInput = document.getElementById("searchInput");
  const query = searchInput.value.toLowerCase();
  const zone = document.getElementById("zoneFilter").value;
  const status = document.getElementById("statusFilter").value;
  const sort = document.getElementById("sortFilter").value;

  document.getElementById("clearSearchBtn").style.display = query ? "block" : "none";

  document.querySelectorAll(".pill-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.zone === zone);
  });

  document.querySelectorAll(".vehicle-card").forEach(card => {
    card.classList.toggle("active", card.dataset.vehicle === selectedVehicle);
  });

  const labelEl = document.getElementById("selectedVehicleLabel");
  if (labelEl) {
    labelEl.textContent = selectedVehicle
      ? `Filtre actif : ${VEHICLE_META[selectedVehicle].label}`
      : "Tous les véhicules";
  }

  let filtered = parkings.filter(p => {
    const matchesQuery =
      p.name.toLowerCase().includes(query) ||
      p.area.toLowerCase().includes(query) ||
      p.zone.toLowerCase().includes(query);
    const matchesZone = zone === "all" || p.zone === zone;
    const matchesStatus =
      status === "all" ||
      (status === "available" && p.availableSpots > 0) ||
      (status === "full" && p.availableSpots === 0);
    const matchesFav = !showOnlyFavorites || favorites.includes(p.id);
    const matchesVehicle = !selectedVehicle || p.vehicles.includes(selectedVehicle);
    return matchesQuery && matchesZone && matchesStatus && matchesFav && matchesVehicle;
  });

  if (sort === "distance") filtered.sort((a, b) => a.distance - b.distance);
  else if (sort === "price") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "spots") filtered.sort((a, b) => b.availableSpots - a.availableSpots);

  renderParkings(filtered);
}

function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("zoneFilter").value = "all";
  document.getElementById("statusFilter").value = "all";
  document.getElementById("sortFilter").value = "distance";
  selectedVehicle = "voiture";
  showOnlyFavorites = false;
  setActiveNavPill("parkings");
  filterAndSort();
}

function setActiveNavPill(routeName) {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.route === routeName);
  });
}

function updateModalLiveStatus() {
  if (openModalParkingId === null) return;
  const modal = document.getElementById("detailsModal");
  if (modal.style.display !== "flex") return;

  const p = parkings.find(item => item.id === openModalParkingId);
  if (!p) return;

  const isAvailable = p.availableSpots > 0;
  const badge = document.getElementById("modalBadge");
  badge.textContent = isAvailable ? `${p.availableSpots} libres` : "Plein";
  badge.className = `badge ${isAvailable ? 'available' : 'full'}`;
}

function simulateLiveTick() {
  if (!isLiveMode) return;

  const updatesCount = Math.floor(Math.random() * 2) + 2;
  const pickedIndices = new Set();

  while (pickedIndices.size < updatesCount && pickedIndices.size < parkings.length) {
    pickedIndices.add(Math.floor(Math.random() * parkings.length));
  }

  pickedIndices.forEach(idx => {
    const p = parkings[idx];
    const possibleSteps = [-2, -1, 1, 2, 3];
    let delta = possibleSteps[Math.floor(Math.random() * possibleSteps.length)];

    if (p.availableSpots === 0) {
      delta = Math.random() > 0.35 ? 1 : 2;
    }

    const nextSpots = Math.max(0, Math.min(p.totalSpots, p.availableSpots + delta));
    const actualDelta = nextSpots - p.availableSpots;

    if (actualDelta !== 0) {
      p.availableSpots = nextSpots;
      liveDeltas.set(p.id, { delta: actualDelta, time: Date.now() });
    }
  });

  filterAndSort();
  updateModalLiveStatus();
}

function syncLiveModeUI() {
  const btn = document.getElementById("liveModeBtn");
  const text = document.getElementById("liveModeText");
  const kpiLiveIndicator = document.getElementById("kpiLiveIndicator");

  if (btn && text) {
    btn.classList.toggle("active", isLiveMode);
    btn.setAttribute("aria-pressed", String(isLiveMode));
    text.textContent = isLiveMode ? "Mode Live : ON" : "Mode Live : OFF";
  }

  if (kpiLiveIndicator) {
    kpiLiveIndicator.textContent = isLiveMode ? "LIVE" : "PAUSE";
    kpiLiveIndicator.classList.toggle("paused", !isLiveMode);
  }

  if (liveIntervalId) {
    clearInterval(liveIntervalId);
    liveIntervalId = null;
  }

  if (isLiveMode) {
    liveIntervalId = setInterval(simulateLiveTick, 3500);
  } else {
    liveDeltas.clear();
    filterAndSort();
  }
}

function toggleLiveMode() {
  isLiveMode = !isLiveMode;
  try {
    localStorage.setItem("smartpark_agadir_live_mode", String(isLiveMode));
  } catch (e) {}
  syncLiveModeUI();
  if (isLiveMode) {
    simulateLiveTick();
  }
}

function locateNearestParking() {
  const triggerSort = () => {
    showOnlyFavorites = false;
    document.getElementById("statusFilter").value = "available";
    document.getElementById("sortFilter").value = "distance";
    filterAndSort();
    const parkingsSection = document.getElementById("parkings");
    if (parkingsSection) {
      parkingsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLat = pos.coords.latitude;
        userLng = pos.coords.longitude;
        updateDistances();
        document.getElementById("geoStatus").textContent =
          "Position GPS détectée : les parkings d'Agadir sont triés par proximité.";
        triggerSort();
      },
      () => {
        updateDistances();
        document.getElementById("geoStatus").textContent =
          "Distances calculées depuis le centre d'Agadir (trié par proximité).";
        triggerSort();
      }
    );
  } else {
    updateDistances();
    triggerSort();
  }
}

// Event delegation for Parking Grid buttons
document.getElementById("parkingGrid").addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav-id]");
  if (favBtn) {
    toggleFavorite(Number(favBtn.dataset.favId));
    return;
  }

  const detailsBtn = e.target.closest("[data-details-id]");
  if (detailsBtn) {
    openDetails(Number(detailsBtn.dataset.detailsId));
  }
});

// Event delegation for Favorites Section buttons
document.getElementById("favoritesList").addEventListener("click", (e) => {
  const removeBtn = e.target.closest("[data-fav-id]");
  if (removeBtn) {
    toggleFavorite(Number(removeBtn.dataset.favId));
  }
});

document.getElementById("toggleFavFilterBtn").addEventListener("click", () => {
  showOnlyFavorites = !showOnlyFavorites;
  filterAndSort();
});

// Live Mode toggle event
document.getElementById("liveModeBtn").addEventListener("click", toggleLiveMode);

// Navigation links events
document.getElementById("navLinks").addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (!link) return;

  const route = link.dataset.route;
  if (route) {
    setActiveNavPill(route);
  }
  document.getElementById("navLinks").classList.remove("open");
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("locateBtn").addEventListener("click", () => {
  locateNearestParking();
});

document.getElementById("vehicleCardsRow").addEventListener("click", (e) => {
  const card = e.target.closest(".vehicle-card");
  if (!card) return;
  const clickedType = card.dataset.vehicle;
  selectedVehicle = selectedVehicle === clickedType ? null : clickedType;
  filterAndSort();
});

document.getElementById("filterDrawerBtn").addEventListener("click", function () {
  const adv = document.getElementById("advancedFilters");
  const isHidden = adv.classList.toggle("hidden");
  this.setAttribute("aria-expanded", String(!isHidden));
});

document.getElementById("zonePillsBar").addEventListener("click", (e) => {
  if (e.target.classList.contains("pill-btn")) {
    document.getElementById("zoneFilter").value = e.target.dataset.zone;
    filterAndSort();
  }
});

document.getElementById("clearSearchBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  filterAndSort();
});

// Modal Details & Cost Estimator
const modal = document.getElementById("detailsModal");
const hoursRange = document.getElementById("hoursRange");

function openDetails(id) {
  const p = parkings.find(item => item.id === id);
  if (!p) return;

  openModalParkingId = id;
  const isAvailable = p.availableSpots > 0;
  selectedParkingPrice = p.price;

  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalLocation").textContent = `${p.zone} — ${p.area}`;
  document.getElementById("modalDistance").textContent = `${p.distance} km`;
  document.getElementById("modalPrice").textContent = `${p.price} MAD / h`;
  document.getElementById("modalTotal").textContent = `${p.totalSpots} places`;
  document.getElementById("modalRating").textContent = `★ ${p.rating}`;

  document.getElementById("modalVehicles").innerHTML = p.vehicles.map(vKey => {
    const meta = VEHICLE_META[vKey];
    return `<span class="v-badge highlighted"><i class="fa-solid ${meta.icon}"></i> ${meta.label}</span>`;
  }).join("");

  const badge = document.getElementById("modalBadge");
  badge.textContent = isAvailable ? `${p.availableSpots} libres` : "Plein";
  badge.className = `badge ${isAvailable ? 'available' : 'full'}`;

  hoursRange.value = 2;
  updateEstimator();

  document.getElementById("mapsLink").href = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
  modal.style.display = "flex";
}

function updateEstimator() {
  const h = parseInt(hoursRange.value, 10);
  document.getElementById("hoursVal").textContent = `${h} heure${h > 1 ? 's' : ''}`;
  document.getElementById("estimatedCost").textContent = `${h * selectedParkingPrice} MAD`;
}

hoursRange.addEventListener("input", updateEstimator);
document.querySelector(".close-btn").onclick = () => {
  modal.style.display = "none";
  openModalParkingId = null;
};
window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    openModalParkingId = null;
  }
};

document.getElementById("searchInput").addEventListener("input", filterAndSort);
document.getElementById("zoneFilter").addEventListener("change", filterAndSort);
document.getElementById("statusFilter").addEventListener("change", filterAndSort);
document.getElementById("sortFilter").addEventListener("change", filterAndSort);

// Initialisation
updateDistances();
filterAndSort();
syncLiveModeUI();