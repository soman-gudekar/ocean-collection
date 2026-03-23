(() => {
  if (!window.AdminAuth) {
    alert("AdminAuth not found. Make sure adminAuth.js is loaded.");
    return;
  }

  // Redirect to login if not authenticated.
  if (!window.AdminAuth.requireAdmin()) return;

  const form = document.getElementById("adminAddForm");
  const categoryEl = document.getElementById("category");
  const nameEl = document.getElementById("name");
  const priceEl = document.getElementById("price");
  const imageEl = document.getElementById("image");
  const previewImg = document.getElementById("previewImg");
  const tableBody = document.getElementById("adminTableBody");
  const clearBtn = document.getElementById("clearBtn");
  const clearAllBtn = document.getElementById("clearAllBtn");
  const logoutBtn = document.getElementById("adminLogoutBtn");

  if (!window.ProductStore) {
    alert("ProductStore not found. Make sure productStore.js is loaded.");
    return;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatCategory(c) {
    const cc = window.ProductStore.normalizeCategory(c);
    if (cc === "perfume") return "Perfume";
    if (cc === "attar") return "Attar";
    if (cc === "rollon") return "Attar Roll-on";
    if (cc === "wax") return "Wax Attar";
    if (cc === "bestseller") return "Best Seller Perfume";
    return cc;
  }

  function formatRupees(price) {
    const n = Number(price);
    if (!Number.isFinite(n)) return "₹0";
    return "₹" + Math.round(n);
  }

  function updatePreview() {
    const path = imageEl.value.trim();
    previewImg.src = path || "";
  }

  function clearForm() {
    nameEl.value = "";
    priceEl.value = "";
    imageEl.value = "";
    updatePreview();
    nameEl.focus();
  }

  function renderTable() {
    const items = window.ProductStore.getAllProducts();

    if (!items.length) {
      tableBody.innerHTML =
        '<tr><td colspan="5" class="muted">No admin products added yet.</td></tr>';
      return;
    }

    tableBody.innerHTML = items
      .map((p) => {
        const img = p.image ? escapeHtml(p.image) : "";
        return `
          <tr>
            <td>${escapeHtml(formatCategory(p.category))}</td>
            <td>${escapeHtml(p.name)}</td>
            <td>${escapeHtml(formatRupees(p.price))}</td>
            <td class="muted">${img}</td>
            <td><button class="btn danger" data-del="${escapeHtml(p.id)}" type="button">Delete</button></td>
          </tr>
        `;
      })
      .join("");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      window.ProductStore.addProduct({
        category: categoryEl.value,
        name: nameEl.value,
        price: priceEl.value,
        image: imageEl.value,
      });
      renderTable();
      clearForm();
      alert("Product added!");
    } catch (err) {
      alert(err?.message || "Failed to add product.");
    }
  });

  imageEl.addEventListener("input", updatePreview);
  clearBtn.addEventListener("click", clearForm);

  tableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-del]");
    if (!btn) return;
    const id = btn.getAttribute("data-del");
    const ok = window.confirm("Delete this product?");
    if (!ok) return;
    window.ProductStore.deleteProduct(id);
    renderTable();
  });

  clearAllBtn.addEventListener("click", () => {
    const ok = window.confirm("Clear ALL admin products from this browser?");
    if (!ok) return;
    localStorage.removeItem(window.ProductStore.STORAGE_KEY);
    renderTable();
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      window.AdminAuth.logout();
      window.location.href = "admin-login.html";
    });
  }

  updatePreview();
  renderTable();
})();

