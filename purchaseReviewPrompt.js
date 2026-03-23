(() => {
  if (!window.ReviewStore) return;

  function buildPopup(productName) {
    const backdrop = document.createElement("div");
    backdrop.className = "review-popup-backdrop";

    const card = document.createElement("div");
    card.className = "review-popup-card";

    const title = document.createElement("h2");
    title.textContent = "How was your purchase?";

    const subtitle = document.createElement("p");
    subtitle.className = "review-popup-sub";
    subtitle.textContent = "Share a quick review for \"" + productName + "\" (optional).";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Your name (optional)";

    const ratingSelect = document.createElement("select");
    ratingSelect.className = "review-popup-rating";
    for (let i = 5; i >= 1; i--) {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = i + " ★";
      ratingSelect.appendChild(opt);
    }

    const textArea = document.createElement("textarea");
    textArea.rows = 3;
    textArea.placeholder = "Write your experience...";

    const actions = document.createElement("div");
    actions.className = "review-popup-actions";

    const submitBtn = document.createElement("button");
    submitBtn.type = "button";
    submitBtn.className = "btn primary";
    submitBtn.textContent = "Submit Review";

    const skipBtn = document.createElement("button");
    skipBtn.type = "button";
    skipBtn.className = "btn";
    skipBtn.textContent = "Skip";

    actions.appendChild(submitBtn);
    actions.appendChild(skipBtn);

    card.appendChild(title);
    card.appendChild(subtitle);
    card.appendChild(nameInput);
    card.appendChild(ratingSelect);
    card.appendChild(textArea);
    card.appendChild(actions);

    backdrop.appendChild(card);

    function close() {
      backdrop.remove();
    }

    submitBtn.addEventListener("click", () => {
      const text = textArea.value.trim();
      if (!text) {
        // Optional review: allow empty -> just close.
        close();
        return;
      }
      window.ReviewStore.addReview(productName, {
        user: nameInput.value,
        rating: ratingSelect.value,
        text,
      });
      close();
    });

    skipBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    return backdrop;
  }

  function initPurchasePopup() {
    const raw = localStorage.getItem("lastPurchaseItems");
    if (!raw) return;
    let items;
    try {
      items = JSON.parse(raw);
    } catch {
      items = null;
    }
    if (!Array.isArray(items) || !items.length) {
      localStorage.removeItem("lastPurchaseItems");
      return;
    }

    const first = items[0];
    const productName = (first && first.name) ? String(first.name).trim() : "";
    if (!productName) {
      localStorage.removeItem("lastPurchaseItems");
      return;
    }

    const popup = buildPopup(productName);
    document.body.appendChild(popup);

    // Only show once for this purchase.
    localStorage.removeItem("lastPurchaseItems");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPurchasePopup);
  } else {
    initPurchasePopup();
  }
})();

