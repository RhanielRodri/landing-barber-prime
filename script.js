const CONFIG = {
  brandName: "Barber Prime",
  demoMode: true,
  whatsappNumber: "",
  storageKey: "barberprime_booking_v1"
};

const SERVICES = [
  {
    id: "corte-masculino",
    name: "Corte Masculino",
    category: "cortes",
    categoryLabel: "Cortes",
    badge: "Mais pedido",
    highlight: false,
    price: 45,
    duration: 40,
    description: "Degradê navalhado, social ou tesoura com lavagem e finalização.",
    icon: "scissors"
  },
  {
    id: "barba-completa",
    name: "Barba Completa",
    category: "barba",
    categoryLabel: "Barba",
    badge: "Toalha quente",
    highlight: false,
    price: 35,
    duration: 30,
    description: "Modelagem na navalha, toalha quente aromática, balm e óleo hidratante.",
    icon: "razor"
  },
  {
    id: "combo-prime",
    name: "Combo Prime",
    category: "combos",
    categoryLabel: "Combos",
    badge: "Mais escolhido",
    highlight: true,
    price: 75,
    duration: 70,
    description: "Corte masculino + barba completa com toalha quente + sobrancelha.",
    icon: "crown"
  },
  {
    id: "acabamento-pezinho",
    name: "Acabamento / Pezinho",
    category: "cortes",
    categoryLabel: "Cortes",
    badge: "Rápido",
    highlight: false,
    price: 20,
    duration: 15,
    description: "Limpeza de contornos na navalha e alinhamento da nuca entre cortes.",
    icon: "spark"
  },
  {
    id: "corte-infantil",
    name: "Corte Infantil",
    category: "cortes",
    categoryLabel: "Cortes",
    badge: "Até 12 anos",
    highlight: false,
    price: 35,
    duration: 30,
    description: "Atendimento paciente e cuidadoso para crianças no estilo escolhido.",
    icon: "scissors"
  },
  {
    id: "sobrancelha-navalha",
    name: "Sobrancelha",
    category: "barba",
    categoryLabel: "Barba",
    badge: "Detalhe",
    highlight: false,
    price: 15,
    duration: 15,
    description: "Limpeza natural e alinhamento na navalha ou pinça sem perder a forma.",
    icon: "spark"
  },
  {
    id: "progressiva-selagem",
    name: "Progressiva / Selagem",
    category: "tratamentos",
    categoryLabel: "Tratamentos",
    badge: "Alinhamento",
    highlight: false,
    price: 95,
    duration: 90,
    description: "Redução de volume, alinhamento dos fios e brilho natural sem aspecto pesado.",
    icon: "droplet"
  },
  {
    id: "hidratacao-ozonio",
    name: "Hidratação Capilar",
    category: "tratamentos",
    categoryLabel: "Tratamentos",
    badge: "Cuidado",
    highlight: false,
    price: 40,
    duration: 30,
    description: "Tratamento nutritivo para fios ressecados e revitalização do couro cabeludo.",
    icon: "droplet"
  }
];

const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:30", "14:30", "16:00", "17:30", "18:30", "19:15"];

const state = {
  serviceFilter: "todos",
  galleryFilter: "todos",
  selectedServiceIds: ["combo-prime"],
  barber: "Sem preferência (horário mais rápido)",
  plan: "",
  dateKey: "",
  dateLabel: "",
  time: "14:30",
  lightboxIndex: -1
};

const availableDates = buildUpcomingDates(6);
state.dateKey = availableDates[0].key;
state.dateLabel = availableDates[0].fullLabel;

function buildUpcomingDates(count) {
  const days = [];
  const cursor = new Date();
  const weekdayFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "short" });
  const dayMonthFmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });
  const fullFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const isoKey = cursor.toISOString().slice(0, 10);
      const isToday = days.length === 0 && cursor.toDateString() === new Date().toDateString();
      days.push({
        key: isoKey,
        topLabel: isToday ? "Hoje" : weekdayFmt.format(cursor).replace(".", ""),
        bottomLabel: dayMonthFmt.format(cursor),
        fullLabel: `${isToday ? "Hoje" : fullFmt.format(cursor).replace(".", "")} (${dayMonthFmt.format(cursor)})`
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function createIconSvg(type) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  const add = (tag, attrs) => {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    svg.appendChild(el);
  };

  if (type === "scissors") {
    add("circle", { cx: 6, cy: 6, r: 3 });
    add("circle", { cx: 6, cy: 18, r: 3 });
    add("line", { x1: 20, y1: 4, x2: 8.12, y2: 15.88 });
    add("line", { x1: 14.47, y1: 14.48, x2: 20, y2: 20 });
    add("line", { x1: 8.12, y1: 8.12, x2: 12, y2: 12 });
  } else if (type === "crown") {
    add("path", { d: "M3 18h18l-2-10-4.5 4L12 6l-2.5 6L5 8l-2 10z" });
  } else if (type === "razor") {
    add("path", { d: "M4 20L18 6" });
    add("path", { d: "M14 4l6 6-3 3-6-6 3-3z" });
    add("path", { d: "M3 17l4 4" });
  } else if (type === "droplet") {
    add("path", { d: "M12 2.7l5.7 6.5a8 8 0 1 1-11.4 0L12 2.7z" });
  } else {
    add("path", { d: "M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" });
  }

  return svg;
}

function formatPrice(value) {
  return `R$ ${Number(value || 0).toFixed(0)}`;
}

function formatDuration(minutes) {
  if (minutes <= 0) return "0 min";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}min`;
}

function loadStoredState() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.selectedServiceIds)) {
      const validIds = saved.selectedServiceIds.filter((id) => SERVICES.some((s) => s.id === id));
      state.selectedServiceIds = validIds;
    }
    if (typeof saved.barber === "string" && saved.barber) {
      state.barber = saved.barber;
    }
    if (typeof saved.plan === "string") {
      state.plan = saved.plan;
    }
    if (typeof saved.time === "string" && TIME_SLOTS.includes(saved.time)) {
      state.time = saved.time;
    }
    if (typeof saved.dateKey === "string") {
      const match = availableDates.find((d) => d.key === saved.dateKey);
      if (match) {
        state.dateKey = match.key;
        state.dateLabel = match.fullLabel;
      }
    }
  } catch {}
}

function persistState() {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      JSON.stringify({
        selectedServiceIds: state.selectedServiceIds,
        barber: state.barber,
        plan: state.plan,
        dateKey: state.dateKey,
        time: state.time
      })
    );
  } catch {}
}

function getSelectedServices() {
  return SERVICES.filter((svc) => state.selectedServiceIds.includes(svc.id));
}

function toggleService(serviceId) {
  if (state.selectedServiceIds.includes(serviceId)) {
    state.selectedServiceIds = state.selectedServiceIds.filter((id) => id !== serviceId);
  } else {
    state.selectedServiceIds = [...state.selectedServiceIds, serviceId];
  }
  persistState();
  renderAllBookingViews();
}

function renderServicesGrid() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;
  grid.replaceChildren();

  const visible =
    state.serviceFilter === "todos"
      ? SERVICES
      : SERVICES.filter((svc) => svc.category === state.serviceFilter);

  visible.forEach((svc) => {
    const isSelected = state.selectedServiceIds.includes(svc.id);
    const card = document.createElement("article");
    card.className = `service-card${isSelected ? " is-selected" : ""}`;

    const topWrap = document.createElement("div");

    const topRow = document.createElement("div");
    topRow.className = "service-card-top";

    const iconBox = document.createElement("div");
    iconBox.className = "service-icon";
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(createIconSvg(svc.icon));

    const badge = document.createElement("span");
    badge.className = `service-badge${svc.highlight ? " service-badge--highlight" : ""}`;
    badge.textContent = svc.badge;

    topRow.append(iconBox, badge);

    const title = document.createElement("h3");
    title.textContent = svc.name;

    const desc = document.createElement("p");
    desc.className = "service-description";
    desc.textContent = svc.description;

    topWrap.append(topRow, title, desc);

    const footer = document.createElement("div");
    footer.className = "service-footer";

    const metaRow = document.createElement("div");
    metaRow.className = "service-meta-row";

    const price = document.createElement("span");
    price.className = "service-price";
    price.textContent = formatPrice(svc.price);

    const time = document.createElement("span");
    time.className = "service-time";
    time.textContent = formatDuration(svc.duration);

    metaRow.append(price, time);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn btn-small${isSelected ? " is-selected" : ""}`;
    btn.setAttribute("aria-pressed", String(isSelected));
    btn.textContent = isSelected ? "✓ Selecionado" : "+ Selecionar";
    btn.addEventListener("click", () => toggleService(svc.id));

    footer.append(metaRow, btn);
    card.append(topWrap, footer);
    grid.appendChild(card);
  });
}

function renderBookingServiceChips() {
  const container = document.getElementById("bookingServiceChips");
  if (!container) return;
  container.replaceChildren();

  SERVICES.forEach((svc) => {
    const isSelected = state.selectedServiceIds.includes(svc.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `service-toggle-chip${isSelected ? " is-selected" : ""}`;
    btn.setAttribute("aria-pressed", String(isSelected));

    const left = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = svc.name;
    const small = document.createElement("small");
    small.textContent = `${svc.categoryLabel} · ${formatDuration(svc.duration)}`;
    left.append(strong, small);

    const right = document.createElement("span");
    right.className = "service-toggle-price";
    right.textContent = isSelected ? `✓ ${formatPrice(svc.price)}` : formatPrice(svc.price);

    btn.append(left, right);
    btn.addEventListener("click", () => toggleService(svc.id));
    container.appendChild(btn);
  });
}

function renderDateAndTimeChips() {
  const dateWrap = document.getElementById("dateChips");
  const timeWrap = document.getElementById("timeChips");

  if (dateWrap) {
    dateWrap.replaceChildren();
    availableDates.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const active = state.dateKey === d.key;
      btn.className = `slot-chip${active ? " is-selected" : ""}`;
      btn.setAttribute("aria-pressed", String(active));

      const small = document.createElement("small");
      small.textContent = d.topLabel;
      const strong = document.createElement("strong");
      strong.textContent = d.bottomLabel;

      btn.append(small, strong);
      btn.addEventListener("click", () => {
        state.dateKey = d.key;
        state.dateLabel = d.fullLabel;
        persistState();
        renderDateAndTimeChips();
        renderSummary();
      });
      dateWrap.appendChild(btn);
    });
  }

  if (timeWrap) {
    timeWrap.replaceChildren();
    TIME_SLOTS.forEach((slot) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const active = state.time === slot;
      btn.className = `slot-chip${active ? " is-selected" : ""}`;
      btn.setAttribute("aria-pressed", String(active));
      const strong = document.createElement("strong");
      strong.textContent = slot;
      btn.appendChild(strong);
      btn.addEventListener("click", () => {
        state.time = slot;
        persistState();
        renderDateAndTimeChips();
        renderSummary();
      });
      timeWrap.appendChild(btn);
    });
  }
}

function renderSummary() {
  const selected = getSelectedServices();
  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selected.reduce((sum, s) => sum + s.duration, 0);

  const summaryItems = document.getElementById("summaryItems");
  if (summaryItems) {
    summaryItems.replaceChildren();
    if (selected.length === 0) {
      const empty = document.createElement("p");
      empty.className = "summary-empty";
      empty.textContent = state.plan
        ? "Apenas consulta sobre o Clube Mensal selecionado."
        : "Nenhum serviço selecionado ainda.";
      summaryItems.appendChild(empty);
    } else {
      selected.forEach((svc) => {
        const row = document.createElement("div");
        row.className = "summary-item-row";
        const label = document.createElement("span");
        label.textContent = `${svc.name} (${formatDuration(svc.duration)})`;
        const price = document.createElement("strong");
        price.textContent = formatPrice(svc.price);
        row.append(label, price);
        summaryItems.appendChild(row);
      });
    }
  }

  const barberEl = document.getElementById("summaryBarber");
  if (barberEl) barberEl.textContent = state.barber;

  const slotEl = document.getElementById("summarySlot");
  if (slotEl) slotEl.textContent = state.dateLabel && state.time ? `${state.dateLabel} às ${state.time}` : "Selecione dia e horário";

  const planRow = document.getElementById("summaryPlanRow");
  const planEl = document.getElementById("summaryPlan");
  if (planRow && planEl) {
    planRow.hidden = !state.plan;
    planEl.textContent = state.plan || "—";
  }

  const durEl = document.getElementById("summaryDuration");
  if (durEl) durEl.textContent = formatDuration(totalDuration);

  const priceEl = document.getElementById("summaryPrice");
  if (priceEl) priceEl.textContent = formatPrice(totalPrice);

  const tray = document.getElementById("selectionTray");
  const trayTitle = document.getElementById("trayTitle");
  const trayMeta = document.getElementById("trayMeta");
  if (tray && trayTitle && trayMeta) {
    tray.hidden = selected.length === 0;
    trayTitle.textContent = `${selected.length} ${selected.length === 1 ? "serviço selecionado" : "serviços selecionados"}`;
    trayMeta.textContent = `Total estimado: ${formatPrice(totalPrice)} · ${formatDuration(totalDuration)}`;
  }

  const navCount = document.getElementById("navSelectionCount");
  if (navCount) {
    navCount.hidden = selected.length === 0;
    navCount.textContent = String(selected.length);
  }

  const floatLabel = document.getElementById("floatingCtaLabel");
  if (floatLabel) {
    floatLabel.textContent = selected.length > 0 ? `Agendar (${selected.length})` : "Agendar horário";
  }
}

function renderAllBookingViews() {
  renderServicesGrid();
  renderBookingServiceChips();
  renderSummary();
}

function buildBookingMessage({ protocol, clientName, clientPhone, clientNotes }) {
  const selected = getSelectedServices();
  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selected.reduce((sum, s) => sum + s.duration, 0);

  const lines = [
    `Olá, equipe ${CONFIG.brandName}! Gostaria de confirmar meu pré-agendamento (${protocol}):`,
    "",
    `Cliente: ${clientName}`,
    `WhatsApp: ${clientPhone}`,
    `Profissional: ${state.barber}`,
    `Data e horário: ${state.dateLabel} às ${state.time}`,
    ""
  ];

  if (selected.length > 0) {
    lines.push("Serviços escolhidos:");
    selected.forEach((svc) => {
      lines.push(`• ${svc.name} — ${formatPrice(svc.price)} (${formatDuration(svc.duration)})`);
    });
    lines.push(`Total estimado: ${formatPrice(totalPrice)} · Duração: ${formatDuration(totalDuration)}`);
  }

  if (state.plan) {
    lines.push(`Interesse no plano: ${state.plan}`);
  }

  if (clientNotes) {
    lines.push("", `Observação: ${clientNotes}`);
  }

  return lines.join("\n");
}

function setupNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  function closeMenu() {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
      closeMenu();
    }
  });
}

function setupFiltersAndShortcuts() {
  document.querySelectorAll("[data-service-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.serviceFilter = btn.dataset.serviceFilter;
      document.querySelectorAll("[data-service-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderServicesGrid();
    });
  });

  const trayClear = document.getElementById("trayClearBtn");
  if (trayClear) {
    trayClear.addEventListener("click", () => {
      state.selectedServiceIds = [];
      persistState();
      renderAllBookingViews();
    });
  }

  const barberSelect = document.getElementById("barberSelect");
  const planSelect = document.getElementById("planSelect");

  if (barberSelect) {
    barberSelect.value = state.barber;
    barberSelect.addEventListener("change", () => {
      state.barber = barberSelect.value;
      persistState();
      renderSummary();
    });
  }

  if (planSelect) {
    planSelect.value = state.plan;
    planSelect.addEventListener("change", () => {
      state.plan = planSelect.value;
      persistState();
      renderSummary();
    });
  }

  document.querySelectorAll(".barber-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.barber = btn.dataset.barber;
      if (barberSelect) barberSelect.value = state.barber;
      persistState();
      renderSummary();
      document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".plan-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.plan = btn.dataset.plan;
      if (planSelect) planSelect.value = state.plan;
      persistState();
      renderSummary();
      document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function setupBookingForm() {
  const form = document.getElementById("bookingForm");
  const confirmationBox = document.getElementById("confirmationBox");
  const confirmationTitle = document.getElementById("confirmationTitle");
  const previewEl = document.getElementById("whatsappPreviewText");
  const copyBtn = document.getElementById("copyBookingBtn");
  const liveBtn = document.getElementById("liveWhatsAppBtn");
  const resetBtn = document.getElementById("resetBookingBtn");

  if (!form) return;

  let lastMessage = "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const clientName = document.getElementById("clientName").value.trim();
    const clientPhone = document.getElementById("clientPhone").value.trim();
    const clientNotes = document.getElementById("clientNotes").value.trim();
    const phoneDigits = clientPhone.replace(/\D/g, "");

    const hasSelection = state.selectedServiceIds.length > 0 || Boolean(state.plan);
    const hasSlot = Boolean(state.dateKey && state.time);
    const hasName = clientName.length >= 2;
    const hasPhone = phoneDigits.length >= 10;

    document.getElementById("servicesError").hidden = hasSelection;
    document.getElementById("slotError").hidden = hasSlot;
    document.getElementById("nameError").hidden = hasName;
    document.getElementById("phoneError").hidden = hasPhone;

    if (!hasSelection || !hasSlot || !hasName || !hasPhone) {
      return;
    }

    const protocol = `#BP-${Math.floor(1000 + Math.random() * 9000)}`;
    lastMessage = buildBookingMessage({ protocol, clientName, clientPhone, clientNotes });

    confirmationTitle.textContent = `Pré-agendamento ${protocol} pronto!`;
    previewEl.textContent = lastMessage;
    confirmationBox.hidden = false;

    const cleanWhats = CONFIG.whatsappNumber.replace(/\D/g, "");
    if (!CONFIG.demoMode && cleanWhats.length >= 12) {
      liveBtn.href = `https://wa.me/${cleanWhats}?text=${encodeURIComponent(lastMessage)}`;
      liveBtn.hidden = false;
    } else {
      liveBtn.hidden = true;
    }

    confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastMessage) return;
      try {
        await navigator.clipboard.writeText(lastMessage);
        copyBtn.textContent = "Resumo copiado ✓";
        window.setTimeout(() => {
          copyBtn.textContent = "Copiar resumo";
        }, 2400);
      } catch {}
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      confirmationBox.hidden = true;
      form.reset();
      document.getElementById("barberSelect").value = state.barber;
      document.getElementById("planSelect").value = state.plan;
    });
  }
}

function setupGalleryAndLightbox() {
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightboxImg");
  const capEl = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  function getVisibleItems() {
    return items.filter((item) => !item.hidden);
  }

  function showLightboxAt(index) {
    const visible = getVisibleItems();
    if (visible.length === 0) return;
    const wrapped = (index + visible.length) % visible.length;
    state.lightboxIndex = wrapped;
    const target = visible[wrapped];
    const sourceImg = target.querySelector("img");
    imgEl.src = sourceImg.src;
    imgEl.alt = sourceImg.alt;
    capEl.textContent = target.dataset.caption || sourceImg.alt;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    state.lightboxIndex = -1;
  }

  document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.galleryFilter = btn.dataset.galleryFilter;
      document.querySelectorAll("[data-gallery-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      items.forEach((item) => {
        item.hidden =
          state.galleryFilter !== "todos" &&
          item.dataset.galleryCategory !== state.galleryFilter;
      });
    });
  });

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      if (idx !== -1) showLightboxAt(idx);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => showLightboxAt(state.lightboxIndex - 1));
  nextBtn.addEventListener("click", () => showLightboxAt(state.lightboxIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showLightboxAt(state.lightboxIndex - 1);
    if (event.key === "ArrowRight") showLightboxAt(state.lightboxIndex + 1);
  });
}

function setupSectionTabs() {
  function activateTab(tabBtn) {
    const group = tabBtn.dataset.tabGroup;
    const targetId = tabBtn.dataset.tabTarget;
    document.querySelectorAll(`[data-tab-group="${group}"]`).forEach((btn) => {
      const selected = btn === tabBtn;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      const panel = document.getElementById(btn.dataset.tabTarget);
      if (panel) panel.hidden = !selected;
    });
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) targetPanel.hidden = false;
  }

  document.querySelectorAll("[data-tab-group]").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn));
  });

  document.querySelectorAll("[data-open-tab]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.dataset.openTab;
      const tabBtn = document.querySelector(`[data-tab-target="${targetId}"]`);
      if (tabBtn) {
        event.preventDefault();
        activateTab(tabBtn);
        tabBtn.closest("section")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadStoredState();
  setupNavigation();
  setupSectionTabs();
  renderDateAndTimeChips();
  renderAllBookingViews();
  setupFiltersAndShortcuts();
  setupBookingForm();
  setupGalleryAndLightbox();
});
