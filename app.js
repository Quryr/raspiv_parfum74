/* ============================================================================
   RASPIV PARFUM 74 — EDITORIAL STOREFRONT, ORDER BAG & WORKING OWNER ADMIN PANEL
   - Persistent catalog (localStorage) + JSON import/export + phone photo upload
   - Persistent customer order bag + real-time Долями 4-payment breakdown
   - Global ml volume switching + clickable fragrance houses + smart sorting
   ============================================================================ */
const STORAGE_KEY = "raspiv_parfum74_catalog_v1";
const BAG_STORAGE_KEY = "raspiv_parfum74_bag_v1";
const ADMIN_PIN = "7474";
const DOLYAMI_MIN = 2000;

const DEFAULT_PERFUMES = [
  {
    id: "widian-london",
    brand: "Widian",
    name: "London",
    gender: "unisex",
    genderLabel: "Унисекс, ниша",
    family: "Кожаный, ягодно-дымный",
    pricePerMl: 520,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/widian_london.jpg",
    notesShort: "Малина, замша, уд, кипарис, сухая амбра, ваниль",
    desc: "Основные ассоциации с ароматом строятся вокруг сочетания дорогой замши, ягодной сладости спелой малины и дымно-древесной глубины.",
    pyramid: {
      top: "Уд, кипарис, фиалка",
      heart: "Малина, ландыш",
      base: "Кожа, сухая амбра, ваниль, мускус"
    },
    tags: "кожаный замша малина дымный древесный ниша амбра уд"
  },
  {
    id: "armani-swy",
    brand: "Emporio Armani",
    name: "Stronger With You",
    gender: "men",
    genderLabel: "Мужской, люкс",
    family: "Пряно-ванильный, фужерный",
    pricePerMl: 180,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/armani_swy.jpg",
    notesShort: "Кардамон, засахаренный каштан, ваниль, розовый перец",
    desc: "Тёплый и комплиментарный аромат с нотой засахаренного каштана, пряного кардамона и мягкого ванильно-древесного шлейфа.",
    pyramid: {
      top: "Кардамон, розовый перец, листья фиалки, мята",
      heart: "Шалфей, дыня, ананас, лаванда, корица",
      base: "Ваниль, каштан, кедр, древесный янтарь"
    },
    tags: "ваниль пряный сладкий каштан мужской тёплый вечерний"
  },
  {
    id: "boss-bottled",
    brand: "Hugo Boss",
    name: "Boss Bottled",
    gender: "men",
    genderLabel: "Мужской, люкс",
    family: "Древесно-пряный",
    pricePerMl: 130,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/boss_bottled.jpg",
    notesShort: "Свежее яблоко, корица, герань, сандал, кедр",
    desc: "Спокойная мужская классика на каждый день: сочное яблоко и тёплая корица на древесно-сандаловой базе.",
    pyramid: {
      top: "Яблоко, слива, бергамот, лимон, дубовый мох",
      heart: "Корица, красное дерево, гвоздика",
      base: "Ваниль, сандал, кедр, ветивер"
    },
    tags: "древесный пряный яблоко корица ваниль классика мужской"
  },
  {
    id: "dg-k",
    brand: "Dolce & Gabbana",
    name: "K by Dolce & Gabbana",
    gender: "men",
    genderLabel: "Мужской, люкс",
    family: "Древесно-фужерный, цитрус",
    pricePerMl: 120,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/dg_k.jpg",
    notesShort: "Сицилийский лимон, красный апельсин, можжевельник, кедр",
    desc: "Бодрящий средиземноморский фужер: свежие цитрусы и можжевельник с тёплой пряностью перца и чистой кедровой базой.",
    pyramid: {
      top: "Ягоды можжевельника, цитрусы, красный апельсин, лимон",
      heart: "Перец пименто, мускатный шалфей, лаванда, герань",
      base: "Ветивер, кедр, пачули"
    },
    tags: "цитрус свежий древесный фужер можжевельник мужской"
  },
  {
    id: "dg-light-blue",
    brand: "Dolce & Gabbana",
    name: "Light Blue",
    gender: "women",
    genderLabel: "Женский, люкс",
    family: "Цитрусово-фруктовый, свежий",
    pricePerMl: 120,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/dg_light_blue.jpg",
    notesShort: "Сицилийский лимон, зелёное яблоко, кедр, бамбук, мускус",
    desc: "Хрустящая свежесть сицилийского утра: звонкий лимон, зелёное яблоко, тонкие белые цветы и лёгкая древесная чистота.",
    pyramid: {
      top: "Сицилийский лимон, яблоко, кедр, колокольчик",
      heart: "Бамбук, жасмин, белая роза",
      base: "Кедр, мускус, амбра"
    },
    tags: "цитрус свежий яблоко лимон лёгкий женский цветочный"
  },
  {
    id: "lv-imagination",
    brand: "Louis Vuitton",
    name: "Imagination",
    gender: "unisex",
    genderLabel: "Унисекс, из набора ТОПЫ",
    family: "Цитрусово-амбровый, чистота",
    pricePerMl: null,
    inStock: true,
    inTopSet: true,
    img: "./assets/perfumes/lv_imagination.jpg",
    notesShort: "Цитрон, калабрийский бергамот, чёрный чай, имбирь, амброксан",
    desc: "Свежий универсальный цитрусово-амбровый аромат чистоты на каждый день. Лидер продаж студии, доступен отдельно и в наборе «ТОПЫ».",
    pyramid: {
      top: "Цитрон, калабрийский бергамот, сицилийский апельсин",
      heart: "Тунисский нероли, нигерийский имбирь, цейлонская корица",
      base: "Китайский чёрный чай, амброксан, гваяк, олибанум"
    },
    tags: "цитрус свежий чистота чай амбра унисекс топы люкс"
  },
  {
    id: "mab-tilia",
    brand: "Marc-Antoine Barrois",
    name: "Tilia",
    gender: "women",
    genderLabel: "Женский, из набора ТОПЫ",
    family: "Цветочный, липово-медовый",
    pricePerMl: null,
    inStock: true,
    inTopSet: true,
    img: "./assets/perfumes/mab_tilia.jpg",
    notesShort: "Липовый цвет, жасмин самбак, медовый дрок, гелиотроп, ветивер",
    desc: "Цветочный липово-медовый аромат с мягким пудрово-цветочным шлейфом. Создаёт ухоженный и запоминающийся образ.",
    pyramid: {
      top: "Липовый цвет, дрок, жасмин самбак",
      heart: "Ветивер, гелиотроп, цветок апельсина",
      base: "Ambrofix, Georgywood"
    },
    tags: "цветочный липа мёд пудровый женский шлейф ниша топы"
  },
  {
    id: "chloe-cedrus",
    brand: "Chloé Atelier des Fleurs",
    name: "Cedrus",
    gender: "unisex",
    genderLabel: "Унисекс, из набора ТОПЫ",
    family: "Древесный, Old Money",
    pricePerMl: null,
    inStock: true,
    inTopSet: true,
    img: "./assets/perfumes/chloe_cedrus.jpg",
    notesShort: "Кедр, кардамон, сандал, ветивер, дубовый мох",
    desc: "Древесный хрустальный аромат в стиле Old Money. Спокойная современная база на каждый день — входит в набор «ТОПЫ».",
    pyramid: {
      top: "Пряный кардамон, свежие древесные ноты",
      heart: "Кедр, тонкий дымный аккорд",
      base: "Сандал, ветивер, дубовый мох"
    },
    tags: "древесный кедр old money чистый базовый унисекс топы"
  },
  {
    id: "tom-ford-tobacco-vanille",
    brand: "Tom Ford",
    name: "Tobacco Vanille",
    gender: "unisex",
    genderLabel: "Унисекс, ниша",
    family: "Табачно-ванильный, пряный",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/tom_ford_tobacco_vanille.jpg",
    notesShort: "Лист табака, специи, сливочная ваниль, какао, бобы тонка",
    desc: "Ассоциируется с уютом, статусной роскошью, теплом сигарного клуба и атмосферой зимних праздников. Густая обволакивающая композиция.",
    pyramid: {
      top: "Лист табака, тёплые специи",
      heart: "Ваниль, какао, бобы тонка, цветок табака",
      base: "Сухофрукты, древесные ноты"
    },
    tags: "ваниль табак пряный сладкий тёплый статусный унисекс ниша"
  },
  {
    id: "vertus-narcosis",
    brand: "Vertus",
    name: "Narcos'is",
    gender: "unisex",
    genderLabel: "Унисекс, ниша",
    family: "Фруктово-кофейный, амбровый",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/vertus_narcosis.jpg",
    notesShort: "Ревень, спелое манго, обжаренный кофе, кардамон, амбра",
    desc: "Выразительный нишевый аромат с контрастом сочного кисло-сладкого ревеня, тропического манго и терпкого кофейного аккорда.",
    pyramid: {
      top: "Ревень, кофе, кардамон, мандарин",
      heart: "Манго, имбирь, амбра",
      base: "Ветивер, серая амбра, персик"
    },
    tags: "фруктовый кофе манго ревень пряный ниша унисекс"
  },
  {
    id: "vilhelm-room-service",
    brand: "Vilhelm Parfumerie",
    name: "Room Service",
    gender: "women",
    genderLabel: "Женский, ниша",
    family: "Цветочно-мускусный, чистота",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/vilhelm_room_service.jpg",
    notesShort: "Ежевика, фиалка, орхидея, бамбук, чистый мускус, сандал",
    desc: "Аромат утреннего пятизвёздочного люкса: прохладная ежевика, лепестки орхидеи и ощущение идеально чистой ухоженной кожи.",
    pyramid: {
      top: "Ежевика, мандариновый нектар",
      heart: "Розовая орхидея, фиалка, бамбук",
      base: "Чёрная амбра, мускус, сандал"
    },
    tags: "цветочный мускус чистота ежевика женский ниша ухоженность"
  },
  {
    id: "versace-eros-flame",
    brand: "Versace",
    name: "Eros Flame",
    gender: "men",
    genderLabel: "Мужской, люкс",
    family: "Цитрусово-пряный, древесный",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/versace_eros_flame.jpg",
    notesShort: "Красный мандарин, чёрный перец, розмарин, бобы тонка, сандал",
    desc: "Контраст прохладных итальянских цитрусов и горячего чёрного перца с мягкой ванильно-древесной базой.",
    pyramid: {
      top: "Мандарин, мадагаскарский перец, лимон, розмарин",
      heart: "Герань, роза, аккорд перца",
      base: "Ваниль, бобы тонка, сандал, кедр, пачули"
    },
    tags: "цитрус пряный древесный ваниль мужской вечерний"
  },
  {
    id: "viktor-rolf-spicebomb",
    brand: "Viktor&Rolf",
    name: "Spicebomb",
    gender: "men",
    genderLabel: "Мужской, люкс",
    family: "Пряно-табачный, кожаный",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/viktor_rolf_spicebomb.jpg",
    notesShort: "Корица, шафран, розовый перец, табак, кожа, ветивер",
    desc: "Тёплая шлейфовая композиция из пряностей, табачного листа и мягкой кожи — отлично раскрывается в прохладную погоду.",
    pyramid: {
      top: "Бергамот, грейпфрут, розовый перец, элеми",
      heart: "Шафран, корица, паприка",
      base: "Ветивер, табак, кожа"
    },
    tags: "кожаный пряный табак корица мужской дымный"
  }
];

const VOLUMES = [
  { ml: 3, spritz: "около 45 пшиков" },
  { ml: 5, spritz: "около 75 пшиков" },
  { ml: 10, spritz: "около 150 пшиков" }
];

function loadPerfumes() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PERFUMES);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {}
  return structuredClone(DEFAULT_PERFUMES);
}

let perfumes = loadPerfumes();

function savePerfumes() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(perfumes));
  } catch {}
}

function loadBag() {
  const map = new Map();
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return map;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      parsed.forEach((it) => {
        if (it && it.key && it.title && it.qty > 0) map.set(it.key, it);
      });
    }
  } catch {}
  return map;
}

const bag = loadBag();

function saveBag() {
  try {
    window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(Array.from(bag.values())));
  } catch {}
}

/* 1. Quiet Header Scroll State, Subtle Hero Parallax & Scroll Reveals */
const headerEl = document.getElementById("site-header");
const heroPhoto = document.getElementById("hero-photo");
const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function syncScrollEffects() {
  const sy = window.scrollY;
  if (headerEl) headerEl.classList.toggle("is-scrolled", sy > 48);
  if (heroPhoto && !prefersReduced && sy < window.innerHeight * 1.2) {
    heroPhoto.style.transform = `translate3d(0, ${(sy * 0.14).toFixed(1)}px, 0) scale(1.04)`;
  }
}

window.addEventListener("scroll", syncScrollEffects, { passive: true });
syncScrollEffects();

if (!prefersReduced && "IntersectionObserver" in window) {
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-hidden");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  reveals.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.96) {
      el.classList.add("is-hidden");
      io.observe(el);
    }
  });
}

/* 2. Storefront State & DOM */
let globalMl = 5;
const selectedVols = new Map(perfumes.map((p) => [p.id, globalMl]));

let activeFilter = "all";
let searchQuery = "";
let sortMode = "default";
let onlyInStock = true;
let activeModalId = null;
let adminUnlocked = false;
let adminSearchQuery = "";

const gridEl = document.getElementById("perfume-grid");
const statusEl = document.getElementById("catalog-status");
const emptyEl = document.getElementById("catalog-empty");
const searchInput = document.getElementById("catalog-search");
const searchClear = document.getElementById("search-clear");
const filterBtns = Array.from(document.querySelectorAll(".filter-tab"));
const globalVolBtns = Array.from(document.querySelectorAll("[data-global-ml]"));
const ledgerRows = Array.from(document.querySelectorAll("[data-pick-ml]"));
const sortSelect = document.getElementById("catalog-sort");
const stockCheckbox = document.getElementById("only-in-stock");
const resetBtn = document.getElementById("reset-filters");
const housesTrack = document.getElementById("houses-track");

const bagTrigger = document.getElementById("bag-trigger");
const bagCountEl = document.getElementById("bag-count");
const mobileBagBar = document.getElementById("mobile-bag-bar");
const mobileBagMeta = document.getElementById("mobile-bag-meta");
const mobileBagSum = document.getElementById("mobile-bag-sum");
const bagDrawer = document.getElementById("bag-drawer");
const bagClose = document.getElementById("bag-close");
const bagItemsEl = document.getElementById("bag-items");
const bagTotalEl = document.getElementById("bag-total");
const dolyamiMeter = document.getElementById("dolyami-meter");
const dolyamiMeterText = document.getElementById("dolyami-meter-text");
const dolyamiMeterFill = document.getElementById("dolyami-meter-fill");
const bagDeliveryEl = document.getElementById("bag-delivery");
const bagDolyamiEl = document.getElementById("bag-dolyami");
const bagCopyVk = document.getElementById("bag-copy-vk");
const bagWaLink = document.getElementById("bag-wa-link");
const bagNote = document.getElementById("bag-note");

const modalEl = document.getElementById("fragrance-modal");
const fmClose = document.getElementById("fm-close");
const fmImg = document.getElementById("fm-img");
const fmBrand = document.getElementById("fm-brand");
const fmTitle = document.getElementById("fm-title");
const fmFamily = document.getElementById("fm-family");
const fmDesc = document.getElementById("fm-desc");
const fmPyramid = document.getElementById("fm-pyramid");
const fmVols = document.getElementById("fm-vols");
const fmSpritz = document.getElementById("fm-spritz");
const fmPrice = document.getElementById("fm-price");
const fmDolyami = document.getElementById("fm-dolyami");
const fmAdd = document.getElementById("fm-add");

const adminTrigger = document.getElementById("admin-trigger");
const footerAdminTrigger = document.getElementById("footer-admin-trigger");
const adminModal = document.getElementById("admin-modal");
const adminClose = document.getElementById("admin-close");
const adminLoginView = document.getElementById("admin-login-view");
const adminWorkspace = document.getElementById("admin-workspace");
const adminPinForm = document.getElementById("admin-pin-form");
const adminPinInput = document.getElementById("admin-pin-input");
const adminPinError = document.getElementById("admin-pin-error");
const adminTabBtns = Array.from(document.querySelectorAll("[data-admin-tab]"));
const adminPaneList = document.getElementById("admin-pane-list");
const adminPaneAdd = document.getElementById("admin-pane-add");
const adminTotalCount = document.getElementById("admin-total-count");
const adminSearch = document.getElementById("admin-search");
const adminListBody = document.getElementById("admin-list-body");
const adminExportBtn = document.getElementById("admin-export-json");
const adminImportInput = document.getElementById("admin-import-json");
const adminResetBtn = document.getElementById("admin-reset-default");
const adminAddForm = document.getElementById("admin-add-form");
const addPhotoFile = document.getElementById("add-photo-file");
const addPhotoUrl = document.getElementById("add-photo-url");
const addPhotoPreview = document.getElementById("add-photo-preview");

const toastEl = document.getElementById("toast");
let toastTimer = null;

function fmtRub(num) {
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u00A0₽";
}

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("is-show"), 2500);
}

function applyGlobalVolume(ml, shouldScroll) {
  globalMl = ml;
  perfumes.forEach((p) => selectedVols.set(p.id, ml));
  globalVolBtns.forEach((b) => b.classList.toggle("is-active", Number(b.dataset.globalMl) === ml));
  ledgerRows.forEach((row) => {
    const active = Number(row.dataset.pickMl) === ml;
    row.classList.toggle("is-active", active);
    const actEl = row.querySelector(".ledger-row__action");
    if (actEl) actEl.textContent = active ? "Выбран" : "Выбрать →";
  });
  renderCatalog();
  showToast(`Объём ${ml} мл применён ко всему каталогу`);
  if (shouldScroll) {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }
}

globalVolBtns.forEach((btn) => {
  btn.addEventListener("click", () => applyGlobalVolume(Number(btn.dataset.globalMl), false));
});

ledgerRows.forEach((row) => {
  row.addEventListener("click", () => applyGlobalVolume(Number(row.dataset.pickMl), true));
});

if (housesTrack) {
  housesTrack.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-house]");
    if (!btn) return;
    const house = btn.dataset.house;
    activeFilter = "all";
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
    searchQuery = house;
    searchInput.value = house;
    searchClear.hidden = false;
    renderCatalog();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Показаны ароматы дома ${house}`);
  });
}

/* 3. Render Curated Studio Catalog */
function getFilteredPerfumes() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = perfumes.filter((p) => {
    if (onlyInStock && !p.inStock) return false;
    if (activeFilter === "priced" && !p.pricePerMl) return false;
    if (activeFilter === "unisex" && p.gender !== "unisex") return false;
    if (activeFilter === "women" && p.gender !== "women") return false;
    if (activeFilter === "men" && p.gender !== "men") return false;
    if (activeFilter === "topset" && !p.inTopSet) return false;
    if (q) {
      const hay = `${p.brand} ${p.name} ${p.family} ${p.notesShort} ${p.desc} ${p.tags || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortMode === "priced") {
    filtered.sort((a, b) => (b.pricePerMl ? 1 : 0) - (a.pricePerMl ? 1 : 0));
  } else if (sortMode === "price-asc") {
    filtered.sort((a, b) => (a.pricePerMl ?? 999999) - (b.pricePerMl ?? 999999));
  } else if (sortMode === "alpha") {
    filtered.sort((a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`, "ru"));
  }
  return filtered;
}

function renderCatalog() {
  const list = getFilteredPerfumes();
  gridEl.innerHTML = "";
  emptyEl.hidden = list.length > 0;

  statusEl.textContent =
    list.length === perfumes.length
      ? `Показано ${list.length} ароматов (в шоуруме более 146 позиций)`
      : `Найдено ${list.length} из ${perfumes.length} ароматов`;

  list.forEach((p) => {
    const vol = selectedVols.get(p.id) || globalMl;
    const total = p.pricePerMl ? p.pricePerMl * vol : null;

    const card = document.createElement("article");
    card.className = `product-card${p.inStock ? "" : " is-soldout"}`;

    card.innerHTML = `
      <button class="product-stage" type="button" data-open="${p.id}" aria-label="Подробнее об аромате ${p.brand} ${p.name}">
        <img src="${p.img}" decoding="sync" alt="${p.brand} ${p.name}">
        <span class="product-stage__cue">Пирамида и ноты</span>
      </button>
      <div class="product-body">
        <div class="product-meta-row">
          <span class="product-brand">${p.brand}</span>
          ${p.inTopSet ? `<span class="product-tag">ТОПЫ</span>` : ""}
        </div>
        <button class="product-name" type="button" data-open="${p.id}">${p.name}</button>
        <p class="product-notes">${p.notesShort}</p>
        <div class="vol-group" role="group" aria-label="Объём для ${p.name}">
          ${VOLUMES.map(
            (v) => `<button class="vol-btn${v.ml === vol ? " is-active" : ""}" type="button" data-vol-id="${p.id}" data-ml="${v.ml}">${v.ml}&nbsp;мл</button>`
          ).join("")}
        </div>
        <div class="product-foot">
          <div class="price-col">
            ${
              total
                ? `<span class="price-val">${fmtRub(total)}</span>
                   <span class="price-sub">${p.pricePerMl}&nbsp;₽ / мл</span>`
                : `<span class="price-val price-val--ask">По запросу</span>
                   <span class="price-sub">${p.inStock ? "от 3 мл" : "нет в наличии"}</span>`
            }
          </div>
          <button class="add-btn" type="button" data-add="${p.id}" ${p.inStock ? "" : "disabled"}>
            ${p.inStock ? "В заказ" : "Нет"}
          </button>
        </div>
      </div>
    `;
    gridEl.appendChild(card);
  });
}

gridEl.addEventListener("click", (e) => {
  const volBtn = e.target.closest("[data-vol-id]");
  if (volBtn) {
    selectedVols.set(volBtn.dataset.volId, Number(volBtn.dataset.ml));
    renderCatalog();
    return;
  }
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const p = perfumes.find((it) => it.id === addBtn.dataset.add);
    if (p && p.inStock) {
      const ml = selectedVols.get(p.id) || globalMl;
      addToBag(p.id, `${p.brand} ${p.name}`, `${ml} мл`, p.pricePerMl ? p.pricePerMl * ml : null);
      addBtn.textContent = "Добавлено";
      window.setTimeout(() => { addBtn.textContent = "В заказ"; }, 1100);
    }
    return;
  }
  const openBtn = e.target.closest("[data-open]");
  if (openBtn) openFragranceModal(openBtn.dataset.open);
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  searchClear.hidden = !searchQuery;
  renderCatalog();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  searchClear.hidden = true;
  renderCatalog();
  searchInput.focus();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderCatalog();
  });
});

sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  renderCatalog();
});

stockCheckbox.addEventListener("change", () => {
  onlyInStock = stockCheckbox.checked;
  renderCatalog();
});

resetBtn.addEventListener("click", () => {
  activeFilter = "all";
  searchQuery = "";
  sortMode = "default";
  onlyInStock = false;
  searchInput.value = "";
  searchClear.hidden = true;
  sortSelect.value = "default";
  stockCheckbox.checked = false;
  filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
  renderCatalog();
});

/* 4. Fragrance Detail Modal */
function renderModalOrder(p) {
  const ml = selectedVols.get(p.id) || globalMl;
  const volInfo = VOLUMES.find((v) => v.ml === ml) || VOLUMES[1];
  const total = p.pricePerMl ? p.pricePerMl * ml : null;

  fmVols.innerHTML = VOLUMES.map(
    (v) => `<button class="vol-btn${v.ml === ml ? " is-active" : ""}" type="button" data-modal-ml="${v.ml}">${v.ml}&nbsp;мл</button>`
  ).join("");
  fmSpritz.textContent = `${ml} мл · ${volInfo.spritz} · атомайзер включён`;
  fmPrice.textContent = total ? fmtRub(total) : "Цена по запросу";

  if (total && total >= DOLYAMI_MIN) {
    fmDolyami.hidden = false;
    fmDolyami.textContent = `Долями: 4 платежа по ${fmtRub(Math.ceil(total / 4))}`;
  } else {
    fmDolyami.hidden = true;
  }

  fmAdd.disabled = !p.inStock;
  fmAdd.textContent = p.inStock ? "Добавить в заказ" : "Нет в наличии";
}

function openFragranceModal(id) {
  const p = perfumes.find((it) => it.id === id);
  if (!p) return;
  activeModalId = id;
  fmImg.src = p.img;
  fmImg.alt = `${p.brand} ${p.name}`;
  fmBrand.textContent = `${p.brand} · ${p.genderLabel || ""}`;
  fmTitle.textContent = p.name;
  fmFamily.textContent = p.family || "";
  fmDesc.textContent = p.desc || p.notesShort;
  fmPyramid.innerHTML = `
    <div class="pyramid-row"><strong>Верхние</strong><span>${p.pyramid?.top || p.notesShort}</span></div>
    <div class="pyramid-row"><strong>Сердце</strong><span>${p.pyramid?.heart || "—"}</span></div>
    <div class="pyramid-row"><strong>База</strong><span>${p.pyramid?.base || "—"}</span></div>
  `;
  renderModalOrder(p);
  modalEl.classList.add("is-open");
  modalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeFragranceModal() {
  modalEl.classList.remove("is-open");
  modalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModalId = null;
}

fmVols.addEventListener("click", (e) => {
  const b = e.target.closest("[data-modal-ml]");
  if (!b || !activeModalId) return;
  selectedVols.set(activeModalId, Number(b.dataset.modalMl));
  const p = perfumes.find((it) => it.id === activeModalId);
  if (p) renderModalOrder(p);
  renderCatalog();
});

fmAdd.addEventListener("click", () => {
  const p = perfumes.find((it) => it.id === activeModalId);
  if (!p || !p.inStock) return;
  const ml = selectedVols.get(p.id) || globalMl;
  addToBag(p.id, `${p.brand} ${p.name}`, `${ml} мл`, p.pricePerMl ? p.pricePerMl * ml : null);
  closeFragranceModal();
});

fmClose.addEventListener("click", closeFragranceModal);
modalEl.addEventListener("click", (e) => { if (e.target === modalEl) closeFragranceModal(); });

/* 5. Discovery Set Selector */
const setChoiceBtns = Array.from(document.querySelectorAll(".set-choice"));
const setPackLabel = document.getElementById("set-pack-label");
const setPriceOut = document.getElementById("set-price-out");
const addSetBtn = document.getElementById("add-set-btn");

let currentSet = { vol: 3, price: 4350, pack: "Бархатный мешочек" };

setChoiceBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setChoiceBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    currentSet = {
      vol: Number(btn.dataset.vol),
      price: Number(btn.dataset.price),
      pack: btn.dataset.pack
    };
    setPackLabel.textContent = `${currentSet.pack} · Долями 4 × ${fmtRub(Math.ceil(currentSet.price / 4))}`;
    setPriceOut.textContent = fmtRub(currentSet.price);
  });
});

addSetBtn.addEventListener("click", () => {
  addToBag(
    `topset-${currentSet.vol}`,
    "Набор «ТОПЫ» (5 ароматов: LV Imagination, Tilia, Gaba, Painter, Cedrus)",
    `5 × ${currentSet.vol} мл`,
    currentSet.price
  );
});

/* 6. Working Owner Admin Panel (PIN Gate, Edit Prices, Toggle Stock, Add Perfume, Delete, Import/Export) */
function openAdminModal() {
  adminModal.classList.add("is-open");
  adminModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  adminPinError.hidden = true;
  if (adminUnlocked) {
    adminLoginView.hidden = true;
    adminWorkspace.hidden = false;
    renderAdminList();
  } else {
    adminLoginView.hidden = false;
    adminWorkspace.hidden = true;
    adminPinInput.focus();
  }
}

function closeAdminModal() {
  adminModal.classList.remove("is-open");
  adminModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

adminTrigger.addEventListener("click", openAdminModal);
if (footerAdminTrigger) footerAdminTrigger.addEventListener("click", openAdminModal);
adminClose.addEventListener("click", closeAdminModal);
adminModal.addEventListener("click", (e) => { if (e.target === adminModal) closeAdminModal(); });

adminPinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (adminPinInput.value.trim() === ADMIN_PIN) {
    adminUnlocked = true;
    adminPinError.hidden = true;
    adminLoginView.hidden = true;
    adminWorkspace.hidden = false;
    renderAdminList();
    showToast("Вход в кабинет владельца выполнен");
  } else {
    adminPinError.hidden = false;
  }
});

function switchAdminTab(tabName) {
  adminTabBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.adminTab === tabName));
  adminPaneList.hidden = tabName !== "list";
  adminPaneAdd.hidden = tabName !== "add";
}

adminTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => switchAdminTab(btn.dataset.adminTab));
});

function renderAdminList() {
  adminTotalCount.textContent = String(perfumes.length);
  const q = adminSearchQuery.trim().toLowerCase();
  const list = perfumes.filter((p) => !q || `${p.brand} ${p.name} ${p.notesShort}`.toLowerCase().includes(q));

  adminListBody.innerHTML = list.map((p) => {
    const calc = p.pricePerMl
      ? `${fmtRub(p.pricePerMl * 3)} / ${fmtRub(p.pricePerMl * 5)} / ${fmtRub(p.pricePerMl * 10)}`
      : "по запросу";
    return `
      <tr>
        <td><strong>${p.brand}</strong> ${p.name}</td>
        <td>
          <input class="sheet-price-input" type="number" min="0" step="10" placeholder="₽ / мл" value="${p.pricePerMl ?? ""}" data-admin-price="${p.id}" aria-label="Цена за 1 мл для ${p.name}">
        </td>
        <td data-admin-calc="${p.id}">${calc}</td>
        <td>
          <label class="stock-pill">
            <input class="sheet-stock-cb" type="checkbox" ${p.inStock ? "checked" : ""} data-admin-stock="${p.id}">
            <span>${p.inStock ? "В наличии" : "Скрыт"}</span>
          </label>
        </td>
        <td>
          <button class="row-del-btn" type="button" data-admin-del="${p.id}">Удалить</button>
        </td>
      </tr>
    `;
  }).join("");
}

adminSearch.addEventListener("input", () => {
  adminSearchQuery = adminSearch.value;
  renderAdminList();
});

adminListBody.addEventListener("input", (e) => {
  const inp = e.target.closest("[data-admin-price]");
  if (!inp) return;
  const p = perfumes.find((it) => it.id === inp.dataset.adminPrice);
  if (!p) return;
  const val = Number(inp.value);
  p.pricePerMl = val > 0 ? Math.round(val) : null;
  savePerfumes();
  const cell = adminListBody.querySelector(`[data-admin-calc="${p.id}"]`);
  if (cell) {
    cell.textContent = p.pricePerMl
      ? `${fmtRub(p.pricePerMl * 3)} / ${fmtRub(p.pricePerMl * 5)} / ${fmtRub(p.pricePerMl * 10)}`
      : "по запросу";
  }
  renderCatalog();
});

adminListBody.addEventListener("change", (e) => {
  const cb = e.target.closest("[data-admin-stock]");
  if (!cb) return;
  const p = perfumes.find((it) => it.id === cb.dataset.adminStock);
  if (!p) return;
  p.inStock = cb.checked;
  savePerfumes();
  renderAdminList();
  renderCatalog();
  showToast(p.inStock ? `${p.brand} ${p.name} снова в каталоге` : `${p.brand} ${p.name} скрыт из наличия`);
});

adminListBody.addEventListener("click", (e) => {
  const del = e.target.closest("[data-admin-del]");
  if (!del) return;
  const id = del.dataset.adminDel;
  const idx = perfumes.findIndex((it) => it.id === id);
  if (idx >= 0) {
    const removed = perfumes.splice(idx, 1)[0];
    savePerfumes();
    renderAdminList();
    renderCatalog();
    showToast(`Удалено: ${removed.brand} ${removed.name}`);
  }
});

adminResetBtn.addEventListener("click", () => {
  perfumes = structuredClone(DEFAULT_PERFUMES);
  perfumes.forEach((p) => selectedVols.set(p.id, globalMl));
  savePerfumes();
  renderAdminList();
  renderCatalog();
  showToast("Восстановлена исходная тестовая подборка");
});

adminExportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(perfumes, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "raspiv_parfum74_catalog.json";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("Файл каталога сохранён");
});

adminImportInput.addEventListener("change", async () => {
  const file = adminImportInput.files && adminImportInput.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].brand && parsed[0].name) {
      perfumes = parsed;
      perfumes.forEach((p) => selectedVols.set(p.id, globalMl));
      savePerfumes();
      renderAdminList();
      renderCatalog();
      showToast(`Загружено ароматов: ${perfumes.length}`);
    } else {
      showToast("Неверный формат JSON-файла");
    }
  } catch {
    showToast("Не удалось прочитать файл базы");
  }
  adminImportInput.value = "";
});

function readFileAsDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

addPhotoFile.addEventListener("change", async () => {
  if (addPhotoFile.files && addPhotoFile.files[0]) {
    const dataUrl = await readFileAsDataUrl(addPhotoFile.files[0]);
    if (dataUrl) addPhotoPreview.src = dataUrl;
  }
});

addPhotoUrl.addEventListener("input", () => {
  const u = addPhotoUrl.value.trim();
  if (u) addPhotoPreview.src = u;
  else if (!addPhotoFile.files?.length) addPhotoPreview.src = "./assets/editorial/decant_set.jpg";
});

adminAddForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const brand = document.getElementById("add-brand").value.trim();
  const name = document.getElementById("add-name").value.trim();
  const gender = document.getElementById("add-gender").value;
  const priceRaw = Number(document.getElementById("add-price").value);
  const family = document.getElementById("add-family").value.trim() || "Нишевый аромат";
  const notesShort = document.getElementById("add-notes").value.trim();
  const top = document.getElementById("add-top").value.trim() || notesShort;
  const heart = document.getElementById("add-heart").value.trim() || "—";
  const base = document.getElementById("add-base").value.trim() || "—";
  const desc = document.getElementById("add-desc").value.trim() || `Оригинальный аромат ${brand} ${name} в формате распива от 3 мл.`;
  const inTopSet = document.getElementById("add-topset").checked;

  let imgSrc = "./assets/editorial/decant_set.jpg";
  if (addPhotoFile.files && addPhotoFile.files[0]) {
    const dataUrl = await readFileAsDataUrl(addPhotoFile.files[0]);
    if (dataUrl) imgSrc = dataUrl;
  } else if (addPhotoUrl.value.trim()) {
    imgSrc = addPhotoUrl.value.trim();
  }

  const genderLabels = { unisex: "Унисекс, ниша", women: "Женский, ниша", men: "Мужской, ниша" };
  const newItem = {
    id: `custom-${Date.now()}`,
    brand,
    name,
    gender,
    genderLabel: genderLabels[gender] || "Унисекс, ниша",
    family,
    pricePerMl: priceRaw > 0 ? Math.round(priceRaw) : null,
    inStock: true,
    inTopSet,
    img: imgSrc,
    notesShort,
    desc,
    pyramid: { top, heart, base },
    tags: `${brand} ${name} ${family} ${notesShort}`.toLowerCase()
  };

  perfumes.unshift(newItem);
  selectedVols.set(newItem.id, globalMl);
  savePerfumes();
  adminAddForm.reset();
  addPhotoPreview.src = "./assets/editorial/decant_set.jpg";
  renderAdminList();
  renderCatalog();
  switchAdminTab("list");
  showToast(`Добавлен в каталог: ${brand} ${name}`);
});

/* 7. Persistent Order Bag Drawer + Live Долями Progress Meter */
function addToBag(id, title, volLabel, unitPrice) {
  const key = `${id}::${volLabel}`;
  const prev = bag.get(key);
  if (prev) prev.qty += 1;
  else bag.set(key, { key, title, volLabel, unitPrice, qty: 1 });
  saveBag();
  renderBag();
  showToast(`Добавлено: ${title}, ${volLabel}`);
}

function buildOrderBrief() {
  const items = Array.from(bag.values());
  if (!items.length) return "Здравствуйте! Хочу подобрать ароматы на распив в Raspiv_parfum74.";
  let sum = 0;
  let hasAsk = false;
  const lines = ["Здравствуйте! Собрал заказ на сайте Raspiv_parfum74:"];
  items.forEach((it, idx) => {
    if (it.unitPrice) {
      sum += it.unitPrice * it.qty;
      lines.push(`${idx + 1}. ${it.title} — ${it.volLabel} × ${it.qty} (${fmtRub(it.unitPrice * it.qty)})`);
    } else {
      hasAsk = true;
      lines.push(`${idx + 1}. ${it.title} — ${it.volLabel} × ${it.qty} (подскажите стоимость)`);
    }
  });
  if (sum > 0) lines.push(`Итого по позициям с ценой: ${fmtRub(sum)}${hasAsk ? " + уточнить позиции без цены" : ""}`);
  lines.push(`Получение: ${bagDeliveryEl.value}`);
  if (bagDolyamiEl.checked) lines.push("Оплачу Долями");
  return lines.join("\n");
}

function updateDolyamiMeter(sum) {
  const pct = Math.min(100, Math.round((sum / DOLYAMI_MIN) * 100));
  dolyamiMeterFill.style.width = `${pct}%`;
  if (sum >= DOLYAMI_MIN) {
    dolyamiMeter.classList.add("is-ready");
    dolyamiMeterText.textContent = `Доступна оплата Долями: 4 платежа по ${fmtRub(Math.ceil(sum / 4))}`;
  } else if (sum > 0) {
    dolyamiMeter.classList.remove("is-ready");
    dolyamiMeterText.textContent = `До оплаты Долями осталось ${fmtRub(DOLYAMI_MIN - sum)}`;
  } else {
    dolyamiMeter.classList.remove("is-ready");
    dolyamiMeterText.textContent = "Оплата Долями доступна для заказов от 2 000 ₽";
  }
}

function renderBag() {
  const items = Array.from(bag.values());
  const totalQty = items.reduce((acc, it) => acc + it.qty, 0);
  bagCountEl.textContent = String(totalQty);

  let sum = 0;
  let hasAsk = false;
  items.forEach((it) => {
    if (it.unitPrice) sum += it.unitPrice * it.qty;
    else hasAsk = true;
  });

  updateDolyamiMeter(sum);

  if (mobileBagBar) {
    mobileBagBar.hidden = totalQty === 0;
    mobileBagMeta.textContent = `${totalQty} поз.`;
    mobileBagSum.textContent = sum > 0 ? `${fmtRub(sum)}${hasAsk ? " +" : ""}` : "По запросу";
  }

  if (!items.length) {
    bagItemsEl.innerHTML = `<p class="bag-empty">Заказ пока пуст. Выберите любой аромат в каталоге или набор «ТОПЫ».</p>`;
    bagTotalEl.textContent = "0\u00A0₽";
    bagWaLink.href = "https://wa.me/79000869665?text=" + encodeURIComponent(buildOrderBrief());
    return;
  }

  bagItemsEl.innerHTML = items.map((it) => {
    const priceText = it.unitPrice ? fmtRub(it.unitPrice * it.qty) : "по запросу";
    return `
      <div class="bag-item">
        <div>
          <span class="bag-item__title">${it.title}</span>
          <span class="bag-item__meta">${it.volLabel} · ${priceText}</span>
        </div>
        <div class="bag-item__ctrl">
          <button class="qty-btn" type="button" data-bag-dec="${it.key}" aria-label="Уменьшить">−</button>
          <span>${it.qty}</span>
          <button class="qty-btn" type="button" data-bag-inc="${it.key}" aria-label="Увеличить">+</button>
        </div>
      </div>
    `;
  }).join("");

  bagTotalEl.textContent = sum > 0 ? `${fmtRub(sum)}${hasAsk ? " +" : ""}` : "По запросу";
  bagWaLink.href = "https://wa.me/79000869665?text=" + encodeURIComponent(buildOrderBrief());
}

function openBag() {
  renderBag();
  bagDrawer.classList.add("is-open");
  bagDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeBag() {
  bagDrawer.classList.remove("is-open");
  bagDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

bagTrigger.addEventListener("click", openBag);
if (mobileBagBar) mobileBagBar.addEventListener("click", openBag);
bagClose.addEventListener("click", closeBag);
bagDrawer.addEventListener("click", (e) => { if (e.target === bagDrawer) closeBag(); });

bagItemsEl.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-bag-inc]");
  if (inc) { const it = bag.get(inc.dataset.bagInc); if (it) { it.qty += 1; saveBag(); renderBag(); } return; }
  const dec = e.target.closest("[data-bag-dec]");
  if (dec) {
    const it = bag.get(dec.dataset.bagDec);
    if (it) { it.qty -= 1; if (it.qty <= 0) bag.delete(it.key); saveBag(); renderBag(); }
  }
});

bagDeliveryEl.addEventListener("change", renderBag);
bagDolyamiEl.addEventListener("change", renderBag);

bagCopyVk.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildOrderBrief());
    bagNote.textContent = "Заказ скопирован — нажмите «Открыть диалог ВК» и вставьте сообщение.";
    showToast("Заказ скопирован для ВК");
  } catch {
    bagNote.textContent = "Не удалось скопировать автоматически — воспользуйтесь кнопкой WhatsApp.";
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modalEl.classList.contains("is-open")) closeFragranceModal();
    if (bagDrawer.classList.contains("is-open")) closeBag();
    if (adminModal.classList.contains("is-open")) closeAdminModal();
  }
});

renderCatalog();
renderBag();
