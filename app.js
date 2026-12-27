/* ============================================================================
   RASPIV PARFUM 74 — EDITORIAL STOREFRONT, ORDER BAG & LIVE OWNER CABINET
   - Live catalog loaded from ./catalog.json (no-store) for every visitor
   - Hidden owner cabinet (#admin) with GitHub token verification & live publish
   - Auto-compressed phone photo upload + persistent customer order bag
   ============================================================================ */
const REPO_OWNER = "Quryr";
const REPO_NAME = "raspiv_parfum74";
const CATALOG_FILE = "catalog.json";

const LEGACY_STORAGE_KEY = "raspiv_parfum74_catalog_v1";
const DRAFT_STORAGE_KEY = "raspiv_parfum74_draft_v2";
const PUB_CACHE_KEY = "raspiv_parfum74_published_cache_v2";
const TOKEN_STORAGE_KEY = "raspiv_parfum74_pub_token_v1";
const BAG_STORAGE_KEY = "raspiv_parfum74_bag_v1";
const MAX_CHAT_URL = "https://max.ru/join/kdFbqHTPnaHiX6KK42KOe2RB7PcD3ypzt2ZHvY85f2E";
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
    genderLabel: "Унисекс, ниша",
    family: "Цитрусово-амбровый, чистота",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/lv_imagination.jpg",
    notesShort: "Цитрон, калабрийский бергамот, чёрный чай, имбирь, амброксан",
    desc: "Свежий универсальный цитрусово-амбровый аромат чистоты на каждый день. Один из главных бестселлеров студии.",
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
    genderLabel: "Женский, ниша",
    family: "Цветочный, липово-медовый",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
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
    genderLabel: "Унисекс, ниша",
    family: "Древесный, Old Money",
    pricePerMl: null,
    inStock: true,
    inTopSet: false,
    img: "./assets/perfumes/chloe_cedrus.jpg",
    notesShort: "Кедр, кардамон, сандал, ветивер, дубовый мох",
    desc: "Древесный хрустальный аромат в стиле Old Money. Спокойная современная база на каждый день.",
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

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToUtf8(b64) {
  const clean = (b64 || "").replace(/\s+/g, "");
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function loadSavedToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function saveToken(token) {
  try {
    if (token && token.trim()) window.localStorage.setItem(TOKEN_STORAGE_KEY, token.trim());
    else window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {}
}

function loadDraftState() {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.dirty && Array.isArray(parsed.perfumes)) return parsed;
  } catch {}
  return null;
}

const DEFAULT_SITE_CONTENT = {
  showDiscoverySet: false,
  heroKicker: "ЧЕЛЯБИНСК · ПР. ЛЕНИНА, 19 · С 2018 ГОДА",
  heroTitle: "Нишевый парфюм на распив в Челябинске",
  heroLead: "Оригинальные ароматы от 3 мл, чтобы спокойно примерить композицию на коже перед покупкой флакона.",
  fact1Title: "Только оригиналы",
  fact1Text: "Более 146 ароматов в наличии и на предраспиве",
  fact2Title: "Отливанты 3, 5 и 10 мл",
  fact2Text: "Стеклянный атомайзер включён, удобные форматы на пробу",
  fact3Title: "Оплата Долями от 2 000 ₽",
  fact3Text: "На распивы, предраспивы и целые флаконы",
  catalogTitle: "Ароматы в наличии",
  catalogLead: "Ищите по бренду, названию или ноте. Переключайте объём на карточке или сразу для всего каталога — стоимость пересчитается мгновенно.",
  catalogShowroomNote: "в шоуруме более 146 позиций",
  showroomTitle: "Познакомиться с ароматами вживую",
  showroomAddress: "Челябинск, проспект Ленина, 19, офис 5, 1 этаж",
  showroomNote: "Вход со стороны проспекта Ленина, ориентир — вывеска «Тур Сервис». Можно спокойно протестировать ароматы на блоттерах и коже перед покупкой.",
  hours1Label: "Вторник — пятница",
  hours1Value: "12:30 – 19:00",
  hours2Label: "Суббота — воскресенье",
  hours2Value: "12:00 – 17:00",
  hours3Label: "Понедельник",
  hours3Value: "Выходной",
  paymentTitle: "Оплата Долями от 2 000 ₽",
  paymentText: "Действует на полноразмерные флаконы, распивы и предраспивы. Напишите «Оплачу Долями» — пришлём ссылку.",
  deliveryTitle: "Доставка по Челябинску и России",
  deliveryText: "Самовывоз из офиса, Яндекс Доставка по городу, отправка по России через СДЭК, 5Post, Ozon и Wildberries.",
  contactPhone: "+7 (952) 521-71-46",
  contactName: "Зарицкая Марина Германовна",
  vkLink: "https://vk.me/raspiv_parfum74",
  vkGroupLink: "https://vk.com/raspiv_parfum74",
  tgLink: "https://t.me/+zQjS1oLevptmY2Ri",
  maxLink: MAX_CHAT_URL,
  footerDesc: "Оригинальная нишевая и люксовая парфюмерия на распив в Челябинске. Работаем с 2018 года."
};

function mergeSiteContent(raw) {
  return { ...DEFAULT_SITE_CONTENT, ...(raw && typeof raw === "object" ? raw : {}) };
}

function saveDraftState(list, content, dirty) {
  try {
    if (!dirty) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ dirty: true, updatedAt: new Date().toISOString(), perfumes: list, siteContent: content })
    );
  } catch {}
}

function loadPublishedCache() {
  try {
    const raw = window.localStorage.getItem(PUB_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.perfumes) || !parsed.updatedAt) return null;
    const ageMs = Date.now() - Date.parse(parsed.updatedAt);
    if (!Number.isFinite(ageMs) || ageMs > 5 * 60 * 1000) {
      window.localStorage.removeItem(PUB_CACHE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function savePublishedCache(updatedAt, list, content) {
  try {
    window.localStorage.setItem(PUB_CACHE_KEY, JSON.stringify({ updatedAt, perfumes: list, siteContent: content }));
  } catch {}
}

function clearPublishedCache() {
  try {
    window.localStorage.removeItem(PUB_CACHE_KEY);
  } catch {}
}

try {
  window.localStorage.removeItem(LEGACY_STORAGE_KEY);
} catch {}

let hasUnsavedChanges = false;
let lastPublishedAt = null;
let serverPerfumesSnapshot = structuredClone(DEFAULT_PERFUMES);
let serverSiteContentSnapshot = mergeSiteContent(null);

function loadInitialState() {
  const draft = loadDraftState();
  if (draft) {
    hasUnsavedChanges = true;
    return {
      perfumes: draft.perfumes,
      siteContent: mergeSiteContent(draft.siteContent)
    };
  }
  const pubCache = loadPublishedCache();
  if (pubCache) {
    lastPublishedAt = pubCache.updatedAt;
    serverPerfumesSnapshot = structuredClone(pubCache.perfumes);
    serverSiteContentSnapshot = mergeSiteContent(pubCache.siteContent);
    return {
      perfumes: structuredClone(pubCache.perfumes),
      siteContent: mergeSiteContent(pubCache.siteContent)
    };
  }
  return {
    perfumes: structuredClone(DEFAULT_PERFUMES),
    siteContent: mergeSiteContent(null)
  };
}

const initialState = loadInitialState();
let perfumes = initialState.perfumes;
let siteContent = initialState.siteContent;

function markCatalogDirty() {
  hasUnsavedChanges = true;
  saveDraftState(perfumes, siteContent, true);
  updatePublishBarUi();
}

async function verifyPublishToken(rawToken) {
  const token = (rawToken || "").trim();
  if (!token) return { ok: false, error: "Введите личный ключ доступа" };
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json"
      }
    });
    if (res.status === 401 || res.status === 403 || res.status === 404) {
      return { ok: false, error: "Ключ не подошёл или истёк срок действия" };
    }
    if (!res.ok) {
      return { ok: false, error: `Ошибка проверки ключа (${res.status})` };
    }
    const repo = await res.json();
    if (!repo?.permissions || repo.permissions.push !== true) {
      return { ok: false, error: "У этого ключа нет прав на публикацию изменений" };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Нет связи с сервером публикации, проверьте интернет" };
  }
}

async function fetchCatalogFromGitHubApi(rawToken) {
  const token = (rawToken || "").trim();
  if (!token) return null;
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${CATALOG_FILE}?t=${Date.now()}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json"
        },
        cache: "no-store"
      }
    );
    if (!res.ok) return null;
    const meta = await res.json();
    if (!meta?.content) return null;
    const parsed = JSON.parse(base64ToUtf8(meta.content));
    if (parsed && Array.isArray(parsed.perfumes)) {
      return {
        perfumes: parsed.perfumes,
        siteContent: mergeSiteContent(parsed.siteContent),
        updatedAt: parsed.updatedAt || null
      };
    }
  } catch {}
  return null;
}

async function uploadPhotoToGitHub(token, repoPath, dataUrl) {
  const match = /^data:image\/[a-zA-Z0-9.+-]+;base64,(.+)$/.exec(dataUrl || "");
  if (!match) return { ok: false, error: "Неверный формат загруженного фото" };
  const base64Body = match[1];
  const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  let sha;
  const getRes = await fetch(`${apiUrl}?t=${Date.now()}`, { headers, cache: "no-store" });
  if (getRes.ok) {
    const meta = await getRes.json();
    sha = meta?.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: `Загрузка фото аромата: ${repoPath}`,
      content: base64Body,
      ...(sha ? { sha } : {})
    })
  });
  if (!putRes.ok) {
    const err = await putRes.json().catch(() => ({}));
    return { ok: false, error: err?.message || `Ошибка загрузки фото (${putRes.status})` };
  }
  return { ok: true, publicPath: `./${repoPath}` };
}

async function publishCatalogToGitHub(rawToken, list, contentObj, onProgress) {
  const token = (rawToken || "").trim();
  if (!token) return { ok: false, error: "Нет активного ключа доступа" };

  const cleanList = structuredClone(list);
  const cleanContent = mergeSiteContent(contentObj);
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  try {
    for (let i = 0; i < cleanList.length; i += 1) {
      const item = cleanList[i];
      if (typeof item.img === "string" && item.img.startsWith("data:image/")) {
        if (onProgress) onProgress(`Загрузка фото: ${item.brand} ${item.name}...`);
        const safeId = String(item.id || `item-${Date.now()}-${i}`).replace(/[^a-zA-Z0-9_-]/g, "");
        const repoPath = `assets/uploads/${safeId}.jpg`;
        const up = await uploadPhotoToGitHub(token, repoPath, item.img);
        if (!up.ok) return up;
        item.img = up.publicPath;
      }
    }

    if (onProgress) onProgress("Сохранение каталога и текстов на сервер...");
    const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${CATALOG_FILE}`;
    const updatedAt = new Date().toISOString();
    const payload = {
      version: 2,
      updatedAt,
      siteContent: cleanContent,
      perfumes: cleanList
    };
    const encoded = utf8ToBase64(JSON.stringify(payload, null, 2));

    for (let attempt = 0; attempt < 2; attempt += 1) {
      let sha;
      const getRes = await fetch(`${apiUrl}?t=${Date.now()}`, { headers, cache: "no-store" });
      if (getRes.ok) {
        const meta = await getRes.json();
        sha = meta?.sha;
      }
      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          message: `Обновление сайта через Кабинет (${new Date().toLocaleString("ru-RU")})`,
          content: encoded,
          ...(sha ? { sha } : {})
        })
      });
      if (putRes.status === 409 && attempt === 0) continue;
      if (!putRes.ok) {
        const err = await putRes.json().catch(() => ({}));
        return { ok: false, error: err?.message || `Ошибка публикации (${putRes.status})` };
      }
      return { ok: true, updatedAt, perfumes: cleanList, siteContent: cleanContent };
    }
    return { ok: false, error: "Конфликт версий при сохранении, попробуйте ещё раз" };
  } catch {
    return { ok: false, error: "Сбой сети при публикации, проверьте интернет" };
  }
}

async function initRemoteCatalog() {
  try {
    const res = await fetch(`./${CATALOG_FILE}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const remote = await res.json();
    if (!remote || !Array.isArray(remote.perfumes)) return;

    const pubCache = loadPublishedCache();
    if (pubCache) {
      const remoteTs = Date.parse(remote.updatedAt || "");
      const cacheTs = Date.parse(pubCache.updatedAt || "");
      if (Number.isFinite(remoteTs) && Number.isFinite(cacheTs) && remoteTs >= cacheTs) {
        clearPublishedCache();
      } else {
        return; // keep just-published data until GitHub Pages finishes CDN refresh
      }
    }

    serverPerfumesSnapshot = structuredClone(remote.perfumes);
    serverSiteContentSnapshot = mergeSiteContent(remote.siteContent);
    lastPublishedAt = remote.updatedAt || null;

    if (!hasUnsavedChanges) {
      perfumes = structuredClone(remote.perfumes);
      siteContent = mergeSiteContent(remote.siteContent);
      perfumes.forEach((p) => {
        if (!selectedVols.has(p.id)) selectedVols.set(p.id, globalMl);
      });
      applySiteContent();
      renderCatalog();
      if (adminUnlocked) {
        renderAdminList();
        renderAdminTextsForm();
      }
    }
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
const bagMaxLink = document.getElementById("bag-max-link");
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

const privacyTrigger = document.getElementById("privacy-trigger");
const privacyModal = document.getElementById("privacy-modal");
const privacyClose = document.getElementById("privacy-close");

const adminModal = document.getElementById("admin-modal");
const adminClose = document.getElementById("admin-close");
const adminLogoutBtn = document.getElementById("admin-logout-btn");
const adminLoginView = document.getElementById("admin-login-view");
const adminWorkspace = document.getElementById("admin-workspace");
const adminPinForm = document.getElementById("admin-pin-form");
const adminPinInput = document.getElementById("admin-pin-input");
const adminLoginSubmit = document.getElementById("admin-login-submit");
const adminPinError = document.getElementById("admin-pin-error");
const adminPublishBar = document.getElementById("admin-publish-bar");
const adminPubTitle = document.getElementById("admin-pub-title");
const adminPubSub = document.getElementById("admin-pub-sub");
const adminPublishBtn = document.getElementById("admin-publish-btn");
const adminDiscardBtn = document.getElementById("admin-discard-btn");
const adminPubFeedback = document.getElementById("admin-pub-feedback");
const adminTabBtns = Array.from(document.querySelectorAll("[data-admin-tab]"));
const adminTabAddBtn = document.getElementById("admin-tab-add-btn");
const adminPaneList = document.getElementById("admin-pane-list");
const adminPaneAdd = document.getElementById("admin-pane-add");
const adminPaneTexts = document.getElementById("admin-pane-texts");
const adminTextsForm = document.getElementById("admin-texts-form");
const adminTotalCount = document.getElementById("admin-total-count");
const adminSearch = document.getElementById("admin-search");
const adminListBody = document.getElementById("admin-list-body");
const adminExportBtn = document.getElementById("admin-export-json");
const adminImportInput = document.getElementById("admin-import-json");
const adminAddForm = document.getElementById("admin-add-form");
const addEditIdInput = document.getElementById("add-edit-id");
const adminEditBanner = document.getElementById("admin-edit-banner");
const adminEditLabel = document.getElementById("admin-edit-label");
const addCancelEditBtn = document.getElementById("add-cancel-edit");
const addSubmitBtn = document.getElementById("add-submit-btn");
const addTopsetWrap = document.getElementById("add-topset-wrap");
const addPhotoFile = document.getElementById("add-photo-file");
const addPhotoUrl = document.getElementById("add-photo-url");
const addPhotoPreview = document.getElementById("add-photo-preview");

const navSetLink = document.getElementById("nav-set-link");
const heroSecondaryBtn = document.getElementById("hero-secondary-btn");
const filterTopsetBtn = document.getElementById("filter-topset-btn");
const discoverySetSection = document.getElementById("discovery-set");
const showroomVkLink = document.getElementById("showroom-vk-link");
const showroomTgLink = document.getElementById("showroom-tg-link");
const footerPhoneLink = document.getElementById("footer-phone-link");
const footerVkLink = document.getElementById("footer-vk-link");
const footerTgLink = document.getElementById("footer-tg-link");
const footerMaxLink = document.getElementById("footer-max-link");
const footerAddressEl = document.getElementById("footer-address");
const footerHoursEl = document.getElementById("footer-hours");
const bagVkLink = document.getElementById("bag-vk-link");

function applySiteContent() {
  const c = mergeSiteContent(siteContent);
  document.querySelectorAll("[data-cms]").forEach((el) => {
    const key = el.getAttribute("data-cms");
    if (key && typeof c[key] === "string") {
      el.textContent = c[key];
    }
  });

  const showSet = Boolean(c.showDiscoverySet);
  if (discoverySetSection) discoverySetSection.hidden = !showSet;
  if (navSetLink) navSetLink.hidden = !showSet;
  if (filterTopsetBtn) filterTopsetBtn.hidden = !showSet;
  if (addTopsetWrap) addTopsetWrap.hidden = !showSet;
  if (heroSecondaryBtn) {
    heroSecondaryBtn.href = showSet ? "#discovery-set" : "#showroom";
    heroSecondaryBtn.textContent = showSet ? "Набор из 5 хитов" : "Шоурум и доставка";
  }
  if (!showSet && activeFilter === "topset") {
    activeFilter = "all";
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
  }

  const digits = String(c.contactPhone || "").replace(/[^\d+]/g, "");
  if (footerPhoneLink) {
    footerPhoneLink.href = digits ? `tel:${digits}` : "#showroom";
    footerPhoneLink.textContent = c.contactName ? `${c.contactPhone}, ${c.contactName}` : c.contactPhone;
  }
  if (showroomVkLink && c.vkLink) showroomVkLink.href = c.vkLink;
  if (bagVkLink && c.vkLink) bagVkLink.href = c.vkLink;
  if (footerVkLink && c.vkGroupLink) {
    footerVkLink.href = c.vkGroupLink;
    footerVkLink.textContent = c.vkGroupLink.replace(/^https?:\/\//i, "");
  }
  if (showroomTgLink && c.tgLink) showroomTgLink.href = c.tgLink;
  if (footerTgLink && c.tgLink) footerTgLink.href = c.tgLink;
  if (footerMaxLink && c.maxLink) footerMaxLink.href = c.maxLink;
  if (bagMaxLink && c.maxLink) bagMaxLink.href = c.maxLink;
  if (footerAddressEl) footerAddressEl.textContent = c.showroomAddress;
  if (footerHoursEl) {
    footerHoursEl.textContent = `${c.hours1Label}: ${c.hours1Value} · ${c.hours2Label}: ${c.hours2Value}`;
  }
  if (bagNote) {
    bagNote.textContent = `Скопируйте список и отправьте в сообщения ВКонтакте или в MAX (${c.contactPhone}).`;
  }
}

let activePubToken = loadSavedToken();
let authBusy = false;
let publishBusy = false;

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

  const showroomNote = (siteContent.catalogShowroomNote || "").trim();
  statusEl.textContent =
    list.length === perfumes.length
      ? showroomNote
        ? `Показано ${list.length} ароматов (${showroomNote})`
        : `Показано ${list.length} ароматов`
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
          ${siteContent.showDiscoverySet && p.inTopSet ? `<span class="product-tag">ТОПЫ</span>` : ""}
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

/* 6. Privacy Policy Modal & Hidden Owner Cabinet (#admin) with Live GitHub Publish */
function openPrivacyModal() {
  if (!privacyModal) return;
  privacyModal.classList.add("is-open");
  privacyModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePrivacyModal() {
  if (!privacyModal) return;
  privacyModal.classList.remove("is-open");
  privacyModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (privacyTrigger) privacyTrigger.addEventListener("click", openPrivacyModal);
if (privacyClose) privacyClose.addEventListener("click", closePrivacyModal);
if (privacyModal) {
  privacyModal.addEventListener("click", (e) => {
    if (e.target === privacyModal) closePrivacyModal();
  });
}

function setPubFeedback(msg, kind) {
  if (!adminPubFeedback) return;
  if (!msg) {
    adminPubFeedback.hidden = true;
    adminPubFeedback.textContent = "";
    adminPubFeedback.className = "admin-pub-feedback";
    return;
  }
  adminPubFeedback.hidden = false;
  adminPubFeedback.textContent = msg;
  adminPubFeedback.className = `admin-pub-feedback${kind === "ok" ? " is-ok" : kind === "err" ? " is-err" : ""}`;
}

function updatePublishBarUi() {
  if (!adminPublishBar) return;
  adminPublishBar.classList.toggle("is-dirty", hasUnsavedChanges);
  if (adminDiscardBtn) adminDiscardBtn.hidden = !hasUnsavedChanges;
  if (adminPublishBtn) {
    adminPublishBtn.disabled = publishBusy;
    adminPublishBtn.textContent = publishBusy
      ? "Публикация..."
      : hasUnsavedChanges
        ? "Опубликовать для всех"
        : "Опубликовать сейчас";
  }
  if (adminPubTitle && adminPubSub) {
    if (hasUnsavedChanges) {
      adminPubTitle.textContent = "Есть неопубликованные правки (черновик)";
      adminPubSub.textContent = "Нажмите «Опубликовать для всех», чтобы новые цены и ароматы увидели все клиенты.";
    } else {
      adminPubTitle.textContent = "Все изменения опубликованы на сайте";
      adminPubSub.textContent = lastPublishedAt
        ? `Последнее обновление: ${new Date(lastPublishedAt).toLocaleString("ru-RU")}`
        : "После правок нажмите «Опубликовать для всех», чтобы обновить сайт для всех клиентов.";
    }
  }
}

async function syncAdminFromGitHub() {
  if (!activePubToken || hasUnsavedChanges) return;
  const fresh = await fetchCatalogFromGitHubApi(activePubToken);
  if (fresh && Array.isArray(fresh.perfumes)) {
    serverPerfumesSnapshot = structuredClone(fresh.perfumes);
    serverSiteContentSnapshot = mergeSiteContent(fresh.siteContent);
    perfumes = structuredClone(fresh.perfumes);
    siteContent = mergeSiteContent(fresh.siteContent);
    lastPublishedAt = fresh.updatedAt || lastPublishedAt;
    perfumes.forEach((p) => {
      if (!selectedVols.has(p.id)) selectedVols.set(p.id, globalMl);
    });
    applySiteContent();
    renderCatalog();
    renderAdminList();
    renderAdminTextsForm();
    updatePublishBarUi();
  }
}

async function enterAdminWorkspace() {
  adminUnlocked = true;
  adminPinError.hidden = true;
  adminLoginView.hidden = true;
  adminWorkspace.hidden = false;
  if (adminLogoutBtn) adminLogoutBtn.hidden = false;
  renderAdminList();
  renderAdminTextsForm();
  updatePublishBarUi();
  await syncAdminFromGitHub();
}

async function openAdminModal() {
  adminModal.classList.add("is-open");
  adminModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  adminPinError.hidden = true;
  setPubFeedback("", "");

  if (adminUnlocked && activePubToken) {
    adminLoginView.hidden = true;
    adminWorkspace.hidden = false;
    if (adminLogoutBtn) adminLogoutBtn.hidden = false;
    renderAdminList();
    updatePublishBarUi();
    syncAdminFromGitHub();
    return;
  }

  if (activePubToken && !authBusy) {
    adminLoginView.hidden = false;
    adminWorkspace.hidden = true;
    adminPinInput.value = activePubToken;
    authBusy = true;
    if (adminLoginSubmit) {
      adminLoginSubmit.disabled = true;
      adminLoginSubmit.textContent = "Проверка ключа...";
    }
    const check = await verifyPublishToken(activePubToken);
    authBusy = false;
    if (adminLoginSubmit) {
      adminLoginSubmit.disabled = false;
      adminLoginSubmit.textContent = "Войти в кабинет";
    }
    if (check.ok) {
      await enterAdminWorkspace();
      return;
    }
    saveToken("");
    activePubToken = "";
    adminPinInput.value = "";
  }

  adminLoginView.hidden = false;
  adminWorkspace.hidden = true;
  if (adminLogoutBtn) adminLogoutBtn.hidden = true;
  adminPinInput.focus();
}

function clearAdminRouteUrl() {
  try {
    const url = new URL(window.location.href);
    let changed = false;
    if (url.hash === "#admin") {
      url.hash = "";
      changed = true;
    }
    if (url.searchParams.has("admin")) {
      url.searchParams.delete("admin");
      changed = true;
    }
    if (changed) {
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  } catch {}
}

function closeAdminModal() {
  adminModal.classList.remove("is-open");
  adminModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  clearAdminRouteUrl();
}

function checkAdminRoute() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (window.location.hash === "#admin" || params.get("admin") === "1") {
      openAdminModal();
    }
  } catch {}
}

window.addEventListener("hashchange", checkAdminRoute);
adminClose.addEventListener("click", closeAdminModal);
adminModal.addEventListener("click", (e) => { if (e.target === adminModal) closeAdminModal(); });

if (adminLogoutBtn) {
  adminLogoutBtn.addEventListener("click", () => {
    saveToken("");
    activePubToken = "";
    adminUnlocked = false;
    adminPinInput.value = "";
    adminWorkspace.hidden = true;
    adminLoginView.hidden = false;
    adminLogoutBtn.hidden = true;
    setPubFeedback("", "");
    showToast("Вышли из кабинета на этом устройстве");
  });
}

adminPinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (authBusy) return;
  const candidate = adminPinInput.value.trim();
  adminPinError.hidden = true;
  authBusy = true;
  if (adminLoginSubmit) {
    adminLoginSubmit.disabled = true;
    adminLoginSubmit.textContent = "Проверка ключа...";
  }
  const check = await verifyPublishToken(candidate);
  authBusy = false;
  if (adminLoginSubmit) {
    adminLoginSubmit.disabled = false;
    adminLoginSubmit.textContent = "Войти в кабинет";
  }

  if (check.ok) {
    activePubToken = candidate;
    saveToken(candidate);
    await enterAdminWorkspace();
    showToast("Вход в кабинет выполнен");
  } else {
    adminPinError.textContent = check.error || "Ключ не подошёл";
    adminPinError.hidden = false;
  }
});

if (adminPublishBtn) {
  adminPublishBtn.addEventListener("click", async () => {
    if (publishBusy) return;
    if (!activePubToken) {
      setPubFeedback("Сессия истекла, войдите в кабинет повторно.", "err");
      return;
    }
    publishBusy = true;
    updatePublishBarUi();
    setPubFeedback("Подготовка публикации...", "");

    const res = await publishCatalogToGitHub(activePubToken, perfumes, siteContent, (stepMsg) => {
      setPubFeedback(stepMsg, "");
    });

    publishBusy = false;
    if (res.ok) {
      perfumes = structuredClone(res.perfumes);
      siteContent = mergeSiteContent(res.siteContent);
      serverPerfumesSnapshot = structuredClone(res.perfumes);
      serverSiteContentSnapshot = mergeSiteContent(res.siteContent);
      lastPublishedAt = res.updatedAt;
      hasUnsavedChanges = false;
      saveDraftState(perfumes, siteContent, false);
      savePublishedCache(res.updatedAt, perfumes, siteContent);
      applySiteContent();
      renderAdminList();
      renderAdminTextsForm();
      renderCatalog();
      updatePublishBarUi();
      setPubFeedback("Опубликовано! Все клиенты увидят обновлённый сайт через 30–60 секунд.", "ok");
      showToast("Изменения опубликованы на сайт");
    } else {
      updatePublishBarUi();
      setPubFeedback(res.error || "Не удалось опубликовать изменения", "err");
    }
  });
}

if (adminDiscardBtn) {
  adminDiscardBtn.addEventListener("click", async () => {
    if (!window.confirm("Отменить неопубликованные правки и вернуть текущую версию сайта?")) return;
    hasUnsavedChanges = false;
    saveDraftState(perfumes, siteContent, false);
    perfumes = structuredClone(serverPerfumesSnapshot);
    siteContent = mergeSiteContent(serverSiteContentSnapshot);
    perfumes.forEach((p) => selectedVols.set(p.id, globalMl));
    resetAddEditForm();
    applySiteContent();
    renderAdminList();
    renderAdminTextsForm();
    renderCatalog();
    updatePublishBarUi();
    setPubFeedback("", "");
    showToast("Черновик отменён, показана текущая версия сайта");
    await syncAdminFromGitHub();
  });
}

function switchAdminTab(tabName) {
  adminTabBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.adminTab === tabName));
  adminPaneList.hidden = tabName !== "list";
  adminPaneAdd.hidden = tabName !== "add";
  if (adminPaneTexts) adminPaneTexts.hidden = tabName !== "texts";
  if (tabName === "texts") renderAdminTextsForm();
}

adminTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.adminTab === "add" && !addEditIdInput?.value) {
      resetAddEditForm();
    }
    switchAdminTab(btn.dataset.adminTab);
  });
});

function renderAdminTextsForm() {
  if (!adminTextsForm) return;
  const c = mergeSiteContent(siteContent);
  adminTextsForm.querySelectorAll("[data-site-field]").forEach((el) => {
    const key = el.getAttribute("data-site-field");
    if (key) el.value = c[key] ?? "";
  });
  adminTextsForm.querySelectorAll("[data-site-bool]").forEach((el) => {
    const key = el.getAttribute("data-site-bool");
    if (key) el.checked = Boolean(c[key]);
  });
}

if (adminTextsForm) {
  adminTextsForm.addEventListener("input", (e) => {
    const field = e.target.closest("[data-site-field]");
    if (!field) return;
    const key = field.getAttribute("data-site-field");
    if (!key) return;
    siteContent[key] = field.value;
    applySiteContent();
    renderCatalog();
    markCatalogDirty();
  });

  adminTextsForm.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-site-bool]");
    if (!cb) return;
    const key = cb.getAttribute("data-site-bool");
    if (!key) return;
    siteContent[key] = cb.checked;
    applySiteContent();
    renderCatalog();
    markCatalogDirty();
  });
}

function resetAddEditForm() {
  if (addEditIdInput) addEditIdInput.value = "";
  if (adminEditBanner) adminEditBanner.hidden = true;
  if (adminEditLabel) adminEditLabel.textContent = "";
  if (addSubmitBtn) addSubmitBtn.textContent = "Добавить в список";
  if (adminTabAddBtn) adminTabAddBtn.textContent = "+ Добавить аромат";
  adminAddForm.reset();
  pendingUploadedPhotoDataUrl = "";
  addPhotoPreview.src = "./assets/editorial/decant_set.jpg";
}

function openEditPerfume(id) {
  const p = perfumes.find((it) => it.id === id);
  if (!p) return;
  if (addEditIdInput) addEditIdInput.value = p.id;
  if (adminEditBanner) adminEditBanner.hidden = false;
  if (adminEditLabel) adminEditLabel.textContent = `${p.brand} ${p.name}`;
  if (addSubmitBtn) addSubmitBtn.textContent = "Сохранить изменения";
  if (adminTabAddBtn) adminTabAddBtn.textContent = "Редактирование";

  document.getElementById("add-brand").value = p.brand || "";
  document.getElementById("add-name").value = p.name || "";
  document.getElementById("add-gender").value = p.gender || "unisex";
  document.getElementById("add-price").value = p.pricePerMl ?? "";
  document.getElementById("add-family").value = p.family || "";
  document.getElementById("add-notes").value = p.notesShort || "";
  document.getElementById("add-top").value = p.pyramid?.top || "";
  document.getElementById("add-heart").value = p.pyramid?.heart === "—" ? "" : (p.pyramid?.heart || "");
  document.getElementById("add-base").value = p.pyramid?.base === "—" ? "" : (p.pyramid?.base || "");
  document.getElementById("add-desc").value = p.desc || "";
  document.getElementById("add-topset").checked = Boolean(p.inTopSet);
  addPhotoFile.value = "";
  pendingUploadedPhotoDataUrl = "";
  addPhotoUrl.value = p.img && /^https?:\/\//i.test(p.img) ? p.img : "";
  addPhotoPreview.src = p.img || "./assets/editorial/decant_set.jpg";

  switchAdminTab("add");
}

if (addCancelEditBtn) {
  addCancelEditBtn.addEventListener("click", () => {
    resetAddEditForm();
    switchAdminTab("list");
  });
}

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
          <div class="row-actions">
            <button class="row-edit-btn" type="button" data-admin-edit="${p.id}">Изменить</button>
            <button class="row-del-btn" type="button" data-admin-del="${p.id}">Удалить</button>
          </div>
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
  markCatalogDirty();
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
  markCatalogDirty();
  renderAdminList();
  renderCatalog();
  showToast(p.inStock ? `${p.brand} ${p.name} снова в каталоге` : `${p.brand} ${p.name} скрыт из наличия`);
});

adminListBody.addEventListener("click", (e) => {
  const edit = e.target.closest("[data-admin-edit]");
  if (edit) {
    openEditPerfume(edit.dataset.adminEdit);
    return;
  }
  const del = e.target.closest("[data-admin-del]");
  if (!del) return;
  const id = del.dataset.adminDel;
  const idx = perfumes.findIndex((it) => it.id === id);
  if (idx >= 0) {
    const target = perfumes[idx];
    if (!window.confirm(`Удалить «${target.brand} ${target.name}» из каталога?`)) return;
    const removed = perfumes.splice(idx, 1)[0];
    markCatalogDirty();
    renderAdminList();
    renderCatalog();
    showToast(`Удалено: ${removed.brand} ${removed.name}`);
  }
});

adminExportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(perfumes, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "raspiv_parfum74_catalog.json";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("Резервная копия каталога сохранена");
});

adminImportInput.addEventListener("change", async () => {
  const file = adminImportInput.files && adminImportInput.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.perfumes) ? parsed.perfumes : null;
    if (list && list.length > 0 && list[0].brand && list[0].name) {
      perfumes = list;
      perfumes.forEach((p) => selectedVols.set(p.id, globalMl));
      markCatalogDirty();
      renderAdminList();
      renderCatalog();
      showToast(`Загружено ароматов: ${perfumes.length}. Нажмите «Опубликовать для всех»`);
    } else {
      showToast("Неверный формат JSON-файла");
    }
  } catch {
    showToast("Не удалось прочитать файл копии");
  }
  adminImportInput.value = "";
});

function compressImageToDataUrl(file, maxSide = 900, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve("");
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => resolve(typeof reader.result === "string" ? reader.result : "");
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(typeof reader.result === "string" ? reader.result : "");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

let pendingUploadedPhotoDataUrl = "";

addPhotoFile.addEventListener("change", async () => {
  pendingUploadedPhotoDataUrl = "";
  if (addPhotoFile.files && addPhotoFile.files[0]) {
    const dataUrl = await compressImageToDataUrl(addPhotoFile.files[0]);
    if (dataUrl) {
      pendingUploadedPhotoDataUrl = dataUrl;
      addPhotoPreview.src = dataUrl;
    }
  }
});

addPhotoUrl.addEventListener("input", () => {
  const u = addPhotoUrl.value.trim();
  if (u) addPhotoPreview.src = u;
  else if (pendingUploadedPhotoDataUrl) addPhotoPreview.src = pendingUploadedPhotoDataUrl;
  else addPhotoPreview.src = "./assets/editorial/decant_set.jpg";
});

adminAddForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = (addEditIdInput?.value || "").trim();
  const existing = editId ? perfumes.find((it) => it.id === editId) : null;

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

  let imgSrc = existing?.img || "./assets/editorial/decant_set.jpg";
  if (pendingUploadedPhotoDataUrl) {
    imgSrc = pendingUploadedPhotoDataUrl;
  } else if (addPhotoFile.files && addPhotoFile.files[0]) {
    const dataUrl = await compressImageToDataUrl(addPhotoFile.files[0]);
    if (dataUrl) imgSrc = dataUrl;
  } else if (addPhotoUrl.value.trim()) {
    imgSrc = addPhotoUrl.value.trim();
  }

  const genderLabels = { unisex: "Унисекс, ниша", women: "Женский, ниша", men: "Мужской, ниша" };
  const itemData = {
    id: existing ? existing.id : `custom-${Date.now()}`,
    brand,
    name,
    gender,
    genderLabel: genderLabels[gender] || "Унисекс, ниша",
    family,
    pricePerMl: priceRaw > 0 ? Math.round(priceRaw) : null,
    inStock: existing ? existing.inStock : true,
    inTopSet,
    img: imgSrc,
    notesShort,
    desc,
    pyramid: { top, heart, base },
    tags: `${brand} ${name} ${family} ${notesShort}`.toLowerCase()
  };

  if (existing) {
    Object.assign(existing, itemData);
  } else {
    perfumes.unshift(itemData);
    selectedVols.set(itemData.id, globalMl);
  }

  markCatalogDirty();
  resetAddEditForm();
  renderAdminList();
  renderCatalog();
  switchAdminTab("list");
  showToast(existing ? `Обновлён: ${brand} ${name}. Нажмите «Опубликовать для всех»` : `Добавлен: ${brand} ${name}. Нажмите «Опубликовать для всех»`);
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
    bagItemsEl.innerHTML = `<p class="bag-empty">Заказ пока пуст. Выберите любой аромат в каталоге.</p>`;
    bagTotalEl.textContent = "0\u00A0₽";
    if (bagMaxLink) bagMaxLink.href = siteContent.maxLink || MAX_CHAT_URL;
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
  if (bagMaxLink) bagMaxLink.href = siteContent.maxLink || MAX_CHAT_URL;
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
    bagNote.textContent = "Заказ скопирован — вставьте сообщение в диалог ВКонтакте или в MAX (+7 952 521-71-46).";
    showToast("Заказ скопирован");
  } catch {
    bagNote.textContent = "Не удалось скопировать автоматически — напишите нам в ВК или в MAX (+7 952 521-71-46).";
  }
});

if (bagMaxLink) {
  bagMaxLink.addEventListener("click", () => {
    try {
      navigator.clipboard?.writeText(buildOrderBrief());
    } catch {}
    showToast("Заказ скопирован — отправьте в MAX (+7 952 521-71-46)");
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modalEl.classList.contains("is-open")) closeFragranceModal();
    if (bagDrawer.classList.contains("is-open")) closeBag();
    if (adminModal.classList.contains("is-open")) closeAdminModal();
    if (privacyModal && privacyModal.classList.contains("is-open")) closePrivacyModal();
  }
});

applySiteContent();
renderCatalog();
renderBag();
initRemoteCatalog();
checkAdminRoute();
