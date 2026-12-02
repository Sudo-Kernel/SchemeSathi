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

  function initHome() {
    const records = getRecords();
    if (!records) return;
    const total = document.querySelector('[data-stat="total"]');
    const providers = document.querySelector('[data-stat="providers"]');
    if (total) total.textContent = String(records.length);
    if (providers) providers.textContent = String(new Set(records.map((record) => record.provider)).size);
    const featured = $("#featured-list");
    records.slice(0, 3).forEach((record) => featured.append(SchemeUI.createScholarshipCard(record)));
  }

  function showMatchResults(profile, records) {
    const results = $("#match-results");
    const groups = $("#match-groups");
    groups.replaceChildren();
    // The matcher returns an explanation for every result so students can see unknowns and mismatches.
    const matches = SchemeMatcher.matchScholarships(records, profile);
    const headings = {
      eligible: ["Eligible (demo only)", "Every known criterion matches this fictional practice record."],
      "possibly-eligible": ["Possibly eligible", "Some details are unknown or the source record is not verified."],
      "not-matched": ["Not matched", "At least one known criterion does not match your profile."]
    };

    ["eligible", "possibly-eligible", "not-matched"].forEach((status) => {
      const entries = matches.filter((match) => match.status === status);
      const section = SchemeUI.element("section", "match-group");
      const heading = SchemeUI.element("div", "match-group-heading");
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
          const explanation = SchemeUI.element("ul", "check-list match-checks");
          match.checks.forEach((check) => {
            const item = SchemeUI.element("li", "check-" + check.state);
            const symbol = check.state === "match" ? "✓" : (check.state === "fail" ? "×" : "!");
            item.append(SchemeUI.element("span", "check-symbol", symbol));
            item.append(SchemeUI.element("span", "", check.label + (check.state === "match" ? " matches" : check.state === "fail" ? " does not match" : " unknown")));
            explanation.append(item);
          });
          card.append(explanation);
          list.append(card);
        });
        section.append(list);
      }
      groups.append(section);
    });
    $("#results-intro").textContent = "Results are sorted by known matching information. A listing is not an approval or guarantee.";
    results.hidden = false;
  }

  function initFind() {
    const form = $("#profile-form");
    const stateSelect = form.elements.namedItem("state");
    addOptions(stateSelect, states, "Select your state");
    const records = getRecords();
    if (!records) return;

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
        if (field && value !== null && value !== undefined) {
          field.value = key === "disability" ? (value === true ? "yes" : value === false ? "no" : "unknown") : String(value);
        }
      });
      showMatchResults(existing, records);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const profile = {
        state: data.get("state"),
        category: data.get("category"),
        gender: data.get("gender"),
        courseLevel: data.get("courseLevel"),
        stream: data.get("stream"),
        annualIncome: Number(data.get("annualIncome")),
        percentage: Number(data.get("percentage")),
        disability: data.get("disability") === "yes" ? true : data.get("disability") === "no" ? false : null
      };
      if (!Number.isFinite(profile.annualIncome) || profile.annualIncome < 0 ||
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
    $("#edit-profile").addEventListener("click", () => {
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

    const back = SchemeUI.element("a", "back-link", "← Back to browse");
    back.href = "browse.html";
    const header = SchemeUI.element("div", "details-header panel");
    const tags = SchemeUI.element("div", "card-topline");
    tags.append(SchemeUI.element("span", scholarship.isDemoOnly ? "tag tag-demo" : "tag", scholarship.isDemoOnly ? "DEMO ONLY" : scholarship.state));
    tags.append(SchemeUI.element("span", scholarship.eligibilityVerified ? "status-badge status-demo" : "status-badge", scholarship.eligibilityVerified ? "Fictional demo criteria" : "Sample data · not verified"));
    header.append(tags, SchemeUI.element("h1", "", scholarship.name), SchemeUI.element("p", "detail-provider", scholarship.provider), SchemeUI.element("p", "detail-description", scholarship.description));

    const columns = SchemeUI.element("div", "details-columns");
    const main = SchemeUI.element("div", "details-main");
    const eligibility = SchemeUI.element("section", "panel detail-panel");
    eligibility.append(SchemeUI.element("h2", "", "Eligibility information"));
    const list = SchemeUI.element("dl", "detail-list");
    appendDetailRow(list, "State / scope", scholarship.state || "Unknown");
    appendDetailRow(list, "Categories", SchemeUI.formatList(scholarship.categories));
    appendDetailRow(list, "Gender", scholarship.gender || "Unknown — check the official portal");
    appendDetailRow(list, "Course levels", SchemeUI.formatList(scholarship.courseLevels));
    appendDetailRow(list, "Streams", SchemeUI.formatList(scholarship.streams));
    appendDetailRow(list, "Maximum family income", scholarship.maxFamilyIncome === null ? "Unknown — check the official portal" : "₹" + scholarship.maxFamilyIncome.toLocaleString("en-IN"));
    appendDetailRow(list, "Minimum percentage", scholarship.minPercentage === null ? "Unknown — check the official portal" : scholarship.minPercentage + "%");
    appendDetailRow(list, "Disability-only requirement", scholarship.disabilityOnly === null ? "Unknown — check the official portal" : scholarship.disabilityOnly ? "Yes" : "No");
    eligibility.append(list);
    main.append(eligibility);

    const docsPanel = SchemeUI.element("section", "panel detail-panel");
    docsPanel.append(SchemeUI.element("h2", "", "Documents checklist"));
    docsPanel.append(SchemeUI.element("p", "muted", "Checklist status is saved in this browser. Check the official notice for the actual required documents."));
    const checklist = SchemeUI.element("div", "document-checklist");
    // Each checkbox is saved under this scholarship's ID and restored on the next visit.
    const previous = SchemeData.getChecklist(scholarship.id);
    scholarship.documents.forEach((documentName, index) => {
      const label = SchemeUI.element("label", "checklist-item");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(previous[index]);
      checkbox.addEventListener("change", () => {
        const state = SchemeData.getChecklist(scholarship.id);
        state[index] = checkbox.checked;
        try {
          SchemeData.setChecklist(scholarship.id, state);
        } catch (error) {
          checkbox.checked = !checkbox.checked;
          SchemeUI.addAlert("Checklist could not be saved: " + error.message, "error");
        }
      });
      label.append(checkbox, SchemeUI.element("span", "", documentName));
      checklist.append(label);
    });
    docsPanel.append(checklist);
    main.append(docsPanel);

    const aside = SchemeUI.element("aside", "details-aside");
    const action = SchemeUI.element("section", "panel action-panel");
    action.append(SchemeUI.element("h2", "", "Opportunity details"));
    action.append(SchemeUI.element("span", "eyebrow", "Award amount"));
    action.append(SchemeUI.element("p", "detail-highlight", SchemeUI.formatAmount(scholarship.amount)));
    action.append(SchemeUI.element("span", "eyebrow", "Application deadline"));
    action.append(SchemeUI.element("p", "detail-highlight", scholarship.deadline));
    action.append(SchemeUI.element("p", "verification-note", "Last verified: " + scholarship.lastVerified));
    const officialUrl = SchemeUI.validHttpUrl(scholarship.officialLink);
    if (officialUrl) {
      const link = SchemeUI.element("a", "button button-primary button-full", "Apply on Official Website ↗");
      link.href = officialUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      action.append(link);
    } else {
      const unavailable = SchemeUI.element("p", "notice-muted", "No official link is available for this fictional practice record.");
      action.append(unavailable);
    }
    action.append(SchemeUI.element("p", "small-note", scholarship.isDemoOnly ? "This record is fictional. Do not apply." : "This prototype does not submit applications."));
    aside.append(action);
    columns.append(main, aside);
    container.append(back, header, columns);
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
        [record.name, record.provider, record.state, record.eligibilityVerified ? "Demo record only" : "Sample · unverified"].forEach((text) => {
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
      fields.namedItem("deadline").value = record.deadline;
      fields.namedItem("documents").value = record.documents.join("\n");
      fields.namedItem("officialLink").value = record.officialLink;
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

    if (sessionStorage.getItem("schemesathi.admin.demo") === "true") openDashboard();
    pinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if ($("#admin-pin").value !== "1234") {
        SchemeUI.addAlert("That PIN is not correct. Use the college demo PIN shown above.", "error");
        return;
      }
      sessionStorage.setItem("schemesathi.admin.demo", "true");
      $("#admin-pin").value = "";
      openDashboard();
    });
    $("#admin-logout").addEventListener("click", () => {
      sessionStorage.removeItem("schemesathi.admin.demo");
      dashboard.hidden = true;
      login.hidden = false;
      form.hidden = true;
    });
    $("#new-record").addEventListener("click", () => {
      form.reset();
      form.elements.namedItem("id").value = "";
      form.elements.namedItem("amount").value = "Check official portal";
      form.elements.namedItem("deadline").value = "Check official portal";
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
        eligibilityVerified: previous ? previous.eligibilityVerified : false,
        lastVerified: previous ? previous.lastVerified : "Not verified",
        isDemoOnly: previous ? previous.isDemoOnly : false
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
          imported.forEach(SchemeData.validateScholarship);
          SchemeData.saveScholarships(imported);
          records = imported;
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
