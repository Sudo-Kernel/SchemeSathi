// Page-specific behavior; shared markup and storage helpers live in their own files.
(function () {
  "use strict";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ];
  let resultsRenderTimer = 0;

  function getRecords() {
    try {
      return SchemeData.getScholarships();
    } catch (error) {
      SchemeUI.addAlert(error.message, "error");
      return null;
    }
  }

  function addOptions(select, values, placeholder) {
    values.filter((value) => typeof value === "string" && value.trim())
      .sort((a, b) => a.localeCompare(b))
      .forEach((value) => {
        const option = SchemeUI.element("option", "", value);
        option.value = value;
        select.append(option);
      });
    if (placeholder) select.options[0].textContent = placeholder;
  }

  function deadlinePresentation(deadlineDate) {
    const fallback = { label: "Deadline: see official notice", className: "deadline-chip" };
    if (typeof deadlineDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(deadlineDate)) return fallback;
    const parts = deadlineDate.split("-").map(Number);
    const deadline = Date.UTC(parts[0], parts[1] - 1, parts[2]);
    if (!Number.isFinite(deadline)) return fallback;
    if (new Date(deadline).toISOString().slice(0, 10) !== deadlineDate) return fallback;
    const today = new Date();
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    const days = Math.ceil((deadline - todayUtc) / 86400000);
    return {
      label: days < 0 ? "Closed" : "Closes in " + days + " days",
      className: days >= 0 && days < 7 ? "deadline-chip deadline-soon" : "deadline-chip"
    };
  }

  function initHome() {
    const records = getRecords();
    if (!records) return;
    const total = document.querySelector('[data-stat="total"]');
    const providers = document.querySelector('[data-stat="providers"]');
    const statesCount = document.querySelector('[data-stat="states"]');
    function countStats() {
      SchemeUI.animateCounter(total, records.length);
      SchemeUI.animateCounter(providers, new Set(records.map((record) => record.provider)).size);
      SchemeUI.animateCounter(statesCount, new Set(records.map((record) => record.state).filter((state) => state !== "All India")).size);
    }
    const statsSection = document.querySelector(".facts-ribbon");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      countStats();
    } else {
      const statsObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        countStats();
        statsObserver.disconnect();
      }, { threshold: 0.25 });
      if (statsSection) statsObserver.observe(statsSection);
      else countStats();
    }
    const atlasRecordCount = document.getElementById("atlas-record-count");
    if (atlasRecordCount) atlasRecordCount.textContent = "01 — " + String(records.length).padStart(2, "0") + " SCHOLARSHIPS";
    const featured = $("#featured-list");
    records.slice(0, 3).forEach((record) => featured.append(SchemeUI.createScholarshipCard(record)));
    SchemeUI.observeReveals(document);
  }

  function showMatchResults(profile, records) {
    const results = $("#match-results");
    const groups = $("#match-groups");
    const constellation = $("#scheme-constellation");
    const readout = $("#constellation-readout");
    const constellationBlock = $(".constellation-block");
    results.hidden = false;
    groups.setAttribute("aria-busy", "true");
    constellationBlock.setAttribute("aria-busy", "true");
    groups.replaceChildren();
    const skeletons = SchemeUI.element("div", "results-skeleton-grid");
    skeletons.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 4; index += 1) {
      const card = SchemeUI.element("div", "skeleton-card");
      for (let line = 0; line < 4; line += 1) card.append(SchemeUI.element("span"));
      skeletons.append(card);
    }
    groups.append(skeletons);
    constellation.replaceChildren();
    readout.textContent = "Reading your route across the listed schemes…";
    if (resultsRenderTimer) window.clearTimeout(resultsRenderTimer);
    resultsRenderTimer = window.setTimeout(() => {
      groups.removeAttribute("aria-busy");
      constellationBlock.removeAttribute("aria-busy");
      renderMatchResults(profile, records);
    }, 300);
  }

  function renderMatchResults(profile, records) {
    const results = $("#match-results");
    const groups = $("#match-groups");
    groups.replaceChildren();
    const matches = SchemeMatcher.matchScholarships(records, profile);
    const headings = {
      eligible: ["Strong match", "The represented criteria match your profile. Confirm full rules at the official source."],
      "possibly-eligible": ["Partial match", "Some criteria are unknown or unverified."],
      "not-matched": ["Not a match", "At least one known criterion does not match your profile."]
    };
    const statusNames = {
      match: "matched",
      unknown: "unknown",
      fail: "not matched"
    };

    ["eligible", "possibly-eligible", "not-matched"].forEach((status) => {
      const entries = matches.filter((match) => match.status === status);
      const section = SchemeUI.element("section", "match-group");
      const heading = SchemeUI.element("div", "match-group-heading status-" + status);
      const headingText = SchemeUI.element("div");
      headingText.append(SchemeUI.element("h3", "", headings[status][0]));
      headingText.append(SchemeUI.element("p", "", headings[status][1]));
      heading.append(headingText, SchemeUI.element("span", "count-pill", String(entries.length)));
      section.append(heading);
      if (entries.length === 0) {
        section.append(SchemeUI.element("p", "muted empty-group", "No listings in this group."));
      } else {
        const list = SchemeUI.element("div", "card-grid match-card-grid");
        entries.forEach((match) => {
          const card = SchemeUI.createScholarshipCard(match.scholarship);
          card.classList.add("match-result-card", "status-" + status);
          const legacyMeta = card.querySelector(".card-meta");
          if (legacyMeta) legacyMeta.remove();
          const resultsMeta = SchemeUI.element("div", "match-record-meta");
          resultsMeta.append(SchemeUI.element("span", "match-amount", match.scholarship.amount));
          const deadline = deadlinePresentation(match.scholarship.deadlineDate);
          resultsMeta.append(SchemeUI.element("span", deadline.className, deadline.label));
          const verifiedDate = match.scholarship.eligibilityVerified === true &&
            /^\d{4}-\d{2}-\d{2}$/.test(match.scholarship.lastVerified || "")
            ? new Date(match.scholarship.lastVerified + "T00:00:00Z")
            : null;
          const verificationLabel = verifiedDate && !Number.isNaN(verifiedDate.valueOf())
            ? "Verified " + new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(verifiedDate)
            : "Unverified";
          resultsMeta.append(SchemeUI.element("span",
            match.scholarship.eligibilityVerified === true ? "verification-badge is-verified" : "verification-badge",
            verificationLabel));
          const criteriaStrip = SchemeUI.element("div", "criteria-strip");
          criteriaStrip.setAttribute("role", "list");
          criteriaStrip.setAttribute("aria-label", "Criteria checks for " + match.scholarship.name);
          match.checks.forEach((check) => {
            const segment = SchemeUI.element("span", "criteria-segment state-" + check.state);
            const explanation = check.state === "match"
              ? check.label + ": matched"
              : check.state === "fail"
                ? check.label + ": " + (check.gap || statusNames[check.state])
                : check.label + ": " + (check.hint || statusNames[check.state]);
            segment.title = explanation;
            segment.setAttribute("role", "listitem");
            segment.setAttribute("aria-label", explanation);
            criteriaStrip.append(segment);
          });
          card.append(resultsMeta, criteriaStrip);
          list.append(card);
        });
        section.append(list);
      }
      groups.append(section);
    });
    $("#results-intro").textContent = "Results are sorted by known matching information. A listing is not an approval or guarantee.";
    results.hidden = false;
    SchemeConstellation.render(matches, $("#scheme-constellation"), $("#constellation-readout"), $("#constellation-card"));
    SchemeUI.observeReveals(results);
  }

  function initFind() {
    const form = $("#profile-form");
    const stateSelect = form.elements.namedItem("state");
    addOptions(stateSelect, states, "Select your state");
    const records = getRecords();
    if (!records) return;

    const steps = Array.from(form.querySelectorAll(".question-step"));
    const indicators = Array.from(document.querySelectorAll("[data-step-indicator]"));
    const nextButton = $("#step-next");
    const backButton = $("#step-back");
    const submitButton = $("#find-submit");
    const stepKicker = $("#step-kicker");
    const stepCount = $("#step-count");
    const slider = $("#income-slider");
    const incomeInput = $("#annual-income");
    const incomeOutput = $("#income-value");
    const incomeControls = $("#income-controls");
    const incomeOverScale = $("#income-over-scale");
    const stepNames = ["YOUR BASICS", "YOUR STUDIES", "INCOME & ACCESS"];
    let activeStep = 0;

    function setActiveStep(index, focusHeading) {
      activeStep = Math.max(0, Math.min(steps.length - 1, index));
      steps.forEach((step, stepIndex) => {
        const isCurrent = stepIndex === activeStep;
        step.hidden = !isCurrent;
        step.disabled = !isCurrent;
        if (isCurrent) step.classList.remove("step-enter");
      });
      indicators.forEach((indicator, stepIndex) => {
        indicator.classList.toggle("is-current", stepIndex === activeStep);
        indicator.classList.toggle("is-done", stepIndex < activeStep);
        if (stepIndex === activeStep) indicator.setAttribute("aria-current", "step");
        else indicator.removeAttribute("aria-current");
      });
      stepKicker.textContent = "STEP 0" + (activeStep + 1) + " OF 03 · " + stepNames[activeStep];
      stepCount.textContent = "0" + (activeStep + 1) + " / 03";
      backButton.hidden = activeStep === 0;
      nextButton.hidden = activeStep === steps.length - 1;
      submitButton.hidden = activeStep !== steps.length - 1;
      if (focusHeading) {
        const legend = steps[activeStep].querySelector("legend");
        if (legend) {
          legend.setAttribute("tabindex", "-1");
          legend.focus();
        }
      }
    }

    function formatIncome(value) {
      return "₹" + Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 });
    }

    function updateIncomeDisplay(value) {
      const numeric = Number(value);
      incomeOutput.textContent = value === "" || !Number.isFinite(numeric)
        ? "Choose an amount"
        : formatIncome(numeric);
      const sliderValue = Math.min(2000000, Math.max(0, numeric || 0));
      slider.value = String(sliderValue);
      const percent = sliderValue / 2000000 * 100;
      slider.style.setProperty("--range-fill", percent + "%");
      incomeOverScale.hidden = value === "" || !Number.isFinite(numeric) || numeric <= 2000000;
    }

    function setIncomeMode(choice, focusField) {
      const known = choice === "known";
      slider.disabled = !known;
      incomeInput.disabled = !known;
      incomeInput.required = known;
      incomeControls.classList.toggle("is-disabled", !known);
      if (!known) {
        incomeInput.value = "";
        incomeOutput.textContent = "Not shared";
        slider.style.setProperty("--range-fill", "0%");
        incomeOverScale.hidden = true;
      } else {
        updateIncomeDisplay(incomeInput.value);
        if (focusField !== false) incomeInput.focus();
      }
    }

    slider.addEventListener("input", () => {
      incomeInput.value = slider.value;
      updateIncomeDisplay(slider.value);
    });
    incomeInput.addEventListener("input", () => updateIncomeDisplay(incomeInput.value));
    form.querySelectorAll('input[name="incomeChoice"]').forEach((radio) => {
      radio.addEventListener("change", () => setIncomeMode(radio.value));
    });
    nextButton.addEventListener("click", () => {
      if (!steps[activeStep].reportValidity()) return;
      setActiveStep(activeStep + 1, true);
    });
    backButton.addEventListener("click", () => setActiveStep(activeStep - 1, true));

    // Refill the questionnaire from this browser's saved profile; nothing is sent to a server.
    let existing;
    try {
      existing = SchemeData.getProfile();
    } catch (error) {
      SchemeUI.addAlert(error.message, "error");
    }
    if (existing) {
      Object.entries(existing).forEach(([key, value]) => {
        const field = form.elements.namedItem(key);
        if (field && !Array.isArray(field) && ((value !== null && value !== undefined) || key === "disability")) {
          field.value = key === "disability" ? (value === true ? "yes" : value === false ? "no" : "unknown") : String(value);
        }
      });
      const incomeChoice = existing.annualIncome === null || existing.annualIncome === undefined ? "unknown" : "known";
      const radio = form.querySelector('input[name="incomeChoice"][value="' + incomeChoice + '"]');
      if (radio) {
        radio.checked = true;
        if (incomeChoice === "known") {
          incomeInput.value = String(existing.annualIncome);
          setIncomeMode("known");
          updateIncomeDisplay(incomeInput.value);
        } else {
          setIncomeMode("unknown");
        }
      }
      showMatchResults(existing, records);
    }
    setActiveStep(0, false);
    const query = new URLSearchParams(window.location.search);
    const requestedStep = Number(query.get("step"));
    if (Number.isInteger(requestedStep) && requestedStep >= 0 && requestedStep < steps.length) {
      setActiveStep(requestedStep, false);
      const requestedField = query.get("field");
      const field = requestedField ? form.elements.namedItem(requestedField) : null;
      if (field && typeof field.focus === "function") requestAnimationFrame(() => field.focus());
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!steps[activeStep].reportValidity()) return;
      const incomeChoice = form.querySelector('input[name="incomeChoice"]:checked');
      if (!incomeChoice) {
        form.querySelector('input[name="incomeChoice"]').reportValidity();
        return;
      }
      const incomeValue = incomeChoice.value === "unknown" ? null : Number(incomeInput.value);
      const profile = {
        state: form.elements.namedItem("state").value,
        category: form.elements.namedItem("category").value,
        gender: form.elements.namedItem("gender").value,
        courseLevel: form.elements.namedItem("courseLevel").value,
        stream: form.elements.namedItem("stream").value,
        annualIncome: incomeValue,
        percentage: Number(form.elements.namedItem("percentage").value),
        disability: form.elements.namedItem("disability").value === "yes" ? true :
          form.elements.namedItem("disability").value === "no" ? false : null
      };
      if ((profile.annualIncome !== null && (!Number.isFinite(profile.annualIncome) || profile.annualIncome < 0)) ||
          !Number.isFinite(profile.percentage) || profile.percentage < 0 || profile.percentage > 100) {
        SchemeUI.addAlert("Enter a valid income and a percentage from 0 to 100.", "error");
        return;
      }
      try {
        SchemeData.saveProfile(profile);
        showMatchResults(profile, records);
        $("#match-results").scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        SchemeUI.addAlert("Your profile could not be saved in this browser: " + error.message, "error");
      }
    });
    const personas = {
      priya: {
        state: "Karnataka", category: "OBC", gender: "Female", courseLevel: "UG",
        stream: "Engineering", annualIncome: 320000, percentage: 82, disability: false
      },
      arjun: {
        state: "Karnataka", category: "General", gender: "Male", courseLevel: "UG",
        stream: "Science", annualIncome: 400000, percentage: 91, disability: false
      },
      meera: {
        state: "Maharashtra", category: "SC", gender: "Female", courseLevel: "Diploma",
        stream: "Engineering", annualIncome: 180000, percentage: 68, disability: true
      }
    };
    document.querySelectorAll("[data-persona]").forEach((button) => {
      button.addEventListener("click", () => {
        const profile = personas[button.dataset.persona];
        if (!profile) return;
        Object.entries(profile).forEach(([key, value]) => {
          if (key !== "annualIncome" && key !== "disability") form.elements.namedItem(key).value = String(value);
        });
        form.elements.namedItem("disability").value = profile.disability ? "yes" : "no";
        form.querySelector('input[name="incomeChoice"][value="known"]').checked = true;
        incomeInput.value = String(profile.annualIncome);
        setIncomeMode("known", false);
        updateIncomeDisplay(incomeInput.value);
        setActiveStep(0, false);
        try {
          SchemeData.saveProfile(profile);
          showMatchResults(profile, records);
          $("#match-results").scrollIntoView({ behavior: "smooth", block: "start" });
        } catch (error) {
          SchemeUI.addAlert("This profile could not be saved in this browser: " + error.message, "error");
        }
      });
    });
    $("#edit-profile").addEventListener("click", () => {
      setActiveStep(0, false);
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      form.elements.namedItem("state").focus();
    });
  }

  function initBrowse() {
    const records = getRecords();
    if (!records) return;
    addOptions($("#filter-state"), [...new Set(records.map((item) => item.state).filter(Boolean))], "All states");
    addOptions($("#filter-provider"), [...new Set(records.map((item) => item.provider))], "All providers");
    addOptions($("#filter-course"), [...new Set(records.flatMap((item) => item.courseLevels || []))], "All levels");
    addOptions($("#filter-category"), [...new Set(records.flatMap((item) => item.categories || []))], "All categories");
    addOptions($("#filter-gender"), [...new Set(records.map((item) => item.gender).filter((value) => value && value !== "Any"))], "All genders");

    // Apply every selected filter to the same record, so filters combine rather than replace each other.
    function render() {
      const query = $("#filter-search").value.trim().toLowerCase();
      const filters = {
        state: $("#filter-state").value,
        provider: $("#filter-provider").value,
        course: $("#filter-course").value,
        category: $("#filter-category").value,
        gender: $("#filter-gender").value
      };
      const filtered = records.filter((item) => {
        const searchable = [item.name, item.provider, item.state, item.description,
          ...(item.categories || []), ...(item.courseLevels || []), ...(item.streams || [])]
          .join(" ").toLowerCase();
        return (!query || searchable.includes(query)) &&
          (!filters.state || item.state === filters.state) &&
          (!filters.provider || item.provider === filters.provider) &&
          (!filters.course || (item.courseLevels || []).includes(filters.course)) &&
          (!filters.category || (item.categories || []).includes(filters.category)) &&
          (!filters.gender || item.gender === filters.gender);
      });
      $("#browse-count").textContent = filtered.length + (filtered.length === 1 ? " listing" : " listings");
      const list = $("#browse-list");
      list.replaceChildren();
      filtered.forEach((record) => list.append(SchemeUI.createScholarshipCard(record)));
      $("#browse-empty").hidden = filtered.length !== 0;
    }

    $("#filters-form").addEventListener("input", render);
    $("#filters-form").addEventListener("change", render);
    $("#clear-filters").addEventListener("click", () => {
      $("#filters-form").reset();
      render();
      $("#filter-search").focus();
    });
    render();
  }

  function appendDetailRow(list, label, value) {
    const row = SchemeUI.element("div", "detail-row");
    row.append(SchemeUI.element("dt", "", label), SchemeUI.element("dd", "", value));
    list.append(row);
  }

  function initDetails() {
    const container = $("#scholarship-details");
    const id = new URLSearchParams(window.location.search).get("id");
    const records = getRecords();
    if (!records) return;
    const scholarship = records.find((item) => item.id === id);
    if (!scholarship) {
      const empty = SchemeUI.element("div", "empty-state");
      empty.append(SchemeUI.element("span", "empty-icon", "⌕"));
      empty.append(SchemeUI.element("h1", "", "Listing not found"));
      empty.append(SchemeUI.element("p", "", "This listing may have been removed or the link may be incorrect."));
      const link = SchemeUI.element("a", "button button-primary", "Browse scholarships");
      link.href = "browse.html";
      empty.append(link);
      container.append(empty);
      return;
    }

    const profile = SchemeData.getProfile() || {};
    const evaluation = SchemeMatcher.evaluateScholarship(scholarship, profile);
    const checks = evaluation.checks.slice();
    if (scholarship.eligibilityVerified === true &&
        !checks.some((check) => check.label === "Source verification")) {
      checks.push({ label: "Source verification", state: "match" });
    }
    const back = SchemeUI.element("a", "back-link", "← Back to browse");
    back.href = "browse.html";
    const header = SchemeUI.element("div", "details-header panel");
    const tags = SchemeUI.element("div", "card-topline");
    tags.append(SchemeUI.element("span", scholarship.isDemoOnly ? "tag tag-demo" : "tag", scholarship.isDemoOnly ? "DEMO ONLY" : scholarship.state));
    const verifiedDate = scholarship.eligibilityVerified === true &&
      /^\d{4}-\d{2}-\d{2}$/.test(scholarship.lastVerified || "")
      ? new Date(scholarship.lastVerified + "T00:00:00Z")
      : null;
    const verificationLabel = verifiedDate && !Number.isNaN(verifiedDate.valueOf())
      ? "Verified " + new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(verifiedDate)
      : "Unverified";
    tags.append(SchemeUI.element("span",
      scholarship.eligibilityVerified === true ? "status-badge is-verified" : "status-badge",
      verificationLabel));
    header.append(tags, SchemeUI.element("h1", "", scholarship.name), SchemeUI.element("p", "detail-provider", scholarship.provider), SchemeUI.element("p", "detail-description", scholarship.description));

    const columns = SchemeUI.element("div", "details-columns");
    const main = SchemeUI.element("div", "details-main");
    const eligibility = SchemeUI.element("section", "panel detail-panel");
    eligibility.append(SchemeUI.element("h2", "", "Eligibility breakdown"));
    const breakdown = SchemeUI.element("div", "eligibility-breakdown");
    const stepFields = {
      State: [0, "state"],
      Category: [0, "category"],
      Gender: [0, "gender"],
      "Course level": [1, "courseLevel"],
      Stream: [1, "stream"],
      "Family income": [2, "incomeChoice"],
      "Academic percentage": [1, "percentage"],
      "Disability requirement": [2, "disability"]
    };
    const profileValues = {
      State: profile.state,
      Category: profile.category,
      Gender: profile.gender,
      "Course level": profile.courseLevel,
      Stream: profile.stream,
      "Family income": profile.annualIncome === null || profile.annualIncome === undefined
        ? null : "₹" + Number(profile.annualIncome).toLocaleString("en-IN"),
      "Academic percentage": profile.percentage === null || profile.percentage === undefined
        ? null : profile.percentage + "%",
      "Disability requirement": profile.disability === true ? "Yes" :
        profile.disability === false ? "No" : null,
      "Source verification": scholarship.eligibilityVerified === true ? "Verified" : "Not verified"
    };
    const requirements = {
      State: scholarship.state || "No state restriction",
      Category: Array.isArray(scholarship.categories) ? scholarship.categories.join(", ") : "No category restriction",
      Gender: scholarship.gender || "Any gender",
      "Course level": Array.isArray(scholarship.courseLevels) ? scholarship.courseLevels.join(", ") : "Not specified",
      Stream: Array.isArray(scholarship.streams) ? scholarship.streams.join(", ") : "Not specified",
      "Family income": scholarship.maxFamilyIncome === null || scholarship.maxFamilyIncome === undefined
        ? "Not specified" : "Up to ₹" + Number(scholarship.maxFamilyIncome).toLocaleString("en-IN"),
      "Academic percentage": scholarship.minPercentage === null || scholarship.minPercentage === undefined
        ? "No minimum specified" : "At least " + scholarship.minPercentage + "%",
      "Disability requirement": scholarship.disabilityOnly === true ? "Requires a student with a disability" :
        scholarship.disabilityOnly === false ? "No disability restriction" : "Not specified",
      "Source verification": "Current official notice"
    };
    const iconPaths = {
      match: "M3 8l3.1 3.1L13 4.5",
      unknown: "M8 4.2a3.1 3.1 0 0 1 3.1 3.1c0 2-3.1 2.3-3.1 4.1M8 14.2v.1",
      fail: "M4.5 4.5l7 7m0-7l-7 7"
    };
    checks.forEach((check) => {
      const row = SchemeUI.element("article", "eligibility-check state-" + check.state);
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 16 16");
      icon.setAttribute("role", "img");
      icon.setAttribute("aria-label", check.state === "match" ? "Criterion matches" :
        check.state === "fail" ? "Criterion does not match" : "Criterion needs checking");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", iconPaths[check.state]);
      icon.append(path);
      const content = SchemeUI.element("div", "eligibility-check-content");
      content.append(SchemeUI.element("h3", "", check.label));
      const yourValue = profileValues[check.label] || "Not provided";
      const requiredValue = requirements[check.label] || "See official notice";
      content.append(SchemeUI.element("p", "eligibility-values",
        "You: " + yourValue + " · Required: " + requiredValue));
      if (check.gap) {
        content.append(SchemeUI.element("p", "eligibility-explanation is-gap", check.gap));
      } else if (check.hint) {
        const explanation = SchemeUI.element("p", "eligibility-explanation");
        const stepField = stepFields[check.label];
        if (stepField) {
          const hintLink = SchemeUI.element("a", "detail-hint-link", check.hint);
          hintLink.href = "find.html?step=" + stepField[0] + "&field=" +
            encodeURIComponent(stepField[1]) + "#profile-form";
          explanation.append(hintLink);
        } else {
          const sourceUrl = SchemeUI.validHttpUrl(scholarship.sourceUrl) ||
            SchemeUI.validHttpUrl(scholarship.officialLink);
          if (sourceUrl) {
            const hintLink = SchemeUI.element("a", "detail-hint-link", check.hint);
            hintLink.href = sourceUrl;
            hintLink.target = "_blank";
            hintLink.rel = "noopener noreferrer";
            explanation.append(hintLink);
          } else {
            explanation.textContent = check.hint;
          }
        }
        content.append(explanation);
      }
      row.append(icon, content);
      breakdown.append(row);
    });
    eligibility.append(breakdown);
    if (scholarship.criteriaNotes) {
      const notes = SchemeUI.element("aside", "criteria-notes");
      notes.append(SchemeUI.element("strong", "", "Also required"));
      notes.append(SchemeUI.element("p", "", scholarship.criteriaNotes));
      eligibility.append(notes);
    }
    main.append(eligibility);

    const docsPanel = SchemeUI.element("section", "panel detail-panel readiness-panel");
    docsPanel.append(SchemeUI.element("h2", "", "Application readiness"));
    const readinessHeader = SchemeUI.element("div", "readiness-header");
    const readiness = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    readiness.setAttribute("viewBox", "0 0 72 72");
    readiness.setAttribute("class", "readiness-ring");
    readiness.setAttribute("role", "img");
    const readinessTrack = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    readinessTrack.setAttribute("class", "readiness-track");
    readinessTrack.setAttribute("cx", "36");
    readinessTrack.setAttribute("cy", "36");
    readinessTrack.setAttribute("r", "28");
    const readinessProgress = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    readinessProgress.setAttribute("class", "readiness-progress");
    readinessProgress.setAttribute("cx", "36");
    readinessProgress.setAttribute("cy", "36");
    readinessProgress.setAttribute("r", "28");
    readinessProgress.setAttribute("transform", "rotate(-90 36 36)");
    const circumference = 2 * Math.PI * 28;
    readinessProgress.style.strokeDasharray = String(circumference);
    const readinessValue = document.createElementNS("http://www.w3.org/2000/svg", "text");
    readinessValue.setAttribute("class", "readiness-value");
    readinessValue.setAttribute("x", "36");
    readinessValue.setAttribute("y", "40");
    readinessValue.setAttribute("text-anchor", "middle");
    readiness.append(readinessTrack, readinessProgress, readinessValue);
    readinessHeader.append(readiness);
    readinessHeader.append(SchemeUI.element("p", "muted", "Track the items you have prepared. Required documents vary by scheme."));
    docsPanel.append(readinessHeader);
    const checklist = SchemeUI.element("div", "document-checklist");
    let previous = {};
    try {
      previous = SchemeData.getChecklist(scholarship.id);
    } catch (error) {
      SchemeUI.addAlert("Saved readiness checklist could not be read: " + error.message, "error");
    }
    const checklistItems = [];
    function updateReadiness() {
      const completed = checklistItems.filter((checkbox) => checkbox.checked).length;
      const percent = checklistItems.length ? Math.round(completed / checklistItems.length * 100) : 0;
      readinessProgress.style.strokeDashoffset = String(circumference * (1 - percent / 100));
      readinessValue.textContent = percent + "%";
      readiness.setAttribute("aria-label", "Application readiness: " + percent + " percent");
    }
    scholarship.documents.forEach((documentName, index) => {
      const label = SchemeUI.element("label", "checklist-item");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(previous[index]);
      checklistItems.push(checkbox);
      checkbox.addEventListener("change", () => {
        try {
          const state = SchemeData.getChecklist(scholarship.id);
          state[index] = checkbox.checked;
          SchemeData.setChecklist(scholarship.id, state);
          updateReadiness();
        } catch (error) {
          checkbox.checked = !checkbox.checked;
          SchemeUI.addAlert("Checklist could not be saved: " + error.message, "error");
        }
      });
      label.append(checkbox, SchemeUI.element("span", "", documentName));
      checklist.append(label);
    });
    docsPanel.append(checklist);
    updateReadiness();
    main.append(docsPanel);

    const aside = SchemeUI.element("aside", "details-aside");
    const action = SchemeUI.element("section", "panel action-panel");
    action.append(SchemeUI.element("h2", "", "Opportunity details"));
    action.append(SchemeUI.element("span", "eyebrow", "Award amount"));
    action.append(SchemeUI.element("p", "detail-highlight", SchemeUI.formatAmount(scholarship.amount)));
    action.append(SchemeUI.element("span", "eyebrow", "Application deadline"));
    const deadline = deadlinePresentation(scholarship.deadlineDate);
    action.append(SchemeUI.element("span", deadline.className, deadline.label));
    const officialUrl = SchemeUI.validHttpUrl(scholarship.officialLink);
    const noticeUrl = SchemeUI.validHttpUrl(scholarship.sourceUrl);
    const primaryUrl = noticeUrl || officialUrl;
    if (primaryUrl) {
      const link = SchemeUI.element("a", "button button-primary button-full",
        noticeUrl ? "Open official notice ↗" : "Open official scheme page ↗");
      link.href = primaryUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      action.append(link);
      if (noticeUrl && officialUrl && noticeUrl !== officialUrl) {
        const homepage = SchemeUI.element("a", "text-link", "Official scheme homepage ↗");
        homepage.href = officialUrl;
        homepage.target = "_blank";
        homepage.rel = "noopener noreferrer";
        action.append(homepage);
      }
    } else {
      const unavailable = SchemeUI.element("p", "notice-muted", "No official link is available.");
      action.append(unavailable);
    }
    const printButton = SchemeUI.element("button", "button button-outline button-full", "Print / Save as PDF");
    printButton.type = "button";
    printButton.addEventListener("click", () => window.print());
    action.append(printButton);
    action.append(SchemeUI.element("p", "small-note",
      scholarship.isDemoOnly ? "Fictional practice record. Do not apply." : "This prototype does not submit applications."));
    const plainUrl = noticeUrl || officialUrl;
    if (plainUrl) action.append(SchemeUI.element("p", "print-official-url", "Official source: " + plainUrl));
    aside.append(action);
    columns.append(main, aside);
    const savedProfile = SchemeUI.element("section", "print-profile-summary");
    savedProfile.append(SchemeUI.element("h2", "", "Student profile"));
    const profileRows = SchemeUI.element("dl", "detail-list");
    const printedProfile = [
      ["State", profile.state],
      ["Category", profile.category],
      ["Gender", profile.gender],
      ["Course level", profile.courseLevel],
      ["Stream", profile.stream],
      ["Annual family income", profile.annualIncome === null || profile.annualIncome === undefined
        ? "Not provided" : "₹" + Number(profile.annualIncome).toLocaleString("en-IN")],
      ["Academic percentage", profile.percentage === null || profile.percentage === undefined
        ? "Not provided" : profile.percentage + "%"],
      ["Disability", profile.disability === true ? "Yes" : profile.disability === false ? "No" : "Not provided"]
    ];
    printedProfile.forEach(([label, value]) => appendDetailRow(profileRows, label, value || "Not provided"));
    savedProfile.append(profileRows);
    const printedDate = SchemeUI.element("p", "print-meta",
      "Printed " + new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date()));
    container.append(back, header, savedProfile, columns, printedDate);
  }

  function initSaved() {
    const records = getRecords();
    if (!records) return;
    const list = $("#saved-list");
    function render() {
      const ids = SchemeData.getSaved();
      const items = ids.map((id) => records.find((item) => item.id === id)).filter(Boolean);
      list.replaceChildren();
      items.forEach((record) => list.append(SchemeUI.createScholarshipCard(record, { onSavedChange: render })));
      $("#saved-empty").hidden = items.length !== 0;
    }
    render();
  }

  function createId(name, records) {
    const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "scholarship";
    let id = base;
    let number = 2;
    const existing = new Set(records.map((item) => item.id));
    while (existing.has(id)) id = base + "-" + number++;
    return id;
  }

  function parseList(value) {
    const items = value.split(",").map((item) => item.trim()).filter(Boolean);
    return items.length ? items : null;
  }

  function initAdmin() {
    // This PIN is a classroom gate only; it is deliberately not treated as secure authentication.
    const pinForm = $("#pin-form");
    const login = $("#admin-login");
    const dashboard = $("#admin-dashboard");
    const form = $("#scholarship-form");
    let records = getRecords();
    if (!records) return;

    function renderRows() {
      const body = $("#admin-records");
      body.replaceChildren();
      records.forEach((record) => {
        const row = document.createElement("tr");
        [record.name, record.provider, record.state,
          record.eligibilityVerified ? "Verified · " + record.lastVerified : "Unverified"].forEach((text) => {
          row.append(SchemeUI.element("td", "", text));
        });
        const actions = document.createElement("td");
        const edit = SchemeUI.element("button", "table-button", "Edit");
        edit.type = "button";
        edit.addEventListener("click", () => startEdit(record));
        const remove = SchemeUI.element("button", "table-button table-button-danger", "Delete");
        remove.type = "button";
        remove.addEventListener("click", () => {
          if (!window.confirm("Delete “" + record.name + "” from this browser?")) return;
          try {
            records = records.filter((item) => item.id !== record.id);
            SchemeData.saveScholarships(records);
            form.hidden = true;
            renderRows();
            SchemeUI.addAlert("Scholarship deleted from this browser.", "success");
          } catch (error) {
            SchemeUI.addAlert("The record could not be deleted: " + error.message, "error");
          }
        });
        actions.append(edit, remove);
        row.append(actions);
        body.append(row);
      });
    }

    function startEdit(record) {
      form.reset();
      const fields = form.elements;
      fields.namedItem("id").value = record.id;
      fields.namedItem("name").value = record.name;
      fields.namedItem("provider").value = record.provider;
      fields.namedItem("state").value = record.state;
      fields.namedItem("categories").value = (record.categories || []).join(", ");
      fields.namedItem("gender").value = record.gender || "";
      fields.namedItem("courseLevels").value = (record.courseLevels || []).join(", ");
      fields.namedItem("streams").value = (record.streams || []).join(", ");
      fields.namedItem("maxFamilyIncome").value = record.maxFamilyIncome === null ? "" : record.maxFamilyIncome;
      fields.namedItem("minPercentage").value = record.minPercentage === null ? "" : record.minPercentage;
      fields.namedItem("disabilityOnly").value = record.disabilityOnly === null ? "" : String(record.disabilityOnly);
      fields.namedItem("amount").value = record.amount;
      fields.namedItem("amountValue").value = record.amountValue === null ? "" : record.amountValue;
      fields.namedItem("deadline").value = record.deadline;
      fields.namedItem("deadlineDate").value = record.deadlineDate || "";
      fields.namedItem("documents").value = record.documents.join("\n");
      fields.namedItem("officialLink").value = record.officialLink;
      fields.namedItem("sourceUrl").value = record.sourceUrl || "";
      fields.namedItem("criteriaNotes").value = record.criteriaNotes;
      fields.namedItem("description").value = record.description;
      $("#record-form-title").textContent = "Edit scholarship";
      form.hidden = false;
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function openDashboard() {
      login.hidden = true;
      dashboard.hidden = false;
      renderRows();
    }

    let adminSessionOpen = false;
    function readAdminSession() {
      try {
        adminSessionOpen = sessionStorage.getItem("schemesathi.admin.demo") === "true";
      } catch (error) {
        SchemeUI.addAlert("Session storage is unavailable; the data desk will stay open only in this tab.", "warning");
      }
      return adminSessionOpen;
    }
    function writeAdminSession(open) {
      adminSessionOpen = open;
      try {
        if (open) sessionStorage.setItem("schemesathi.admin.demo", "true");
        else sessionStorage.removeItem("schemesathi.admin.demo");
      } catch (error) {
        SchemeUI.addAlert("Session storage is unavailable; the data desk will stay open only in this tab.", "warning");
      }
    }
    if (readAdminSession()) openDashboard();
    pinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if ($("#admin-pin").value !== "1234") {
        SchemeUI.addAlert("That PIN is not correct. Use the college demo PIN shown above.", "error");
        return;
      }
      writeAdminSession(true);
      $("#admin-pin").value = "";
      openDashboard();
    });
    $("#admin-logout").addEventListener("click", () => {
      writeAdminSession(false);
      dashboard.hidden = true;
      login.hidden = false;
      form.hidden = true;
    });
    $("#new-record").addEventListener("click", () => {
      form.reset();
      form.elements.namedItem("id").value = "";
      form.elements.namedItem("amount").value = "Check official portal";
      form.elements.namedItem("amountValue").value = "";
      form.elements.namedItem("deadline").value = "Check official portal";
      form.elements.namedItem("deadlineDate").value = "";
      $("#record-form-title").textContent = "Add scholarship";
      form.hidden = false;
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#cancel-record").addEventListener("click", () => { form.hidden = true; });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const id = data.get("id");
      const previous = records.find((item) => item.id === id);
      const income = data.get("maxFamilyIncome");
      const percentage = data.get("minPercentage");
      const disability = data.get("disabilityOnly");
      const record = {
        id: previous ? previous.id : createId(data.get("name"), records),
        name: data.get("name").trim(),
        provider: data.get("provider").trim(),
        state: data.get("state").trim(),
        categories: parseList(data.get("categories")),
        gender: data.get("gender").trim() || null,
        courseLevels: parseList(data.get("courseLevels")),
        streams: parseList(data.get("streams")),
        maxFamilyIncome: income === "" ? null : Number(income),
        minPercentage: percentage === "" ? null : Number(percentage),
        disabilityOnly: disability === "" ? null : disability === "true",
        amount: data.get("amount").trim(),
        deadline: data.get("deadline").trim(),
        documents: data.get("documents").split("\n").map((item) => item.trim()).filter(Boolean),
        officialLink: data.get("officialLink").trim(),
        description: data.get("description").trim(),
        amountValue: data.get("amountValue") === "" ? null : Number(data.get("amountValue")),
        deadlineDate: data.get("deadlineDate") || null,
        criteriaNotes: data.get("criteriaNotes").trim(),
        sourceUrl: data.get("sourceUrl").trim() || null,
        eligibilityVerified: false,
        lastVerified: null,
        isDemoOnly: false
      };
      try {
        SchemeData.validateScholarship(record);
        const next = previous ? records.map((item) => item.id === id ? record : item) : records.concat(record);
        SchemeData.saveScholarships(next);
        records = next;
        form.hidden = true;
        renderRows();
        SchemeUI.addAlert(previous ? "Scholarship updated in this browser." : "Scholarship added to this browser.", "success");
      } catch (error) {
        SchemeUI.addAlert("The record could not be saved: " + error.message, "error");
      }
    });
    $("#reset-data").addEventListener("click", () => {
      if (!window.confirm("Reset all scholarship records in this browser to the starter dataset?")) return;
      try {
        records = SchemeData.resetScholarships();
        form.hidden = true;
        renderRows();
        SchemeUI.addAlert("Starter dataset restored.", "success");
      } catch (error) {
        SchemeUI.addAlert("The starter dataset could not be restored: " + error.message, "error");
      }
    });
    $("#export-data").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = SchemeUI.element("a");
      link.href = url;
      link.download = "schemesathi-scholarships.json";
      link.click();
      URL.revokeObjectURL(url);
      SchemeUI.addAlert("Scholarship data exported as JSON.", "success");
    });
    $("#import-data").addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!Array.isArray(imported)) throw new Error("The JSON file must contain a list of scholarships.");
          const normalized = imported.map(SchemeData.normalizeScholarship);
          normalized.forEach(SchemeData.validateScholarship);
          SchemeData.saveScholarships(normalized);
          records = normalized;
          form.hidden = true;
          renderRows();
          SchemeUI.addAlert("Imported " + records.length + " scholarship records.", "success");
        } catch (error) {
          SchemeUI.addAlert("Import failed: " + error.message, "error");
        }
        event.target.value = "";
      };
      reader.onerror = () => {
        SchemeUI.addAlert("The selected file could not be read.", "error");
        event.target.value = "";
      };
      reader.readAsText(file);
    });
  }

  try {
    const page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "find") initFind();
    if (page === "browse") initBrowse();
    if (page === "details") initDetails();
    if (page === "saved") initSaved();
    if (page === "admin") initAdmin();
  } catch (error) {
    SchemeUI.addAlert("This page could not load its data: " + error.message, "error");
    console.error(error);
  }
}());
