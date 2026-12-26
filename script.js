// 8 sample property listings
const properties = [
  {
    id: "prop-1",
    title: "Craftsman Bungalow",
    type: "House",
    city: "Austin",
    price: 385000,
    bedrooms: 3,
    description:
      "Bright, freshly updated bungalow featuring warm hardwood floors, a covered front porch, and a shaded backyard ideal for weekend gatherings.",
    amenities: [
      "Covered Porch",
      "Fenced Backyard",
      "Hardwood Floors",
      "Central AC",
      "Smart Thermostat",
    ],
    sky: ["#dbeafe", "#fef3c7"],
    accent: "#0f766e",
    wall: "#f8fafc",
    roof: "#334155",
  },
  {
    id: "prop-2",
    title: "Urban Loft Condo",
    type: "Condo",
    city: "Seattle",
    price: 620000,
    bedrooms: 2,
    description:
      "Sunlit corner loft with floor-to-ceiling windows, exposed concrete accents, and direct access to transit, coffee shops, and waterfront trails.",
    amenities: [
      "City Skyline View",
      "Gym Access",
      "In-Unit Laundry",
      "Keyless Entry",
      "Underground Parking",
    ],
    sky: ["#e2e8f0", "#cbd5e1"],
    accent: "#1d4ed8",
    wall: "#f1f5f9",
    roof: "#1e293b",
  },
  {
    id: "prop-3",
    title: "Mountain View Townhouse",
    type: "Townhouse",
    city: "Denver",
    price: 540000,
    bedrooms: 3,
    description:
      "Three-level contemporary townhouse with a private rooftop deck overlooking the foothills, an open-concept kitchen, and an attached garage.",
    amenities: [
      "Rooftop Deck",
      "Attached Garage",
      "Quartz Countertops",
      "Fireplace",
      "Energy-Efficient Windows",
    ],
    sky: ["#e0f2fe", "#fef9c3"],
    accent: "#b45309",
    wall: "#ffffff",
    roof: "#475569",
  },
  {
    id: "prop-4",
    title: "Coastal Glass Villa",
    type: "Villa",
    city: "Miami",
    price: 1250000,
    bedrooms: 4,
    description:
      "Architectural coastal retreat designed for indoor-outdoor living, complete with sliding glass walls, a heated lap pool, and lush palm landscaping.",
    amenities: [
      "Private Pool",
      "Outdoor Kitchen",
      "Impact Glass Doors",
      "Home Office",
      "Two-Car Garage",
    ],
    sky: ["#bae6fd", "#cffafe"],
    accent: "#0284c7",
    wall: "#f8fafc",
    roof: "#0f172a",
  },
  {
    id: "prop-5",
    title: "Brick Corner Residence",
    type: "Apartment",
    city: "Chicago",
    price: 340000,
    bedrooms: 2,
    description:
      "Classic brick corner unit blending timeless trim work with a renovated chef's kitchen, spacious bedrooms, and easy access to neighborhood parks.",
    amenities: [
      "Stainless Appliances",
      "Radiant Heating",
      "Bike Storage",
      "Private Balcony",
      "Near Public Transit",
    ],
    sky: ["#fde68a", "#e2e8f0"],
    accent: "#9f1239",
    wall: "#e2e8f0",
    roof: "#334155",
  },
  {
    id: "prop-6",
    title: "Victorian Terrace Home",
    type: "House",
    city: "San Francisco",
    price: 1480000,
    bedrooms: 3,
    description:
      "Restored Victorian residence with bay windows, high ceilings, a landscaped garden patio, and a flexible lower-level suite for guests or remote work.",
    amenities: [
      "Bay Windows",
      "Garden Patio",
      "Guest Suite",
      "Chef's Kitchen",
      "EV Charger Ready",
    ],
    sky: ["#ffedd5", "#dbeafe"],
    accent: "#0d9488",
    wall: "#fefce8",
    roof: "#1e293b",
  },
  {
    id: "prop-7",
    title: "Desert Courtyard House",
    type: "House",
    city: "Phoenix",
    price: 465000,
    bedrooms: 4,
    description:
      "Single-story desert modern home centered around a shaded courtyard with drought-tolerant landscaping, solar readiness, and generous living areas.",
    amenities: [
      "Courtyard Patio",
      "Solar Ready",
      "Walk-In Pantry",
      "Tile Flooring",
      "Two-Car Garage",
    ],
    sky: ["#fed7aa", "#fef3c7"],
    accent: "#c2410c",
    wall: "#fff7ed",
    roof: "#78350f",
  },
  {
    id: "prop-8",
    title: "Cedar Modern Residence",
    type: "Villa",
    city: "Portland",
    price: 795000,
    bedrooms: 3,
    description:
      "Warm cedar-clad home tucked among evergreens, offering vaulted ceilings, oversized picture windows, and a quiet cedar deck for year-round enjoyment.",
    amenities: [
      "Cedar Deck",
      "Vaulted Ceilings",
      "Heat Pump HVAC",
      "Mudroom",
      "Rainwater Garden",
    ],
    sky: ["#d1fae5", "#e0f2fe"],
    accent: "#047857",
    wall: "#f8fafc",
    roof: "#1f2937",
  },
];

const FAVORITES_STORAGE_KEY = "havenestates_favorites";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function saveFavorites(favoritesSet) {
  try {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(Array.from(favoritesSet))
    );
  } catch {
    // Ignore storage errors (e.g., private mode quota limits)
  }
}

function createHeartIcon(size = 18) {
  return `
    <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  `;
}

function createPropertyIllustration(property, uniqueKey) {
  const gradId = `sky-${uniqueKey}`;
  const isTall = property.type === "Condo" || property.type === "Apartment";
  const isModern = property.type === "Villa";

  if (isTall) {
    return `
      <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${property.title} illustration">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${property.sky[0]}" />
            <stop offset="100%" stop-color="${property.sky[1]}" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#${gradId})" />
        <circle cx="265" cy="42" r="22" fill="#ffffff" fill-opacity="0.65" />
        <rect x="0" y="164" width="320" height="36" fill="#cbd5e1" />
        <rect x="64" y="54" width="112" height="114" rx="4" fill="${property.roof}" />
        <rect x="150" y="76" width="96" height="92" rx="4" fill="${property.wall}" />
        <rect x="78" y="68" width="16" height="16" rx="2" fill="#bae6fd" />
        <rect x="104" y="68" width="16" height="16" rx="2" fill="#bae6fd" />
        <rect x="130" y="68" width="16" height="16" rx="2" fill="#fef3c7" />
        <rect x="78" y="94" width="16" height="16" rx="2" fill="#fef3c7" />
        <rect x="104" y="94" width="16" height="16" rx="2" fill="#bae6fd" />
        <rect x="130" y="94" width="16" height="16" rx="2" fill="#bae6fd" />
        <rect x="78" y="120" width="16" height="16" rx="2" fill="#bae6fd" />
        <rect x="104" y="120" width="16" height="16" rx="2" fill="#bae6fd" />
        <rect x="166" y="92" width="24" height="14" rx="2" fill="${property.accent}" fill-opacity="0.75" />
        <rect x="202" y="92" width="24" height="14" rx="2" fill="${property.accent}" fill-opacity="0.75" />
        <rect x="166" y="118" width="24" height="14" rx="2" fill="#93c5fd" />
        <rect x="202" y="118" width="24" height="14" rx="2" fill="#93c5fd" />
        <rect x="184" y="142" width="26" height="26" rx="2" fill="${property.roof}" />
        <circle cx="44" cy="146" r="18" fill="#15803d" fill-opacity="0.75" />
        <rect x="41" y="156" width="6" height="14" fill="#78350f" />
        <circle cx="272" cy="144" r="20" fill="#0f766e" fill-opacity="0.7" />
        <rect x="269" y="156" width="6" height="14" fill="#78350f" />
      </svg>
    `;
  }

  if (isModern) {
    return `
      <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${property.title} illustration">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${property.sky[0]}" />
            <stop offset="100%" stop-color="${property.sky[1]}" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#${gradId})" />
        <circle cx="258" cy="44" r="24" fill="#fde047" fill-opacity="0.7" />
        <rect x="0" y="160" width="320" height="40" fill="#86efac" fill-opacity="0.55" />
        <rect x="48" y="168" width="120" height="16" rx="6" fill="#38bdf8" fill-opacity="0.8" />
        <rect x="52" y="102" width="216" height="60" rx="3" fill="${property.wall}" />
        <rect x="92" y="64" width="136" height="44" rx="3" fill="${property.roof}" />
        <rect x="42" y="96" width="236" height="10" rx="2" fill="${property.roof}" />
        <rect x="108" y="76" width="52" height="20" rx="2" fill="#bae6fd" />
        <rect x="172" y="76" width="40" height="20" rx="2" fill="#fef3c7" />
        <rect x="68" y="114" width="90" height="36" rx="2" fill="#7dd3fc" />
        <rect x="176" y="114" width="34" height="48" rx="2" fill="${property.accent}" />
        <rect x="224" y="114" width="28" height="30" rx="2" fill="#bae6fd" />
        <circle cx="28" cy="144" r="19" fill="#0f766e" fill-opacity="0.75" />
        <circle cx="292" cy="142" r="22" fill="#15803d" fill-opacity="0.7" />
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${property.title} illustration">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${property.sky[0]}" />
          <stop offset="100%" stop-color="${property.sky[1]}" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#${gradId})" />
      <circle cx="66" cy="44" r="22" fill="#ffffff" fill-opacity="0.65" />
      <path d="M0 162 Q160 148 320 162 V200 H0 Z" fill="#bbf7d0" />
      <polygon points="72,102 160,48 248,102" fill="${property.roof}" />
      <rect x="206" y="56" width="18" height="32" fill="${property.roof}" />
      <rect x="86" y="102" width="148" height="62" fill="${property.wall}" />
      <rect x="144" y="122" width="32" height="42" rx="2" fill="${property.accent}" />
      <circle cx="170" cy="144" r="2.2" fill="#fef3c7" />
      <rect x="102" y="118" width="28" height="24" rx="2" fill="#bae6fd" stroke="${property.roof}" stroke-width="2" />
      <rect x="190" y="118" width="28" height="24" rx="2" fill="#fef3c7" stroke="${property.roof}" stroke-width="2" />
      <circle cx="52" cy="140" r="20" fill="#15803d" fill-opacity="0.75" />
      <rect x="49" y="152" width="6" height="16" fill="#78350f" />
      <circle cx="268" cy="138" r="22" fill="#0f766e" fill-opacity="0.72" />
      <rect x="265" y="152" width="6" height="16" fill="#78350f" />
    </svg>
  `;
}

function createMetaItem(iconMarkup, label) {
  const span = document.createElement("span");
  span.className = "meta-item";
  span.innerHTML = iconMarkup;
  const text = document.createElement("span");
  text.textContent = label;
  span.appendChild(text);
  return span;
}

const CITY_ICON = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 21s7-4.5 7-10.5A7 7 0 0 0 5 10.5C5 16.5 12 21 12 21Z" />
    <circle cx="12" cy="10.5" r="2.5" />
  </svg>
`;

const BED_ICON = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
    <path d="M3 15h18" />
    <path d="M5 10V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3" />
  </svg>
`;

function matchesPriceRange(price, range) {
  switch (range) {
    case "under-400k":
      return price < 400000;
    case "400k-700k":
      return price >= 400000 && price <= 700000;
    case "700k-1m":
      return price > 700000 && price <= 1000000;
    case "over-1m":
      return price > 1000000;
    default:
      return true;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  const filterForm = document.getElementById("filter-form");
  const citySearch = document.getElementById("city-search");
  const priceFilter = document.getElementById("price-filter");
  const resetFiltersBtn = document.getElementById("reset-filters");
  const emptyResetBtn = document.getElementById("empty-reset");
  const sortSelect = document.getElementById("sort-select");
  const favoritesToggle = document.getElementById("favorites-toggle");
  const favoritesCountEl = document.getElementById("favorites-count");

  const propertyGrid = document.getElementById("property-grid");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");

  const modal = document.getElementById("property-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDismissBtn = document.getElementById("modal-dismiss-btn");
  const modalMedia = document.getElementById("modal-media");
  const modalPrice = document.getElementById("modal-price");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalDescription = document.getElementById("modal-description");
  const modalAmenities = document.getElementById("modal-amenities");
  const modalFavoriteBtn = document.getElementById("modal-favorite-btn");
  const modalContactBtn = document.getElementById("modal-contact-btn");

  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const propertySelect = document.getElementById("property-select");
  const messageInput = document.getElementById("message");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const successText = document.getElementById("success-text");
  const sendAnotherBtn = document.getElementById("send-another");

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  let favorites = loadFavorites();
  let showFavoritesOnly = false;
  let activeModalProperty = null;
  let lastFocusedElement = null;

  function updateFavoritesUI() {
    favoritesCountEl.textContent = String(favorites.size);
    favoritesToggle.setAttribute("aria-pressed", String(showFavoritesOnly));

    if (activeModalProperty) {
      syncHeartButton(modalFavoriteBtn, activeModalProperty);
    }
  }

  function syncHeartButton(button, property) {
    const isSaved = favorites.has(property.id);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute(
      "aria-label",
      isSaved
        ? `Remove ${property.title} from favorites`
        : `Save ${property.title} to favorites`
    );
  }

  function toggleFavorite(property) {
    if (favorites.has(property.id)) {
      favorites.delete(property.id);
    } else {
      favorites.add(property.id);
    }
    saveFavorites(favorites);
    updateFavoritesUI();
    applyFilters();
  }

  // Mobile menu
  function setMenuOpen(isOpen) {
    siteNav.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!modal.hidden) {
        closeModal();
      } else {
        setMenuOpen(false);
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      setMenuOpen(false);
    }
  });

  // Populate property dropdown in contact form
  properties.forEach((property) => {
    const option = document.createElement("option");
    option.value = property.id;
    option.textContent = `${property.title} — ${property.city} (${currencyFormatter.format(property.price)})`;
    propertySelect.appendChild(option);
  });

  // Jump to contact form with property pre-selected
  function contactAboutProperty(property) {
    if (!modal.hidden) {
      closeModal({ restoreFocus: false });
    }
    formSuccess.hidden = true;
    contactForm.hidden = false;
    propertySelect.value = property.id;
    messageInput.value = `Hi, I'm interested in the ${property.title} in ${property.city} (${currencyFormatter.format(property.price)}). Please share more details.`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => nameInput.focus(), 350);
  }

  // Property details modal
  function openModal(property, triggerElement) {
    activeModalProperty = property;
    lastFocusedElement = triggerElement || document.activeElement;

    modalMedia.innerHTML = createPropertyIllustration(property, `modal-${property.id}`);
    const badge = document.createElement("span");
    badge.className = "property-badge";
    badge.textContent = property.type;
    modalMedia.appendChild(badge);

    modalPrice.textContent = currencyFormatter.format(property.price);
    modalTitle.textContent = property.title;
    modalDescription.textContent = property.description;

    modalMeta.innerHTML = "";
    modalMeta.append(
      createMetaItem(CITY_ICON, property.city),
      createMetaItem(BED_ICON, `${property.bedrooms} Bedrooms`)
    );

    modalAmenities.innerHTML = "";
    property.amenities.forEach((amenity) => {
      const li = document.createElement("li");
      li.textContent = `✓ ${amenity}`;
      modalAmenities.appendChild(li);
    });

    syncHeartButton(modalFavoriteBtn, property);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeModal({ restoreFocus = true } = {}) {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    activeModalProperty = null;

    if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  modalCloseBtn.addEventListener("click", () => closeModal());
  modalDismissBtn.addEventListener("click", () => closeModal());

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  modalFavoriteBtn.addEventListener("click", () => {
    if (activeModalProperty) {
      toggleFavorite(activeModalProperty);
    }
  });

  modalContactBtn.addEventListener("click", () => {
    if (activeModalProperty) {
      contactAboutProperty(activeModalProperty);
    }
  });

  // Render property cards
  function renderProperties(list) {
    propertyGrid.innerHTML = "";

    const totalText = showFavoritesOnly
      ? `Showing ${list.length} saved propert${list.length === 1 ? "y" : "ies"}`
      : `Showing ${list.length} of ${properties.length} properties`;
    resultsCount.textContent = totalText;

    if (list.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    list.forEach((property) => {
      const card = document.createElement("article");
      card.className = "property-card";

      const media = document.createElement("div");
      media.className = "card-media";
      media.innerHTML = createPropertyIllustration(property, `card-${property.id}`);

      const badge = document.createElement("span");
      badge.className = "property-badge";
      badge.textContent = property.type;
      media.appendChild(badge);

      const heartBtn = document.createElement("button");
      heartBtn.type = "button";
      heartBtn.className = "favorite-btn";
      heartBtn.innerHTML = createHeartIcon(18);
      syncHeartButton(heartBtn, property);
      heartBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleFavorite(property);
      });
      media.appendChild(heartBtn);

      media.addEventListener("click", () => openModal(property, detailsBtn));

      const body = document.createElement("div");
      body.className = "card-body";

      const price = document.createElement("p");
      price.className = "property-price";
      price.textContent = currencyFormatter.format(property.price);

      const title = document.createElement("h3");
      title.className = "property-title";
      title.textContent = property.title;
      title.addEventListener("click", () => openModal(property, detailsBtn));

      const meta = document.createElement("div");
      meta.className = "property-meta";
      meta.append(
        createMetaItem(CITY_ICON, property.city),
        createMetaItem(BED_ICON, `${property.bedrooms} Bedrooms`)
      );

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "card-btn";
      detailsBtn.textContent = "Details";
      detailsBtn.addEventListener("click", () => openModal(property, detailsBtn));

      const inquireBtn = document.createElement("button");
      inquireBtn.type = "button";
      inquireBtn.className = "card-btn card-btn-primary";
      inquireBtn.textContent = "Inquire";
      inquireBtn.addEventListener("click", () => contactAboutProperty(property));

      actions.append(detailsBtn, inquireBtn);
      body.append(price, title, meta, actions);
      card.append(media, body);
      propertyGrid.appendChild(card);
    });
  }

  // Filter & sort logic
  function applyFilters() {
    const query = citySearch.value.trim().toLowerCase();
    const priceRange = priceFilter.value;
    const sortBy = sortSelect.value;

    let result = properties.filter((property) => {
      const cityMatches = !query || property.city.toLowerCase().includes(query);
      const priceMatches = matchesPriceRange(property.price, priceRange);
      const favoriteMatches = !showFavoritesOnly || favorites.has(property.id);
      return cityMatches && priceMatches && favoriteMatches;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    renderProperties(result);
  }

  function resetFilters() {
    citySearch.value = "";
    priceFilter.value = "all";
    sortSelect.value = "default";
    showFavoritesOnly = false;
    updateFavoritesUI();
    applyFilters();
  }

  filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });

  citySearch.addEventListener("input", applyFilters);
  priceFilter.addEventListener("change", applyFilters);
  sortSelect.addEventListener("change", applyFilters);
  favoritesToggle.addEventListener("click", () => {
    showFavoritesOnly = !showFavoritesOnly;
    updateFavoritesUI();
    applyFilters();
  });
  resetFiltersBtn.addEventListener("click", resetFilters);
  emptyResetBtn.addEventListener("click", resetFilters);

  // Initial render
  updateFavoritesUI();
  applyFilters();

  // Contact form handling
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      showError("Please fill in your name, email address, and message.");
      return;
    }

    if (!emailPattern.test(email)) {
      showError("Please enter a valid email address.");
      return;
    }

    formError.hidden = true;
    formError.textContent = "";

    const selectedProperty = properties.find((item) => item.id === propertySelect.value);
    const propertyNote = selectedProperty
      ? ` about ${selectedProperty.title} in ${selectedProperty.city}`
      : "";

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      const response = await fetch("https://formspree.io/f/xljnapnp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          property: selectedProperty
            ? `${selectedProperty.title}, ${selectedProperty.city}`
            : "General Inquiry",
        }),
      });
      if (!response.ok) throw new Error("Send failed");
    } catch (error) {
      showError("Sorry, your message was not sent. Please try again.");
      return;
    } finally {
      submitButton.disabled = false;
    }

    successText.textContent = `Thanks, ${name}! Your inquiry${propertyNote} has been received. Our team will follow up at ${email} soon.`;
    contactForm.hidden = true;
    formSuccess.hidden = false;
    contactForm.reset();
  });

  sendAnotherBtn.addEventListener("click", () => {
    formSuccess.hidden = true;
    contactForm.hidden = false;
    nameInput.focus();
  });

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }
});
