(() => {
  function formatRupees(price) {
    const n = Number(price);
    if (!Number.isFinite(n)) return "₹0";
    return "₹" + Math.round(n).toString();
  }

  function createProductCard(product) {
    const card = document.createElement("div");
    card.className = "product";

    const img = document.createElement("img");
    img.alt = product?.name || "Product image";
    if (product?.image) img.src = product.image;

    const title = document.createElement("h3");
    title.textContent = product?.name || "";

    const price = document.createElement("p");
    price.textContent = formatRupees(product?.price);

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add To Cart";
    addBtn.addEventListener("click", () => {
      if (typeof window.addToCart === "function") {
        window.addToCart(product.name, Number(product.price) || 0);
      }
    });

    const buyBtn = document.createElement("button");
    buyBtn.textContent = "Buy Now";
    buyBtn.addEventListener("click", () => {
      if (typeof window.buyNow === "function") {
        window.buyNow(product.name, Number(product.price) || 0);
      }
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(addBtn);
    card.appendChild(buyBtn);
    return card;
  }

  function inject() {
    if (!window.ProductStore) return;

    const container =
      document.querySelector(".products[data-category]") ||
      document.querySelector(".products");
    if (!container) return;

    const category = container.getAttribute("data-category") || "";
    const items = category
      ? window.ProductStore.getProductsByCategory(category)
      : window.ProductStore.getAllProducts();

    // Append after existing static products.
    for (const p of items) {
      container.appendChild(createProductCard(p));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();

