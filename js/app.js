// Shared accessible UI, page motion and optional simulation helpers.
(function () {
  "use strict";

  const DISCLAIMER = "Prototype with sample data. Always verify scholarship details and eligibility on the official portal.";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let revealObserver = null;
  let motionChangeHandler = null;
  let toastTimeout = 0;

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
      ["Find opportunities", "find.html", "find"],
      ["Opportunity index", "browse.html", "browse"],
      ["Saved routes", "saved.html", "saved"],
      ["Data desk", "admin.html", "admin"]
    ];
    const top = element("div", "topbar");
    const wrap = element("div", "container topbar-inner");
    const brand = element("a", "brand", "SchemeSathi");
    brand.href = "index.html";
    brand.setAttribute("aria-label", "SchemeSathi home");
    brand.append(element("span", "brand-mark", "S"));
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
    const tools = element("div", "header-tools");
    const themeToggle = element("button", "theme-toggle");
    themeToggle.type = "button";
    themeToggle.innerHTML = '<svg viewBox="0 0 24 24" role="img" aria-label="Theme icon"><title>Theme</title><g class="sun-icon" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3.5"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></g><path class="moon-icon" d="M19.1 15.1A7.6 7.6 0 0 1 8.9 4.9 7.7 7.7 0 1 0 19.1 15.1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg>';
    function syncThemeToggle() {
      const nextLabel = document.documentElement.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.title = nextLabel;
    }
    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      const themeColor = getComputedStyle(document.documentElement).getPropertyValue("--theme-color").trim();
      document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => { meta.content = themeColor; });
      syncThemeToggle();
      try {
        window.localStorage.setItem("schemesathi.theme", theme);
      } catch (error) {
        window.dispatchEvent(new CustomEvent("schemesathi:storage-unavailable"));
      }
    }
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (motionPreference.matches || typeof document.startViewTransition !== "function") {
        applyTheme(nextTheme);
        return;
      }
      const rect = themeToggle.getBoundingClientRect();
      document.documentElement.style.setProperty("--theme-reveal-x", rect.left + rect.width / 2 + "px");
      document.documentElement.style.setProperty("--theme-reveal-y", rect.top + rect.height / 2 + "px");
      document.documentElement.classList.add("theme-transition");
      const transition = document.startViewTransition(() => applyTheme(nextTheme));
      transition.finished.then(
        () => document.documentElement.classList.remove("theme-transition"),
        () => document.documentElement.classList.remove("theme-transition")
      );
    });
    syncThemeToggle();
    const commandButton = element("button", "command-open");
    commandButton.type = "button";
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    commandButton.append(element("span", "", isMac ? "⌘ K" : "Ctrl K"));
    commandButton.setAttribute("aria-label", "Open command palette");
    tools.append(themeToggle, commandButton);
    wrap.append(brand, nav, tools);
    top.append(wrap);
    const notice = element("div", "disclaimer");
    notice.append(element("div", "container disclaimer-inner", DISCLAIMER));
    header.replaceChildren(top, notice);
    const commandPalette = createCommandPalette(themeToggle, commandButton);
    document.body.append(commandPalette);
    const toastRegion = element("div", "toast-region");
    toastRegion.id = "toast-region";
    toastRegion.setAttribute("aria-live", "polite");
    toastRegion.setAttribute("aria-atomic", "true");
    document.body.append(toastRegion);

    const footer = document.getElementById("site-footer");
    if (footer) {
      const inner = element("div", "container footer-inner");
      const footerBrand = element("a", "footer-brand", "SchemeSathi");
      footerBrand.href = "index.html";
      inner.append(footerBrand, element("p", "footer-copy", "A field guide to scholarships and education schemes."));
      const small = element("p", "footer-meta", "Built as a student project.");
      inner.append(small);
      footer.replaceChildren(inner);
    }
  }

  function createCommandPalette(themeToggle, opener) {
    const dialog = element("dialog", "command-dialog");
    const heading = element("div", "command-dialog-heading");
    heading.append(element("span", "eyebrow", "Quick navigation"));
    const closeButton = element("button", "command-close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close command palette");
    closeButton.addEventListener("click", () => dialog.close());
    heading.append(closeButton);

    const inputLabel = element("label", "visually-hidden", "Search scholarships or actions");
    inputLabel.htmlFor = "command-search";
    const input = element("input", "command-search");
    input.id = "command-search";
    input.type = "search";
    input.placeholder = "Search scholarships, providers or actions";
    input.setAttribute("autocomplete", "off");
    input.setAttribute("aria-controls", "command-results");
    input.setAttribute("aria-activedescendant", "");
    const results = element("div", "command-results");
    results.id = "command-results";
    results.setAttribute("role", "listbox");
    results.setAttribute("aria-label", "Command palette results");
    const help = element("p", "command-help", "↑ ↓ move · Enter select · Esc close");
    dialog.append(heading, inputLabel, input, results, help);

    const actions = [
      { label: "Toggle theme", description: "Switch between the paper map and night atlas", key: "theme" },
      { label: "Edit my profile", description: "Update your student details", key: "profile" },
      { label: "Saved routes", description: "Open your saved scholarships", key: "saved" },
      { label: "Opportunity index", description: "Browse the full scholarship directory", key: "browse" },
      { label: "Data desk", description: "Manage scholarship records", key: "admin" },
      { label: "Change language", description: "Choose English, Kannada or Hindi", key: "language" }
    ];
    let activeIndex = 0;
    let currentEntries = [];
    let priorFocus = null;

    function fuzzyMatch(query, target) {
      const cleanQuery = query.trim().toLocaleLowerCase();
      if (!cleanQuery) return { score: 0, positions: [] };
      const cleanTarget = target.toLocaleLowerCase();
      const positions = [];
      let cursor = 0;
      for (const character of cleanQuery) {
        const found = cleanTarget.indexOf(character, cursor);
        if (found < 0) return null;
        positions.push(found);
        cursor = found + 1;
      }
      const gaps = positions.slice(1).reduce((total, position, index) =>
        total + Math.max(0, position - positions[index] - 1), 0);
      if (gaps > Math.max(2, cleanQuery.length * 2)) return null;
      return { score: gaps + positions[0] * 0.1, positions };
    }

    function appendHighlighted(node, text, positions) {
      const matched = new Set(positions || []);
      for (let index = 0; index < text.length;) {
        const isMatched = matched.has(index);
        let end = index + 1;
        while (end < text.length && matched.has(end) === isMatched) end += 1;
        const part = text.slice(index, end);
        if (isMatched) node.append(element("mark", "", part));
        else node.append(document.createTextNode(part));
        index = end;
      }
    }

    function updateSelection() {
      const options = Array.from(results.querySelectorAll('[role="option"]'));
      options.forEach((option, index) => option.setAttribute("aria-selected", String(index === activeIndex)));
      const activeOption = options[activeIndex];
      input.setAttribute("aria-activedescendant", activeOption ? activeOption.id : "");
    }

    function renderResults() {
      const query = input.value;
      const entries = [];
      try {
        SchemeData.getScholarships().forEach((scholarship) => {
          const found = fuzzyMatch(query, scholarship.name + " " + scholarship.provider);
          if (found) entries.push({ type: "scheme", scholarship, score: found.score, positions: found.positions });
        });
      } catch (error) {
        addAlert("Scholarships could not be searched: " + error.message, "error");
      }
      actions.forEach((action) => {
        const found = fuzzyMatch(query, action.label + " " + action.description);
        if (found) entries.push({ type: "action", action, score: found.score, positions: found.positions });
      });
      if (query.trim()) entries.sort((a, b) => a.score - b.score);
      currentEntries = entries;
      activeIndex = 0;
      results.replaceChildren();
      if (!entries.length) {
        results.append(element("p", "command-empty", "No matching scholarships or actions."));
        input.setAttribute("aria-activedescendant", "");
        return;
      }
      entries.forEach((entry, index) => {
        const option = element("button", "command-result");
        option.type = "button";
        option.id = "command-result-" + index;
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", "false");
        const name = element("span", "command-result-name");
        const provider = element("span", "command-result-description");
        if (entry.type === "scheme") {
          appendHighlighted(name, entry.scholarship.name, entry.positions.filter((position) => position < entry.scholarship.name.length));
          appendHighlighted(provider, entry.scholarship.provider,
            entry.positions.filter((position) => position >= entry.scholarship.name.length + 1)
              .map((position) => position - entry.scholarship.name.length - 1));
          option.addEventListener("click", () => {
            window.location.href = "details.html?id=" + encodeURIComponent(entry.scholarship.id);
          });
        } else {
          appendHighlighted(name, entry.action.label, entry.positions.filter((position) => position < entry.action.label.length));
          appendHighlighted(provider, entry.action.description,
            entry.positions.filter((position) => position >= entry.action.label.length + 1)
              .map((position) => position - entry.action.label.length - 1));
          option.addEventListener("click", () => executeAction(entry.action.key));
        }
        option.addEventListener("mouseenter", () => {
          activeIndex = index;
          updateSelection();
        });
        option.append(name, provider);
        results.append(option);
      });
      updateSelection();
    }

    function executeAction(action) {
      dialog.close();
      if (action === "theme") themeToggle.click();
      else if (action === "profile") window.location.href = "find.html#profile-form";
      else if (action === "saved") window.location.href = "saved.html";
      else if (action === "browse") window.location.href = "browse.html";
      else if (action === "admin") window.location.href = "admin.html";
      else if (action === "language") {
        const languageControl = document.querySelector("[data-language-switcher]");
        if (languageControl) {
          languageControl.focus();
          languageControl.click();
        }
      }
    }

    function open() {
      priorFocus = document.activeElement;
      input.value = "";
      renderResults();
      dialog.showModal();
      input.focus();
    }

    input.addEventListener("input", renderResults);
    input.addEventListener("keydown", (event) => {
      if (!currentEntries.length) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        activeIndex = (activeIndex + direction + currentEntries.length) % currentEntries.length;
        updateSelection();
      } else if (event.key === "Enter") {
        event.preventDefault();
        const entry = currentEntries[activeIndex];
        if (entry.type === "scheme") {
          window.location.href = "details.html?id=" + encodeURIComponent(entry.scholarship.id);
        } else {
          executeAction(entry.action.key);
        }
      }
    });
    opener.addEventListener("click", open);
    dialog.addEventListener("close", () => {
      if (priorFocus && typeof priorFocus.focus === "function") priorFocus.focus();
    });
    window.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!dialog.open) open();
      }
    });
    return dialog;
  }

  function addAlert(message, type) {
    const region = document.getElementById("page-alerts");
    if (!region) return;
    const alert = element("div", "alert alert-" + (type || "info"), message);
    alert.setAttribute("role", type === "error" ? "alert" : "status");
    region.replaceChildren(alert);
  }

  function showToast(message, actionLabel, onAction) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    if (toastTimeout) window.clearTimeout(toastTimeout);
    region.replaceChildren();
    region.append(element("span", "toast-message", message));
    if (actionLabel && typeof onAction === "function") {
      const action = element("button", "toast-action", actionLabel);
      action.type = "button";
      action.addEventListener("click", () => {
        onAction();
        region.classList.remove("is-visible");
      }, { once: true });
      region.append(action);
    }
    region.classList.add("is-visible");
    toastTimeout = window.setTimeout(() => region.classList.remove("is-visible"), 5000);
  }

  function observeReveals(root) {
    if (reducedMotion.matches) {
      (root || document).querySelectorAll(".reveal").forEach((node) => node.classList.add("is-revealed"));
      return;
    }
    const nodes = [];
    if (root instanceof Element && root.matches(".reveal")) nodes.push(root);
    if (root && root.querySelectorAll) nodes.push(...root.querySelectorAll(".reveal"));
    if (!revealObserver) {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      return;
    }
    nodes.forEach((node) => revealObserver.observe(node));
  }

  function initializeMotion() {
    if (document.body.dataset.page === "home") {
      document.querySelectorAll(".facts-ribbon, .field-guide-section, .route-section, .constellation-teaser, .closing-note")
        .forEach((section) => section.classList.add("reveal"));
    }
    if (!motionChangeHandler) {
      motionChangeHandler = () => {
        if (reducedMotion.matches) {
          document.body.classList.remove("motion-ready");
          if (revealObserver) revealObserver.disconnect();
          observeReveals(document);
        } else {
          initializeMotion();
        }
      };
      reducedMotion.addEventListener("change", motionChangeHandler);
    }
    if (reducedMotion.matches) {
      document.body.classList.remove("motion-ready");
      observeReveals(document);
      return;
    }
    document.body.classList.add("motion-ready");
    if ("IntersectionObserver" in window) {
      if (revealObserver) revealObserver.disconnect();
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    }
    observeReveals(document);
  }

  function initializeAtlasAssembly() {
    const playButton = document.querySelector("[data-atlas-motion-play]");
    if (!playButton) return;
    const art = document.getElementById(playButton.getAttribute("aria-controls"));
    if (!art) return;
    const status = document.querySelector("[data-atlas-motion-status]");
    let animationTimeout = 0;
    let statusKey = "";

    function updateStatus(key) {
      statusKey = key;
      if (status && window.SchemeI18n) {
        status.textContent = window.SchemeI18n.t(key);
        status.hidden = false;
      }
    }

    playButton.addEventListener("click", () => {
      window.clearTimeout(animationTimeout);
      art.classList.remove("is-assembling");
      playButton.removeAttribute("aria-busy");
      if (reducedMotion.matches) {
        updateStatus("Reduced motion is enabled; showing the final constellation.");
        return;
      }
      updateStatus("Gathering the markers and drawing routes…");
      playButton.setAttribute("aria-busy", "true");
      void art.getBoundingClientRect();
      art.classList.add("is-assembling");
      animationTimeout = window.setTimeout(() => {
        art.classList.remove("is-assembling");
        playButton.removeAttribute("aria-busy");
        updateStatus("Constellation assembled.");
      }, 1500);
    });
    reducedMotion.addEventListener("change", () => {
      if (!reducedMotion.matches) return;
      window.clearTimeout(animationTimeout);
      art.classList.remove("is-assembling");
      playButton.removeAttribute("aria-busy");
      updateStatus("Reduced motion is enabled; showing the final constellation.");
    });
    document.addEventListener("schemesathi:language-change", () => {
      if (statusKey) updateStatus(statusKey);
    });
  }

  function animateCounter(node, value) {
    if (!node) return;
    const target = Number(value);
    if (!Number.isFinite(target)) {
      node.textContent = String(value);
      return;
    }
    if (reducedMotion.matches || !("requestAnimationFrame" in window)) {
      node.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 400;
    function tick(now) {
      if (document.hidden) {
        requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function createScholarshipCard(scholarship, options) {
    const settings = options || {};
    const card = element("article", "scholarship-card reveal");
    card.dataset.scholarshipId = scholarship.id;
    if (scholarship.isDemoOnly) card.classList.add("demo-card");

    const top = element("div", "card-topline");
    const label = scholarship.isDemoOnly ? "DEMO ONLY" : (scholarship.state || "State unknown");
    top.append(element("span", scholarship.isDemoOnly ? "tag tag-demo" : "tag", label));
    const saved = SchemeData.getSaved().includes(scholarship.id);
    const bookmark = element("button", saved ? "bookmark-button is-saved" : "bookmark-button", saved ? "Saved" : "Save");
    bookmark.type = "button";
    bookmark.setAttribute("aria-pressed", String(saved));
    bookmark.setAttribute("aria-label", (saved ? "Remove " : "Save ") + scholarship.name);
    function updateBookmark(isSaved) {
      bookmark.textContent = isSaved ? "Saved" : "Save";
      bookmark.classList.toggle("is-saved", isSaved);
      bookmark.setAttribute("aria-pressed", String(isSaved));
      bookmark.setAttribute("aria-label", (isSaved ? "Remove " : "Save ") + scholarship.name);
      bookmark.classList.remove("bookmark-pop");
      void bookmark.offsetWidth;
      bookmark.classList.add("bookmark-pop");
    }
    function undoBookmark() {
      try {
        const isSaved = SchemeData.toggleSaved(scholarship.id).includes(scholarship.id);
        updateBookmark(isSaved);
        if (settings.onSavedChange) settings.onSavedChange(isSaved);
        showToast(isSaved ? "Saved to your routes" : "Save undone");
      } catch (error) {
        addAlert("This listing could not be updated in this browser: " + error.message, "error");
      }
    }
    bookmark.addEventListener("click", () => {
      try {
        const next = SchemeData.toggleSaved(scholarship.id);
        const nowSaved = next.includes(scholarship.id);
        updateBookmark(nowSaved);
        if (settings.onSavedChange) settings.onSavedChange(nowSaved);
        showToast(nowSaved ? "Saved to your routes" : "Removed from your routes", "Undo", undoBookmark);
      } catch (error) {
        addAlert("This listing could not be saved in this browser: " + error.message, "error");
      }
    });
    top.append(bookmark);

    const title = element("h3");
    const titleLink = element("a", "", scholarship.name);
    titleLink.href = "details.html?id=" + encodeURIComponent(scholarship.id);
    titleLink.addEventListener("click", () => { title.style.viewTransitionName = "scheme-title"; });
    title.append(titleLink);

    const providerRow = element("div", "provider-row");
    const initials = scholarship.provider.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    providerRow.append(element("span", "provider-mark", initials || "SS"), element("p", "card-provider", scholarship.provider));
    const description = element("p", "card-description", scholarship.description);
    const courses = Array.isArray(scholarship.courseLevels) && scholarship.courseLevels.length
      ? scholarship.courseLevels
      : ["Course criteria unknown"];
    const courseList = element("div", "course-tags");
    courses.slice(0, 3).forEach((course) => courseList.append(element("span", "course-chip", course)));
    const meta = element("div", "card-meta");
    meta.append(
      element("div", "meta-entry", "Award " + scholarship.amount),
      element("div", "meta-entry", "Deadline " + scholarship.deadline)
    );
    const bottom = element("div", "card-bottom");
    const details = element("a", "text-link", "Open listing ↗");
    details.href = "details.html?id=" + encodeURIComponent(scholarship.id);
    bottom.append(details);
    card.append(top, title, providerRow, description, courseList, meta, bottom);
    observeReveals(card);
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
  initializeMotion();
  window.addEventListener("schemesathi:storage-unavailable", () => {
    addAlert("Browser storage is unavailable. Changes work in this tab but will not persist after it closes.", "warning");
  });
  initializeAtlasAssembly();
  window.SchemeUI = { element, validHttpUrl, addAlert, showToast, createScholarshipCard, formatAmount, formatList, observeReveals, animateCounter };
}());
