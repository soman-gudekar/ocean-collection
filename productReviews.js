(() => {
  if (!window.ReviewStore) return;

  function createReviewSection(productName) {
    const wrapper = document.createElement("div");
    wrapper.className = "review-section";

    const title = document.createElement("div");
    title.className = "review-section-title";
    title.textContent = "Reviews";

    const list = document.createElement("div");
    list.className = "review-list";

    const form = document.createElement("form");
    form.className = "review-form";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Your name (optional)";

    const ratingSelect = document.createElement("select");
    for (let i = 5; i >= 1; i--) {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = i + " ★";
      ratingSelect.appendChild(opt);
    }

    const textInput = document.createElement("textarea");
    textInput.rows = 2;
    textInput.placeholder = "Write your review...";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Submit Review";
    submitBtn.className = "btn primary";

    form.appendChild(nameInput);
    form.appendChild(ratingSelect);
    form.appendChild(textInput);
    form.appendChild(submitBtn);

    wrapper.appendChild(title);
    wrapper.appendChild(list);
    wrapper.appendChild(form);

    function render() {
      const reviews = window.ReviewStore.getReviews(productName);
      if (!reviews.length) {
        list.innerHTML = '<div class="review-empty">No reviews yet. Be the first!</div>';
        return;
      }

      list.innerHTML = reviews
        .map((r) => {
          const stars = "★".repeat(r.rating || 5);
          const user = r.user || "Anonymous";
          const text = r.text || "";
          return `
            <div class="review-item">
              <div class="review-header">
                <span class="review-user">${user}</span>
                <span class="review-stars">${stars}</span>
              </div>
              <div class="review-text">${text}</div>
            </div>
          `;
        })
        .join("");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput.value;
      const rating = ratingSelect.value;
      const text = textInput.value;
      if (!text.trim()) {
        alert("Please write something in your review.");
        return;
      }
      window.ReviewStore.addReview(productName, { user: name, rating, text });
      textInput.value = "";
      render();
    });

    render();
    return wrapper;
  }

  function enhanceProducts() {
    const productEls = document.querySelectorAll(".products .product");
    productEls.forEach((el) => {
      if (el.dataset.hasReviews === "1") return;
      const titleEl = el.querySelector("h3, h4");
      if (!titleEl) return;
      const name = titleEl.textContent.trim();
      if (!name) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Reviews";
      btn.className = "btn review-toggle-btn";

      const btnContainer = el;
      btnContainer.appendChild(btn);

      let section = null;
      btn.addEventListener("click", () => {
        if (!section) {
          section = createReviewSection(name);
          el.appendChild(section);
        } else {
          section.classList.toggle("open");
        }
      });

      el.dataset.hasReviews = "1";
    });
  }

  function renderAllReviewsSection() {
    if (!window.ReviewStore || !window.ReviewStore.getAllReviews) return;
    const all = window.ReviewStore.getAllReviews();

    const container = document.createElement("section");
    container.className = "all-reviews-section";

    const title = document.createElement("h2");
    title.textContent = "What customers are saying";
    container.appendChild(title);

    if (!all.length) {
      const empty = document.createElement("div");
      empty.className = "all-review-empty";
      empty.textContent = "No reviews yet. Be the first to share your experience.";
      container.appendChild(empty);
    } else {
      const grid = document.createElement("div");
      grid.className = "all-reviews-grid";

      all.slice(0, 20).forEach((r) => {
        const card = document.createElement("div");
        card.className = "all-review-card";

        const header = document.createElement("div");
        header.className = "all-review-header";

        const product = document.createElement("div");
        product.className = "all-review-product";
        product.textContent = (r.productName || "Product").toString();

        const stars = document.createElement("div");
        stars.className = "all-review-stars";
        stars.textContent = "★".repeat(r.rating || 5);

        header.appendChild(product);
        header.appendChild(stars);

        const meta = document.createElement("div");
        meta.className = "all-review-meta";
        meta.textContent = r.user || "Anonymous";

        const body = document.createElement("div");
        body.className = "all-review-text";
        body.textContent = r.text || "";

        card.appendChild(header);
        card.appendChild(meta);
        card.appendChild(body);
        grid.appendChild(card);
      });

      container.appendChild(grid);
    }

    // Insert above footer if present, else at end of body.
    const footer = document.querySelector("footer, .footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(container, footer);
    } else {
      document.body.appendChild(container);
    }
  }

  function init() {
    enhanceProducts();
    renderAllReviewsSection();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

