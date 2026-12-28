/**
 * Lógica da Landing Page — Jogos e Tabuleiros PD#1
 * Responsável por: links dinâmicos, status de vagas, marquee com pausa,
 * detecção de navegador interno (Instagram/Facebook/TikTok), prévia de ofertas e FAQ.
 */
(function () {
  "use strict";

  const cfg = window.PD1_CONFIG;
  if (!cfg) return;

  function applyBrandAndLinks() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = cfg.brandName;
    });

    document.querySelectorAll("[data-whatsapp-group-link]").forEach((el) => {
      el.setAttribute("href", cfg.whatsappGroupUrl);
    });

    const channelBtn = document.querySelector("[data-whatsapp-channel-link]");
    if (channelBtn) {
      if (cfg.whatsappChannelUrl && cfg.whatsappChannelUrl.trim() !== "") {
        channelBtn.setAttribute("href", cfg.whatsappChannelUrl.trim());
        channelBtn.hidden = false;
      } else {
        channelBtn.hidden = true;
      }
    }

    document.querySelectorAll("[data-contact-email]").forEach((el) => {
      el.textContent = cfg.contactEmail;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + cfg.contactEmail);
      }
    });

    document.querySelectorAll("[data-temp-days]").forEach((el) => {
      el.textContent = String(cfg.temporaryMessagesDays || 7);
    });

    document.querySelectorAll("[data-copyright-year]").forEach((el) => {
      el.textContent = String(cfg.copyrightYear || new Date().getFullYear());
    });
  }

  function renderCapacityStatus() {
    const statusEl = document.getElementById("capacity-status-text");
    if (!statusEl) return;

    if (
      cfg.groupCapacityMode === "manual_slots" &&
      typeof cfg.remainingSlots === "number" &&
      typeof cfg.maxSlots === "number"
    ) {
      statusEl.textContent = `Acesso aberto • ${cfg.remainingSlots} de ${cfg.maxSlots} vagas disponíveis no grupo atual.`;
    } else {
      statusEl.textContent =
        "Acesso gratuito e aberto • Somente administradores enviam ofertas (sem bate-papo paralelo).";
    }
  }

  function renderStores() {
    const grid = document.getElementById("stores-grid");
    if (!grid || !Array.isArray(cfg.stores)) return;

    grid.innerHTML = cfg.stores
      .map((store) => `<div class="store-card" role="listitem">${escapeHtml(store)}</div>`)
      .join("");
  }

  function renderSampleOffers(filterCategory) {
    const grid = document.getElementById("offers-grid");
    if (!grid || !Array.isArray(cfg.sampleOffers)) return;

    const items =
      filterCategory === "all"
        ? cfg.sampleOffers
        : cfg.sampleOffers.filter((item) => item.category === filterCategory);

    grid.innerHTML = items
      .map(
        (offer) => `
      <article class="offer-card">
        <div class="offer-card__top">
          <span class="offer-badge">Exemplo ilustrativo • ${escapeHtml(offer.tag)}</span>
          <span class="offer-store">${escapeHtml(offer.store)}</span>
        </div>
        <h3 class="offer-card__title">${escapeHtml(offer.title)}</h3>
        <p class="offer-card__meta">${escapeHtml(offer.meta)}</p>
        <div class="offer-card__price">
          <span class="price-old">${escapeHtml(offer.oldPrice)}</span>
          <span class="price-new">${escapeHtml(offer.newPrice)}</span>
        </div>
      </article>
    `
      )
      .join("");
  }

  function setupOfferFilters() {
    const buttons = document.querySelectorAll("[data-offer-filter]");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        renderSampleOffers(btn.getAttribute("data-offer-filter") || "all");
      });
    });
  }

  function setupMarqueeToggle() {
    const marquee = document.getElementById("top-marquee");
    const toggleBtn = document.getElementById("marquee-toggle");
    if (!marquee || !toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const isPaused = marquee.classList.toggle("is-paused");
      toggleBtn.setAttribute("aria-pressed", String(isPaused));
      toggleBtn.textContent = isPaused ? "Retomar" : "Pausar";
    });
  }

  function detectInAppBrowser() {
    const banner = document.getElementById("inapp-banner");
    if (!banner) return;

    const ua = navigator.userAgent || "";
    const isInApp = /Instagram|FBAN|FBAV|TikTok|BytedanceWebview/i.test(ua);
    if (isInApp) {
      banner.hidden = false;
    }
  }

  function setupFaq() {
    const questions = document.querySelectorAll(".faq-question");
    questions.forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const targetId = btn.getAttribute("aria-controls");
        const answer = targetId ? document.getElementById(targetId) : null;

        btn.setAttribute("aria-expanded", String(!expanded));
        if (answer) {
          answer.hidden = expanded;
        }
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBrandAndLinks();
    renderCapacityStatus();
    renderStores();
    renderSampleOffers("all");
    setupOfferFilters();
    setupMarqueeToggle();
    detectInAppBrowser();
    setupFaq();
  });
})();
