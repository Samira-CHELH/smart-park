/* SmartPark | Espace client — browser-only client profile and QR code */
(() => {
  "use strict";

  const PROFILE_KEY = "smartpark_client_profile_v1";
  const MOVEMENT_KEY = "smartpark_client_movement_v1";
  const DEFAULT_PROFILE = {
    id: createId(),
    fullName: "",
    phone: "",
    vehicleType: "",
    vehiclePlate: "",
    updatedAt: ""
  };

  const el = {
    form: document.getElementById("profileForm"),
    fullName: document.getElementById("fullName"),
    phone: document.getElementById("phone"),
    vehicleType: document.getElementById("vehicleType"),
    vehiclePlate: document.getElementById("vehiclePlate"),
    save: document.getElementById("saveProfile"),
    edit: document.getElementById("editProfile"),
    success: document.getElementById("profileSuccess"),
    notice: document.getElementById("notice"),
    qr: document.getElementById("qrcode"),
    summary: document.getElementById("profileSummary"),
    download: document.getElementById("downloadQr"),
    status: document.getElementById("statusBadge"),
    entry: document.getElementById("entryButton"),
    exit: document.getElementById("exitButton"),
    lastMovement: document.getElementById("lastMovement")
  };

  [el.fullName, el.phone, el.vehicleType, el.vehiclePlate].forEach(field => {
    if (!field) return;
    field.setAttribute("autocomplete", "off");
  });

  (() => {
    const burger = document.getElementById("burgerBtn");
    const navLinks = document.getElementById("navLinks");
    if (!burger || !navLinks) return;

    const navigationItems = [
      { label: "Accueil", href: "index.html" },
      { label: "Trouver un parking", href: "parking.html" },
      { label: "Connexion", href: "qrcode.html" }
    ];

    navigationItems.forEach(item => {
      const exists = Array.from(navLinks.querySelectorAll("a")).some(link =>
        link.textContent.trim().toLocaleLowerCase("fr-FR") === item.label.toLocaleLowerCase("fr-FR")
      );

      if (!exists) {
        const link = document.createElement("a");
        link.textContent = item.label;
        link.href = item.href;
        navLinks.appendChild(link);
      }
    });

    const setMenuState = open => {
      navLinks.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    };

    burger.addEventListener("click", event => {
      event.stopPropagation(); 
      const isOpen = navLinks.classList.contains("open");
      setMenuState(!isOpen);
    });

    navLinks.addEventListener("click", event => {
      if (event.target.closest("a")) setMenuState(false);
    });

    document.addEventListener("click", event => {
      if (!event.target.closest(".navbar-wrapper")) setMenuState(false);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") setMenuState(false);
    });
  })();

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      showNotice("Impossible de sauvegarder les données dans ce navigateur. Vérifiez les paramètres de stockage.", "error");
      return false;
    }
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return "SP-" + window.crypto.randomUUID();
    }
    return "SP-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 9).toUpperCase();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  function showNotice(message, type = "") {
    el.notice.textContent = message;
    el.notice.className = "notice" + (type ? " " + type : "");
    el.notice.hidden = false;
  }

  function hideNotice() {
    el.notice.hidden = true;
    el.notice.textContent = "";
    el.notice.className = "notice";
  }

  function formatDate(dateString) {
    return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short" }).format(new Date(dateString));
  }

  let profile = readStorage(PROFILE_KEY, null);
  let movement = readStorage(MOVEMENT_KEY, null);
  let isEditing = true;

  if (!profile || typeof profile !== "object") {
    profile = { ...DEFAULT_PROFILE };
  } else {
    // Keep compatibility with older locally saved client profiles.
    profile = {
      ...DEFAULT_PROFILE,
      ...profile,
      vehiclePlate: typeof profile.vehiclePlate === "string" ? profile.vehiclePlate : ""
    };
  }

  // Remove example/placeholder values left by older versions of this page.
  if (profile.fullName === "Ex:Amine EL Mansouri" || profile.fullName === DEFAULT_PROFILE.fullName) {
    profile.fullName = "";
  }
  if (profile.phone === "+21260000000") {
    profile.phone = "";
  }
  if (profile.vehicleType === "Voiture" && !String(profile.vehiclePlate || "").trim()) {
    profile.vehicleType = "";
  }

  el.fullName.setAttribute("placeholder", "Ex. Amine El Mansouri");
  el.phone.setAttribute("placeholder", "Ex. +212 600 000 000");
  el.vehiclePlate.setAttribute("placeholder", "Ex. 1234-A-12");
  el.form.setAttribute("autocomplete", "off");

  if (movement && movement.clientId !== profile.id) movement = null;
  isEditing = !isProfileComplete();

  function isProfileComplete() {
    return Boolean(
      profile &&
      String(profile.fullName || "").trim() &&
      String(profile.phone || "").trim() &&
      String(profile.vehicleType || "").trim() &&
      String(profile.vehiclePlate || "").trim()
    );
  }

  function currentStatus() {
    return movement?.status || "unknown";
  }

  function applyEditState() {
    const disabled = !isEditing;
    [el.fullName, el.phone, el.vehicleType, el.vehiclePlate].forEach(field => { field.disabled = disabled; });
    el.save.disabled = disabled;
    el.success.hidden = !isProfileComplete();

    if (el.edit) {
      el.edit.setAttribute("aria-pressed", String(isEditing));
      el.edit.setAttribute("aria-label", isEditing ? "Annuler la modification" : "Modifier mes informations");
      el.edit.title = isEditing ? "Annuler la modification" : "Modifier mes informations";
      el.edit.innerHTML = isEditing
        ? '<span aria-hidden="true" class="cancel-mark">×</span>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L19.7 7.8a2.7 2.7 0 0 0-3.8-3.8L4 16.5Z"/><path d="m14.5 5.5 4 4"/></svg>';
    }
    el.success.classList.toggle("is-editing", isEditing);
  }

  function renderSummary() {
    if (!profile) return;
    el.summary.innerHTML = `
      <h3>${escapeHtml(profile.fullName || "Informations du client")}</h3>
      <p><strong>Téléphone :</strong> ${escapeHtml(profile.phone || "—")}</p>
      <p><strong>Véhicule :</strong> ${escapeHtml(profile.vehicleType || "—")}</p>
      <p><strong>Matricule :</strong> ${escapeHtml(profile.vehiclePlate || "À renseigner")}</p>
      <p><strong>Identifiant :</strong> ${escapeHtml(profile.id)}</p>`;
  }

  function renderQrCode() {
    if (!isProfileComplete()) {
      el.qr.innerHTML = `
        <div class="qr-placeholder"><span aria-hidden="true">▦</span><small>Enregistrez vos informations pour générer votre QR Code</small></div>`;
      el.download.disabled = true;
      return;
    }

    if (typeof window.QRCode === "undefined") {
      el.qr.innerHTML = `
        <div class="qr-placeholder"><span aria-hidden="true">▦</span><small>Connexion requise pour charger le générateur QR Code</small></div>`;
      el.download.disabled = true;
      return;
    }

    el.qr.innerHTML = "";
    // Encode the complete saved profile so the admin page can display it without modifying any data.
    const qrPayload = JSON.stringify({
      application: "SmartPark",
      version: 1,
      clientId: profile.id,
      fullName: profile.fullName,
      phone: profile.phone,
      vehicleType: profile.vehicleType,
      vehiclePlate: profile.vehiclePlate,
      updatedAt: profile.updatedAt
    });

    try {
      new window.QRCode(el.qr, {
        text: qrPayload,
        width: 160,
        height: 160,
        colorDark: "#0B1A30",
        colorLight: "#FFFFFF",
        correctLevel: window.QRCode.CorrectLevel.H
      });
      el.download.disabled = false;
    } catch (error) {
      el.qr.innerHTML = '<div class="qr-placeholder"><span aria-hidden="true">▦</span><small>Le QR Code n’a pas pu être généré.</small></div>';
      el.download.disabled = true;
    }
  }

  function renderMovement() {
    const status = currentStatus();
    el.status.className = "status-badge";

    if (status === "inside" && movement) {
      el.status.classList.add("status-inside");
      el.status.textContent = "Véhicule à l'intérieur";
      el.lastMovement.textContent = "Entrée enregistrée le " + formatDate(movement.date);
    } else if (status === "outside" && movement) {
      el.status.classList.add("status-outside");
      el.status.textContent = "Véhicule sorti";
      el.lastMovement.textContent = "Sortie enregistrée le " + formatDate(movement.date);
    } else {
      el.status.classList.add("status-unknown");
      el.status.textContent = "Non enregistré";
      el.lastMovement.textContent = "Aucun mouvement enregistré";
    }

    const canTrack = isProfileComplete();
    el.entry.disabled = !canTrack || status === "inside";
    el.exit.disabled = !canTrack || status !== "inside";
  }

  function renderProfile() {
    el.fullName.value = isEditing ? "" : (profile.fullName || "");
    el.phone.value = isEditing ? "" : (profile.phone || "");
    el.vehicleType.value = isEditing ? "" : (profile.vehicleType || "");
    el.vehiclePlate.value = isEditing ? "" : (profile.vehiclePlate || "");
    renderSummary();
    applyEditState();
    renderQrCode();
    renderMovement();
  }

  el.edit.addEventListener("click", () => {
    if (isEditing) {
      if (isProfileComplete()) {
        isEditing = false;
        renderProfile();
        hideNotice();
      }
      return;
    }

    isEditing = true;
    applyEditState();
    el.fullName.focus();
  });

  el.form.addEventListener("submit", event => {
    event.preventDefault();
    if (!isEditing) return;

    const fullName = el.fullName.value.trim().replace(/\s+/g, " ");
    const phone = el.phone.value.trim();
    const vehicleType = el.vehicleType.value;
    const vehiclePlate = el.vehiclePlate.value.trim().toLocaleUpperCase("fr-MA").replace(/\s+/g, " ");

    if (!fullName || !phone || !vehicleType || !vehiclePlate) {
      showNotice("Veuillez remplir tous les champs, y compris le matricule du véhicule.", "error");
      return;
    }
    if (!/^[+()\d\s.-]{7,24}$/.test(phone)) {
      showNotice("Veuillez saisir un numéro de téléphone valide.", "error");
      el.phone.focus();
      return;
    }

    profile = {
      id: profile?.id || createId(),
      fullName,
      phone,
      vehicleType,
      vehiclePlate,
      updatedAt: new Date().toISOString()
    };

    if (!writeStorage(PROFILE_KEY, profile)) return;
    isEditing = false;
    renderProfile();
    showNotice("Vos informations ont été enregistrées avec succès.", "success");
  });

  function registerMovement(nextStatus) {
    if (!isProfileComplete()) {
      showNotice("Veuillez d'abord compléter et enregistrer vos informations.", "error");
      return;
    }
    if (nextStatus === currentStatus()) {
      showNotice(nextStatus === "inside"
        ? "Votre véhicule est déjà indiqué comme présent dans le parking."
        : "Votre véhicule est déjà indiqué comme sorti.", "error");
      return;
    }

    movement = {
      status: nextStatus,
      action: nextStatus === "inside" ? "Entrée" : "Sortie",
      date: new Date().toISOString(),
      clientId: profile.id
    };
    if (!writeStorage(MOVEMENT_KEY, movement)) return;

    renderMovement();
    showNotice(nextStatus === "inside"
      ? "Votre entrée a été enregistrée avec succès."
      : "Votre sortie a été enregistrée avec succès.", "success");
  }

  el.entry.addEventListener("click", () => registerMovement("inside"));
  el.exit.addEventListener("click", () => registerMovement("outside"));

  el.download.addEventListener("click", () => {
    if (!isProfileComplete()) return;

    const canvas = el.qr.querySelector("canvas");
    const image = el.qr.querySelector("img");
    let dataUrl = "";
    if (canvas) {
      try { dataUrl = canvas.toDataURL("image/png"); } catch (error) { dataUrl = ""; }
    } else if (image?.src) {
      dataUrl = image.src;      function renderSummary() {
        if (!profile) return;
        el.summary.innerHTML = `
          <h3>Informations du client</h3>
          <p><strong>Téléphone :</strong> ••••••••</p>
          <p><strong>Véhicule :</strong> ${escapeHtml(profile.vehicleType || "—")}</p>
          <p><strong>Matricule :</strong> ${escapeHtml(profile.vehiclePlate || "À renseigner")}</p>
          <p><strong>Identifiant :</strong> ${escapeHtml(profile.id)}</p>`;
      }
    
      function renderProfile() {
        el.fullName.value = "";
        el.phone.value = "";
        el.vehicleType.value = "";
        el.vehiclePlate.value = "";
        el.vehiclePlate.placeholder = "Ex. 1234-A-12";
        renderSummary();
        applyEditState();
        renderQrCode();
        renderMovement();
      }      el.edit.addEventListener("click", () => {
        if (isEditing) {
          if (isProfileComplete()) {
            isEditing = false;
            renderProfile();
            hideNotice();
          }
          return;
        }
    
        isEditing = true;
        el.fullName.value = "";
        el.phone.value = "";
        el.vehicleType.value = "";
        el.vehiclePlate.value = "";
        applyEditState();
        el.fullName.focus();
      });
    }

    if (!dataUrl) {
      showNotice("Le QR Code n'est pas encore prêt. Réessayez dans un instant.", "error");
      return;
    }

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "SmartPark-QR-" + profile.id.replace(/[^a-zA-Z0-9_-]/g, "-") + ".png";
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Effacer automatiquement les données personnelles après le téléchargement du QR Code.
    window.localStorage.removeItem(PROFILE_KEY);
    window.localStorage.removeItem(MOVEMENT_KEY);

    profile = {
      id: createId(),
      fullName: "",
      phone: "",
      vehicleType: "",
      vehiclePlate: "",
      updatedAt: ""
    };
    movement = null;
    isEditing = true;
    renderProfile();
    el.fullName.focus();
    showNotice("Le QR Code a été téléchargé et vos informations ont été effacées automatiquement.", "success");
  });

  renderProfile();
  if (!isProfileComplete()) {
    showNotice("Ajoutez le matricule de votre véhicule puis enregistrez vos informations pour générer votre QR Code.");
  }
})();
