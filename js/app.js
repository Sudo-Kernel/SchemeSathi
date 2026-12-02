// Shared accessible UI helpers used by each page.
(function () {
  "use strict";

  const DISCLAIMER = "Prototype with sample data. Always verify scholarship details and eligibility on the official portal.";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function validHttpUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function renderChrome() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const currentPage = document.body.dataset.page;
    const links = [
      ["Home", "index.html", "home"],
      ["Find scholarships", "find.html", "find"],
      ["Browse", "browse.html", "browse"],
      ["Saved", "saved.html", "saved"],
      ["Admin demo", "admin.html", "admin"]
    ];
    const top = element("div", "topbar");
    const wrap = element("div", "container topbar-inner");
    const brand = element("a", "brand", "SchemeSathi");
    brand.href = "index.html";
    brand.setAttribute("aria-label", "SchemeSathi home");
    const mark = element("span", "brand-mark", "S");
    brand.prepend(mark);
    const nav = element("nav", "main-nav");
    nav.setAttribute("aria-label", "Main navigation");
    const menuButton = element("button", "menu-toggle", "Menu");
    menuButton.type = "button";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "primary-links");
    const list = element("div", "nav-links");
    list.id = "primary-links";
    links.forEach(([label, href, page]) => {
      const link = element("a", currentPage === page ? "nav-link active" : "nav-link", label);
      link.href = href;
      if (currentPage === page) link.setAttribute("aria-current", "page");
      list.append(link);
    });
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      list.classList.toggle("open", open);
    });
    nav.append(menuButton, list);
    wrap.append(brand, nav);
    top.append(wrap);
    const notice = element("div", "disclaimer");
    notice.append(element("div", "container disclaimer-inner", DISCLAIMER));
    header.replaceChildren(top, notice);

    const footer = document.getElementById("site-footer");
    if (footer) {
      const inner = element("div", "container footer-inner");
      const footerBrand = element("a", "footer-brand", "SchemeSathi");
      footerBrand.href = "index.html";
      inner.append(footerBrand, element("p", "footer-copy", "A student project prototype for discovering education opportunities in India."));
      const small = element("p", "footer-meta", "Information is for demonstration only. Verify details with official sources.");
      inner.append(small);
      footer.replaceChildren(inner);
    }
  }

  function addAlert(message, type) {
    const region = document.getElementById("page-alerts");
    if (!region) return;
    const alert = element("div", "alert alert-" + (type || "info"), message);
    alert.setAttribute("role", type === "error" ? "alert" : "status");
    region.replaceChildren(alert);
  }

  function createScholarshipCard(scholarship, options) {
    const settings = options || {};
    const card = element("article", "scholarship-card");
    if (scholarship.isDemoOnly) card.classList.add("demo-card");
    const top = element("div", "card-topline");
    const label = scholarship.isDemoOnly ? "DEMO ONLY" : (scholarship.state || "State unknown");
    top.append(element("span", scholarship.isDemoOnly ? "tag tag-demo" : "tag", label));
    const saved = SchemeData.getSaved().includes(scholarship.id);
    const bookmark = element("button", saved ? "bookmark-button is-saved" : "bookmark-button", saved ? "Saved" : "Save");
    bookmark.type = "button";
    bookmark.setAttribute("aria-pressed", String(saved));
    bookmark.setAttribute("aria-label", (saved ? "Remove " : "Save ") + scholarship.name);
    bookmark.addEventListener("click", () => {
      try {
        const next = SchemeData.toggleSaved(scholarship.id);
        const nowSaved = next.includes(scholarship.id);
        bookmark.textContent = nowSaved ? "Saved" : "Save";
        bookmark.classList.toggle("is-saved", nowSaved);
        bookmark.setAttribute("aria-pressed", String(nowSaved));
        bookmark.setAttribute("aria-label", (nowSaved ? "Remove " : "Save ") + scholarship.name);
        if (settings.onSavedChange) settings.onSavedChange(nowSaved);
      } catch (error) {
        addAlert("This listing could not be saved in this browser: " + error.message, "error");
      }
    });
    top.append(bookmark);

    const title = element("h3");
    const titleLink = element("a", "", scholarship.name);
    titleLink.href = "details.html?id=" + encodeURIComponent(scholarship.id);
    title.append(titleLink);
    const provider = element("p", "card-provider", scholarship.provider);
    const description = element("p", "card-description", scholarship.description);
    const meta = element("div", "card-meta");
    meta.append(
      element("span", "", "Award: " + scholarship.amount),
      element("span", "", "Deadline: " + scholarship.deadline)
    );
    const status = scholarship.eligibilityVerified
      ? "Verified demo criteria"
      : "Sample data · not verified";
    const bottom = element("div", "card-bottom");
    bottom.append(element("span", "verification-note", status));
    const details = element("a", "text-link", "View details");
    details.href = "details.html?id=" + encodeURIComponent(scholarship.id);
    bottom.append(details);
    card.append(top, title, provider, description, meta, bottom);
    return card;
  }

  function formatAmount(value) {
    if (value === null || value === undefined) return "Unknown — check the official portal";
    if (typeof value === "number") return "₹" + value.toLocaleString("en-IN");
    return value;
  }

  function formatList(value) {
    return Array.isArray(value) && value.length ? value.join(", ") : "Unknown — check the official portal";
  }

  renderChrome();
  window.SchemeUI = { element, validHttpUrl, addAlert, createScholarshipCard, formatAmount, formatList };
}());
