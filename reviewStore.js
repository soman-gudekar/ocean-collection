(() => {
  const STORAGE_KEY = "oceanCollection.productReviews.v1";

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
    const obj = safeParse(raw, {});
    return obj && typeof obj === "object" ? obj : {};
  }

  function writeAll(map) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  function normalizeProductKey(name) {
    return String(name || "").trim().toLowerCase();
  }

  function addReview(productName, review) {
    const key = normalizeProductKey(productName);
    if (!key) throw new Error("Product name is required for review.");

    const all = readAll();
    const list = Array.isArray(all[key]) ? all[key] : [];

    const entry = {
      id: "r_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16),
      user: String(review?.user || "").trim() || "Anonymous",
      rating: Math.max(1, Math.min(5, Number(review?.rating) || 5)),
      text: String(review?.text || "").trim(),
      createdAt: Date.now(),
      productName: String(productName || "").trim(),
    };

    list.unshift(entry);
    all[key] = list;
    writeAll(all);
    return entry;
  }

  function getReviews(productName) {
    const key = normalizeProductKey(productName);
    const all = readAll();
    const list = all[key];
    return Array.isArray(list) ? list : [];
  }

  function getAllReviews() {
    const all = readAll();
    const out = [];
    for (const [key, list] of Object.entries(all)) {
      if (!Array.isArray(list)) continue;
      for (const r of list) {
        out.push({
          ...r,
          productKey: key,
        });
      }
    }
    // newest first
    out.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    return out;
  }

  window.ReviewStore = {
    STORAGE_KEY,
    addReview,
    getReviews,
    normalizeProductKey,
    getAllReviews,
  };
})();

