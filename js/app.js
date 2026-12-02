// Shared accessible UI, page motion and optional simulation helpers.
(function () {
  "use strict";

  const DISCLAIMER = "Prototype with sample data. Always verify scholarship details and eligibility on the official portal.";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let revealObserver = null;
  let motionChangeHandler = null;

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
      inner.append(footerBrand, element("p", "footer-copy", "A field guide to scholarships and education schemes."));
      const small = element("p", "footer-meta", "Student project prototype · Sample records · Verify at the official source");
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
    const duration = 850;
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
    bookmark.addEventListener("click", () => {
      try {
        const next = SchemeData.toggleSaved(scholarship.id);
        const nowSaved = next.includes(scholarship.id);
        bookmark.textContent = nowSaved ? "Saved" : "Save";
        bookmark.classList.toggle("is-saved", nowSaved);
        bookmark.setAttribute("aria-pressed", String(nowSaved));
        bookmark.setAttribute("aria-label", (nowSaved ? "Remove " : "Save ") + scholarship.name);
        bookmark.classList.remove("bookmark-pop");
        void bookmark.offsetWidth;
        bookmark.classList.add("bookmark-pop");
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
    const status = scholarship.isDemoOnly
      ? "Fictional practice record · not real"
      : "Sample record · check official source";
    const bottom = element("div", "card-bottom");
    bottom.append(element("span", "verification-note", status));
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

  function initSwarm() {
    const launch = document.getElementById("swarm-launch");
    const panel = document.getElementById("swarm-panel");
    const agentsRoot = document.getElementById("swarm-agents");
    const tracks = document.getElementById("swarm-tracks");
    if (!launch || !panel || !agentsRoot || !tracks) return;

    const agentInfo = [
      { name: "Mica", color: "coral", initials: "M" },
      { name: "Tavi", color: "moss", initials: "T" },
      { name: "Ari", color: "gold", initials: "A" },
      { name: "Kavi", color: "blue", initials: "K" },
      { name: "Nilo", color: "plum", initials: "N" }
    ];
    const roster = document.getElementById("swarm-roster");
    const messages = [
      "Scanning the visible page (visual demo)…",
      "Comparing illustrative criteria…",
      "Following a page waypoint (simulated)…",
      "Potential route highlighted — not an eligibility result.",
      "Analysis complete (simulation)."
    ];
    const paths = [];
    const agents = agentInfo.map((agent) => {
      const node = element("div", "swarm-agent agent-" + agent.color);
      const note = element("span", "agent-note", "");
      node.append(note, element("span", "agent-orbit"), element("span", "agent-core", agent.initials));
      node.setAttribute("aria-hidden", "true");
      node.title = agent.name + " · simulation marker";
      agentsRoot.append(node);
      const rosterItem = element("span", "roster-agent roster-" + agent.color, agent.name);
      rosterItem.prepend(element("i", "roster-dot"));
      roster.append(rosterItem);
      const trail = document.createElementNS("http://www.w3.org/2000/svg", "path");
      trail.classList.add("swarm-connection", "connection-" + agent.color);
      tracks.append(trail);
      paths.push(trail);
      return { ...agent, node, note, x: 0, y: 0 };
    });
    const waypoints = ["#atlas-map", ".atlas-copy", ".facts-ribbon", "#featured-list .scholarship-card", ".route-section", ".swarm-invitation"];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const log = document.getElementById("swarm-log");
    const progressBar = document.getElementById("swarm-progress-bar");
    const scanCount = document.getElementById("swarm-scans");
    const stateLabel = document.getElementById("swarm-state");
    const finished = document.getElementById("swarm-finished");
    const stopButton = document.getElementById("swarm-stop");
    const restartButton = document.getElementById("swarm-restart");
    let active = false;
    let startedAt = 0;
    let lastLog = 0;
    let logIndex = 0;
    let animationFrame = 0;
    let reducedMotionHandler = null;

    function dimensions() {
      tracks.setAttribute("viewBox", "0 0 " + window.innerWidth + " " + window.innerHeight);
      tracks.setAttribute("width", String(window.innerWidth));
      tracks.setAttribute("height", String(window.innerHeight));
    }

    function pointFor(selector, offset) {
      const target = document.querySelector(selector);
      if (!target) return { x: 80 + offset * 16, y: 180 + offset * 20 };
      const rect = target.getBoundingClientRect();
      return {
        x: Math.max(22, Math.min(window.innerWidth - 22, rect.left + rect.width * (0.25 + (offset % 3) * 0.22))),
        y: Math.max(28, Math.min(window.innerHeight - 28, rect.top + rect.height * 0.5))
      };
    }

    function addLog(message) {
      const item = element("li", "swarm-log-entry", message);
      log.prepend(item);
      while (log.children.length > 4) log.lastElementChild.remove();
      scanCount.textContent = String(Math.min(99, Number(scanCount.textContent) + 1)).padStart(2, "0");
      const bubble = agents[(logIndex - 1) % agents.length];
      bubble.note.textContent = ["SIM · SCANNING", "SIM · COMPARE", "SIM · TRACE", "SIM · ROUTE", "SIM · COMPLETE"][(logIndex - 1) % messages.length];
      bubble.node.classList.add("agent-reporting");
      window.setTimeout(() => bubble.node.classList.remove("agent-reporting"), 1350);
    }

    function paintAgents(now) {
      if (!active || document.hidden) return;
      dimensions();
      const elapsed = now - startedAt;
      const duration = reduced.matches ? 0 : 12500;
      const progress = duration ? Math.min(1, elapsed / duration) : Math.min(1, elapsed / 8000);
      agents.forEach((agent, index) => {
        let destination;
        if (reduced.matches) {
          destination = { x: 40 + index * 36, y: 110 + (index % 2) * 26 };
        } else if (progress > 0.84) {
          destination = pointFor("#atlas-map", 1.25);
        } else {
          const lap = (elapsed / 2300 + index * 0.61) % waypoints.length;
          const startIndex = Math.floor(lap) % waypoints.length;
          const endIndex = (startIndex + 1) % waypoints.length;
          const t = lap - Math.floor(lap);
          const a = pointFor(waypoints[startIndex], index);
          const b = pointFor(waypoints[endIndex], index);
          const ease = t * t * (3 - 2 * t);
          destination = { x: a.x + (b.x - a.x) * ease, y: a.y + (b.y - a.y) * ease };
        }
        agent.x = destination.x;
        agent.y = destination.y;
        agent.node.style.transform = "translate3d(" + Math.round(agent.x - 15) + "px," + Math.round(agent.y - 15) + "px,0)";
      });

      const anchor = { x: agents[0].x, y: agents[0].y };
      agents.slice(1).forEach((agent, index) => {
        const path = paths[index];
        path.setAttribute("d", "M" + anchor.x.toFixed(1) + " " + anchor.y.toFixed(1) +
          " Q" + ((anchor.x + agent.x) / 2).toFixed(1) + " " + (Math.min(anchor.y, agent.y) - 25).toFixed(1) +
          " " + agent.x.toFixed(1) + " " + agent.y.toFixed(1));
      });
      progressBar.style.transform = "scaleX(" + progress.toFixed(3) + ")";
      if (elapsed - lastLog > 1850 && logIndex < messages.length) {
        addLog(messages[logIndex++]);
        lastLog = elapsed;
      }
      if (progress >= 1) {
        active = false;
        stateLabel.textContent = "DONE";
        finished.hidden = false;
        stopButton.disabled = true;
        animationFrame = 0;
        return;
      }
      animationFrame = requestAnimationFrame(paintAgents);
    }

    function stopSimulation() {
      active = false;
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (stateLabel.textContent !== "DONE") stateLabel.textContent = "PAUSED";
      stopButton.disabled = true;
      if (logIndex < messages.length && log.children.length) addLog("Simulation stopped. No live search was running.");
    }

    function startSimulation() {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      log.replaceChildren();
      logIndex = 0;
      lastLog = -1800;
      scanCount.textContent = "00";
      progressBar.style.transform = "scaleX(0)";
      finished.hidden = true;
      active = true;
      startedAt = performance.now();
      stateLabel.textContent = "RUNNING";
      stopButton.disabled = false;
      paintAgents(startedAt);
    }

    function openSimulation() {
      panel.hidden = false;
      agentsRoot.hidden = false;
      tracks.removeAttribute("hidden");
      launch.setAttribute("aria-expanded", "true");
      startSimulation();
    }

    launch.addEventListener("click", openSimulation);
    restartButton.addEventListener("click", startSimulation);
    stopButton.addEventListener("click", stopSimulation);
    document.getElementById("swarm-close").addEventListener("click", () => {
      stopSimulation();
      panel.hidden = true;
      agentsRoot.hidden = true;
      tracks.setAttribute("hidden", "");
      launch.setAttribute("aria-expanded", "false");
      launch.focus();
    });
    window.addEventListener("resize", dimensions);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else if (active && !animationFrame) {
        const totalDuration = reduced.matches ? 8000 : 12500;
        startedAt = performance.now() - Math.min(totalDuration, Number(progressBar.style.transform.match(/scaleX\(([^)]+)/)?.[1] || 0) * totalDuration);
        animationFrame = requestAnimationFrame(paintAgents);
      }
    });
    reducedMotionHandler = () => {
      if (active && !animationFrame && !document.hidden) animationFrame = requestAnimationFrame(paintAgents);
    };
    reduced.addEventListener("change", reducedMotionHandler);
    dimensions();
  }

  renderChrome();
  initializeMotion();
  initSwarm();
  window.SchemeUI = { element, validHttpUrl, addAlert, createScholarshipCard, formatAmount, formatList, observeReveals, animateCounter };
}());
