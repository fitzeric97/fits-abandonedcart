/**
 * Fits storefront client.
 *
 * Wires up the [data-fits] save button on PDPs / cart. Talks to the
 * Fits backend through the Shopify App Proxy:
 *   /apps/fits/api/save
 *
 * Anonymous shoppers get a stable client token stored in localStorage
 * so we can attribute saves before they log in or check out.
 */
(function () {
  "use strict";

  const PROXY_BASE = "/apps/fits/api/save";
  const STORAGE_KEY = "fits.anonId";
  const SAVED_CACHE_KEY = "fits.savedVariantIds";

  function getAnonId() {
    try {
      let id = localStorage.getItem(STORAGE_KEY);
      if (!id) {
        id = "anon_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem(STORAGE_KEY, id);
      }
      return id;
    } catch (_) {
      // Cookies/localStorage disabled — fall back to a per-pageview id.
      return "anon_session_" + Math.random().toString(36).slice(2);
    }
  }

  function getCustomerKey(el) {
    const cid = el.dataset.customerId;
    if (cid && cid !== "") return String(cid);
    return getAnonId();
  }

  function readSavedSet() {
    try {
      const raw = localStorage.getItem(SAVED_CACHE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) { return new Set(); }
  }

  function writeSavedSet(set) {
    try {
      localStorage.setItem(SAVED_CACHE_KEY, JSON.stringify([...set]));
    } catch (_) {}
  }

  async function postSave(payload) {
    const res = await fetch(PROXY_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "same-origin",
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Fits save failed: ${res.status} ${body}`);
    }
    return res.json();
  }

  function paint(el, isSaved) {
    const btn = el.querySelector(".fits-save__btn");
    const labelEl = el.querySelector(".fits-save__label");
    if (!btn || !labelEl) return;
    btn.dataset.saved = String(isSaved);
    labelEl.textContent = isSaved
      ? (el.dataset.savedLabel || "Saved")
      : (el.dataset.label || "Save for later");
  }

  function attach(el) {
    const variantId = el.dataset.variantId;
    if (!variantId) return;

    const cached = readSavedSet();
    paint(el, cached.has(String(variantId)));

    const btn = el.querySelector(".fits-save__btn");
    if (!btn) return;

    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const isCurrentlySaved = btn.dataset.saved === "true";
      const nextAction = isCurrentlySaved ? "unsave" : "save";

      // Optimistic UI.
      paint(el, !isCurrentlySaved);
      const set = readSavedSet();
      if (isCurrentlySaved) set.delete(String(variantId));
      else set.add(String(variantId));
      writeSavedSet(set);

      try {
        await postSave({
          action: nextAction,
          customerKey: getCustomerKey(el),
          customerEmail: el.dataset.customerEmail || undefined,
          productId: el.dataset.productId,
          variantId,
          productTitle: el.dataset.productTitle,
          productImage: el.dataset.productImage,
          productPrice: el.dataset.productPrice ? Number(el.dataset.productPrice) : undefined,
          productUrl: el.dataset.productUrl,
        });

        // Fire a DOM event so other parts of the storefront can react.
        document.dispatchEvent(
          new CustomEvent("fits:saveChanged", {
            detail: { variantId, action: nextAction },
          })
        );
      } catch (err) {
        // Roll back on failure.
        console.error(err);
        paint(el, isCurrentlySaved);
        const rollback = readSavedSet();
        if (isCurrentlySaved) rollback.add(String(variantId));
        else rollback.delete(String(variantId));
        writeSavedSet(rollback);
      }
    });
  }

  function init() {
    document.querySelectorAll("[data-fits]").forEach(attach);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
