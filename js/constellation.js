(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const rings = [
    { status: "eligible", label: "STRONG MATCH", display: "Strong match" },
    { status: "possibly-eligible", label: "PARTIAL MATCH", display: "Partial match" },
    { status: "not-matched", label: "NOT A MATCH", display: "Not a match" }
  ];
  let runningTimers = [];
  let resizeListener = null;
  let resizeFrame = 0;

  function svgNode(tag, attributes, text) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attributes || {}).forEach(([name, value]) => node.setAttribute(name, String(value)));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function statusCounts(matches) {
    return {
      strong: matches.filter((match) => match.status === "eligible").length,
      partial: matches.filter((match) => match.status === "possibly-eligible").length,
      notMatched: matches.filter((match) => match.status === "not-matched").length
    };
  }

  function render(matches, svg, readout, card, options) {
    if (!svg || !readout || !card) return;
    runningTimers.forEach((timer) => window.clearTimeout(timer));
    runningTimers = [];
    if (resizeListener) window.removeEventListener("resize", resizeListener);
    svg.replaceChildren();
    card.hidden = true;

    const width = Math.max(360, Math.round(svg.clientWidth || 900));
    const center = width / 2;
    const counts = statusCounts(matches);
    const animate = !(options && options.animate === false) &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    svg.setAttribute("viewBox", "0 0 " + width + " " + width);
    svg.setAttribute("aria-label", "Scholarship match constellation for " + matches.length + " schemes");
    svg.append(svgNode("title", { id: "constellation-title" }, "Scholarship match constellation"));
    svg.append(svgNode("desc", { id: "constellation-description" },
      "Your profile is at the centre. Scholarship schemes orbit by match status, with one line per represented eligibility criterion."));
    svg.setAttribute("aria-labelledby", "constellation-title constellation-description");

    const entriesByStatus = rings.map((ring) => ({
      ...ring,
      matches: matches.filter((match) => match.status === ring.status),
      radius: 0
    }));
    let priorRadius = 0;
    const minimumRadius = Math.min(100, width * 0.18);
    const ringGap = Math.min(84, width * 0.09);
    entriesByStatus.forEach((ring) => {
      const requiredRadius = ring.matches.length * 7;
      ring.radius = Math.max(requiredRadius, minimumRadius, priorRadius ? priorRadius + ringGap : 0);
      priorRadius = ring.radius;
      svg.append(svgNode("circle", {
        class: "constellation-ring",
        cx: center,
        cy: center,
        r: ring.radius,
        "aria-hidden": "true"
      }));
      const label = svgNode("text", {
        class: "constellation-ring-label ring-label-" + ring.status,
        x: center,
        y: center - ring.radius - 8,
        "text-anchor": "middle",
        "aria-hidden": "true"
      }, ring.label);
      svg.append(label);
    });

    const entries = [];
    entriesByStatus.forEach((ring, ringIndex) => {
      ring.matches.forEach((match, index) => {
        const angle = -Math.PI / 2 + ringIndex * 0.17 + index * Math.PI * 2 / ring.matches.length;
        const x = center + Math.cos(angle) * ring.radius;
        const y = center + Math.sin(angle) * ring.radius;
        const group = svgNode("g", {
          class: "constellation-entry-group",
          "data-sweep-angle": (angle + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2)
        });
        const nodeGroup = svgNode("g", {
          class: "constellation-node status-" + match.status,
          role: "button",
          tabindex: "-1",
          "aria-label": match.scholarship.name + ". " + match.statusLabel + ". " +
            match.matchCount + " matched, " + match.unknownCount + " unknown, " +
            match.failedCount + " failed criteria. Press Enter to open details."
        });
        nodeGroup.append(svgNode("circle", { class: "constellation-node-hit", cx: x, cy: y, r: 22 }));
        nodeGroup.append(svgNode("circle", { class: "constellation-node-mark", cx: x, cy: y, r: 8 }));
        const name = svgNode("text", {
          class: "constellation-node-label",
          x,
          y: y + 24,
          "aria-hidden": "true"
        }, match.scholarship.name.length > 23 ? match.scholarship.name.slice(0, 21) + "…" : match.scholarship.name);
        group.append(nodeGroup, name);

        const totalChecks = match.checks.length;
        match.checks.forEach((check, checkIndex) => {
          const direction = { x: Math.cos(angle), y: Math.sin(angle) };
          const perpendicular = { x: -direction.y, y: direction.x };
          const fan = (checkIndex - (totalChecks - 1) / 2) * 1.7;
          const startX = center + perpendicular.x * fan;
          const startY = center + perpendicular.y * fan;
          const controlX = (center + x) / 2 + perpendicular.x * fan;
          const controlY = (center + y) / 2 + perpendicular.y * fan;
          const endScale = check.state === "fail" ? 0.5 : 1;
          const endX = center + (x - center) * endScale;
          const endY = center + (y - center) * endScale;
          const line = svgNode("path", {
            class: "constellation-check-line state-" + check.state,
            d: "M" + startX + " " + startY + " Q" + controlX + " " + controlY + " " + endX + " " + endY,
            "aria-hidden": "true"
          });
          const length = line.getTotalLength();
          line.style.strokeDasharray = String(length);
          line.style.strokeDashoffset = animate ? String(length) : "0";
          line.dataset.criterion = check.label;
          group.insertBefore(line, nodeGroup);
          if (check.state === "fail") {
            group.insertBefore(svgNode("text", {
              class: "constellation-fail-mark",
              x: endX,
              y: endY,
              "aria-hidden": "true"
            }, "×"), nodeGroup);
          }
        });
        svg.append(group);
        entries.push({ match, group, node: nodeGroup, angle, x, y });
      });
    });

    const centerNode = svgNode("g", { role: "img", "aria-label": "You, your student profile" });
    centerNode.append(svgNode("circle", { class: "constellation-you-mark", cx: center, cy: center, r: 18 }));
    centerNode.append(svgNode("text", {
      class: "constellation-you-label",
      x: center,
      y: center + 4,
      "text-anchor": "middle"
    }, "You"));
    svg.append(centerNode);

    const sweepAngle = 0.08;
    const sweep = svgNode("path", {
      class: "constellation-sweep",
      d: "M" + center + " " + center + " L" + center + " 0 A" + center + " " + center +
        " 0 0 1 " + (center + center * Math.sin(sweepAngle)) + " " +
        (center - center * Math.cos(sweepAngle)) + " Z",
      "aria-hidden": "true"
    });
    if (animate) svg.insertBefore(sweep, svg.firstChild);

    function hideCard() {
      card.hidden = true;
      svg.classList.remove("has-active-node");
      entries.forEach((entry) => entry.group.classList.remove("constellation-dimmed"));
    }

    function showCard(entry) {
      const { match, node } = entry;
      const firstExplanation = match.checks.find((check) => check.state === "fail" && check.gap) ||
        match.checks.find((check) => check.state === "unknown" && check.hint);
      card.className = "constellation-card status-" + match.status;
      card.querySelector(".constellation-card-name").textContent = match.scholarship.name;
      card.querySelector(".constellation-card-status").textContent = match.statusLabel;
      card.querySelector(".constellation-card-counts").textContent =
        match.matchCount + " matched · " + match.unknownCount + " unknown · " + match.failedCount + " failed";
      card.querySelector(".constellation-card-note").textContent =
        firstExplanation ? (firstExplanation.gap || firstExplanation.hint) : "No represented gaps";
      card.hidden = false;
      const stage = svg.parentElement;
      const stageRect = stage.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const left = Math.max(8, Math.min(stageRect.width - cardRect.width - 8,
        nodeRect.left + nodeRect.width / 2 - stageRect.left - cardRect.width / 2));
      const above = nodeRect.top - stageRect.top - cardRect.height - 8;
      const top = above >= 8 ? above : Math.min(stageRect.height - cardRect.height - 8,
        nodeRect.bottom - stageRect.top + 8);
      card.style.left = left + "px";
      card.style.top = Math.max(8, top) + "px";
      nodeGroupHighlight(entry);
    }

    function nodeGroupHighlight(activeEntry) {
      svg.classList.add("has-active-node");
      entries.forEach((entry) => entry.group.classList.toggle("constellation-dimmed", entry !== activeEntry));
    }

    entries.forEach((entry, index) => {
      entry.node.setAttribute("tabindex", index === 0 ? "0" : "-1");
      entry.node.addEventListener("mouseenter", () => showCard(entry));
      entry.node.addEventListener("mouseleave", () => {
        if (document.activeElement !== entry.node) {
          hideCard();
        }
      });
      entry.node.addEventListener("focus", () => showCard(entry));
      entry.node.addEventListener("blur", (event) => {
        if (event.relatedTarget && event.relatedTarget.classList.contains("constellation-node")) return;
        hideCard();
      });
      entry.node.addEventListener("click", () => {
        window.location.href = "details.html?id=" + encodeURIComponent(entry.match.scholarship.id);
      });
      entry.node.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowDown" ||
            event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
          entries[(index + direction + entries.length) % entries.length].node.focus();
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          entry.node.click();
        }
      });
    });

    const totalCriteria = matches.reduce((total, match) => total + match.checks.length, 0);
    const checkedEntries = entries.slice().sort((a, b) => a.angle - b.angle);
    function finalSummary() {
      readout.textContent = counts.strong + " strong · " + counts.partial + " partial · " +
        counts.notMatched + " not a match";
    }
    let renderedWidth = width;
    resizeListener = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        const nextWidth = Math.max(360, Math.round(svg.clientWidth || 900));
        if (nextWidth !== renderedWidth) {
          render(matches, svg, readout, card, { animate: false });
        }
      });
    };
    window.addEventListener("resize", resizeListener);
    if (!animate || matches.length === 0) {
      entries.forEach((entry) => {
        entry.group.classList.add("is-lit");
        entry.group.querySelectorAll(".constellation-check-line").forEach((line) => {
          line.style.strokeDashoffset = "0";
        });
      });
      finalSummary();
      return;
    }

    readout.textContent = "Checked 0 of " + matches.length + " schemes · 0 criteria";
    checkedEntries.forEach((entry, index) => {
      const delay = Math.round(entry.angle / (Math.PI * 2) * 1500);
      runningTimers.push(window.setTimeout(() => {
        entry.group.classList.add("is-lit");
        entry.group.querySelectorAll(".constellation-check-line").forEach((line) => {
          line.style.strokeDashoffset = "0";
        });
        const checkedCount = index + 1;
        const criteriaCount = checkedEntries.slice(0, checkedCount)
          .reduce((total, item) => total + item.match.checks.length, 0);
        readout.textContent = "Checked " + checkedCount + " of " + matches.length +
          " schemes · " + criteriaCount + " criteria";
      }, delay));
    });
    runningTimers.push(window.setTimeout(finalSummary, 1650));
  }

  window.SchemeConstellation = { render };
}());
