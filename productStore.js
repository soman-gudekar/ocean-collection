// LocalStorage-backed product store for "Admin module" products.
// This is intentionally client-only to match the rest of the site.

(() => {
  const STORAGE_KEY = "oceanCollection.adminProducts.v1";
  const LEGACY_STORAGE_KEY = "adminProducts"; // older admin.html version

  function safeParse(json, fallback) {
    try {
      const parsed = JSON.parse(json);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function readAll() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const items = safeParse(raw, []);
    return Array.isArray(items) ? items : [];
  }

  function writeAll(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function normalizeCategory(category) {
    const c = String(category || "").trim().toLowerCase();
    const allowed = new Set(["perfume", "attar", "rollon", "wax", "bestseller"]);
    return allowed.has(c) ? c : "perfume";
  }

  function newId() {
    // Short, readable unique id.
    return "p_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);
  }

  function sanitizeName(name) {
    return String(name || "").trim();
  }

  function sanitizePrice(price) {
    const n = Number(price);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.round(n);
  }

  function sanitizeImagePath(path) {
    const p = String(path || "").trim();
    if (!p) return "";
    // Disallow absolute URLs to keep it local folder only.
    if (/^https?:\/\//i.test(p)) return "";
    return p;
  }

  // Migrate products previously stored by the older admin.html implementation
  // so they appear on category pages (new key: STORAGE_KEY).
  function migrateLegacyProductsIfNeeded() {
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!legacyRaw) return;

    // Only migrate if the new storage is empty.
    if (readAll().length > 0) return;

    const legacyItems = safeParse(legacyRaw, []);
    if (!Array.isArray(legacyItems) || legacyItems.length === 0) return;

    const migrated = legacyItems
      .map((p) => ({
        id: newId(),
        category: normalizeCategory(p?.category),
        name: sanitizeName(p?.name),
        price: sanitizePrice(p?.price),
        image: sanitizeImagePath(p?.image),
        createdAt: Date.now(),
      }))
      .filter((p) => p?.name);

    if (migrated.length === 0) return;

    writeAll(migrated);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  }

  migrateLegacyProductsIfNeeded();

  function addProduct(input) {
    const items = readAll();
    const product = {
      id: newId(),
      category: normalizeCategory(input?.category),
      name: sanitizeName(input?.name),
      price: sanitizePrice(input?.price),
      image: sanitizeImagePath(input?.image),
      createdAt: Date.now(),
    };

    if (!product.name) {
      throw new Error("Product name is required.");
    }

    items.unshift(product);
    writeAll(items);
    return product;
  }

  function deleteProduct(id) {
    const items = readAll();
    const next = items.filter((p) => p?.id !== id);
    writeAll(next);
    return next.length !== items.length;
  }

  function getProductsByCategory(category) {
    const c = normalizeCategory(category);
    return readAll().filter((p) => normalizeCategory(p?.category) === c);
  }

  function getAllProducts() {
    return readAll();
  }

  // Expose a small API for admin + pages.
  window.ProductStore = {
    STORAGE_KEY,
    addProduct,
    deleteProduct,
    getProductsByCategory,
    getAllProducts,
    normalizeCategory,
  };
})();

