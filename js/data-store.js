// A small storage layer keeps browser persistence in one place.
(function () {
  "use strict";

  const KEYS = {
    scholarships: "schemesathi.scholarships.v1",
    profile: "schemesathi.profile.v1",
    saved: "schemesathi.saved.v1",
    checklist: "schemesathi.checklist.v1"
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function isText(value) {
    return typeof value === "string";
  }

  function isStringListOrUnknown(value) {
    return value === null || (Array.isArray(value) && value.every(isText));
  }

  function isNullableNumber(value) {
    return value === null || (typeof value === "number" && Number.isFinite(value) && value >= 0);
  }

  // Validate both imported and saved records before the UI uses their content.
  function validateScholarship(record) {
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      throw new Error("Each scholarship must be an object.");
    }

    const textFields = [
      "id", "name", "provider", "state", "amount", "deadline",
      "description", "lastVerified"
    ];
    if (!textFields.every((field) => isText(record[field]) && record[field].trim())) {
      throw new Error("A scholarship is missing a required text field.");
    }
    if (!isText(record.officialLink)) throw new Error("The official website URL must be text.");
    if (!isStringListOrUnknown(record.categories) ||
        !isStringListOrUnknown(record.courseLevels) ||
        !isStringListOrUnknown(record.streams)) {
      throw new Error("Categories, course levels and streams must be text lists or unknown (null).");
    }
    if (!(record.gender === null || isText(record.gender))) {
      throw new Error("Gender must be text or unknown (null).");
    }
    if (!isNullableNumber(record.maxFamilyIncome) || !isNullableNumber(record.minPercentage) ||
        (record.minPercentage !== null && record.minPercentage > 100) ||
        !(record.disabilityOnly === null || typeof record.disabilityOnly === "boolean")) {
      throw new Error("Income, percentage or disability criteria have an invalid value.");
    }
    if (!Array.isArray(record.documents) || !record.documents.every(isText)) {
      throw new Error("Documents must be a list of text.");
    }
    if (typeof record.eligibilityVerified !== "boolean" || typeof record.isDemoOnly !== "boolean") {
      throw new Error("Verification flags must be true or false.");
    }
    if (record.isDemoOnly && !record.name.startsWith("DEMO ONLY:")) {
      throw new Error("A fictional record must have a name beginning with “DEMO ONLY:”.");
    }
    if (record.eligibilityVerified && !record.isDemoOnly) {
      throw new Error("Sample opportunities cannot be marked eligible as verified.");
    }
    if (record.officialLink) {
      let url;
      try {
        url = new URL(record.officialLink);
      } catch (error) {
        throw new Error("The official website URL is invalid.");
      }
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        throw new Error("Official website links must use HTTP or HTTPS.");
      }
    }
    return record;
  }

  function readJson(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return clone(fallback);
    try {
      return JSON.parse(raw);
    } catch (error) {
      throw new Error("Saved browser data could not be read. Use the admin reset option to restore defaults.");
    }
  }

  function getScholarships() {
    const records = readJson(KEYS.scholarships, window.SchemeSathiDefaults);
    if (!Array.isArray(records)) throw new Error("Saved scholarship data is not a list. Reset it from the admin page.");
    records.forEach(validateScholarship);
    const ids = new Set(records.map((record) => record.id));
    if (ids.size !== records.length) throw new Error("Saved scholarship data contains duplicate IDs.");
    return records;
  }

  function saveScholarships(records) {
    if (!Array.isArray(records)) throw new Error("Scholarships must be provided as a list.");
    records.forEach(validateScholarship);
    const ids = new Set(records.map((record) => record.id));
    if (ids.size !== records.length) throw new Error("Scholarship IDs must be unique.");
    localStorage.setItem(KEYS.scholarships, JSON.stringify(records));
  }

  function resetScholarships() {
    saveScholarships(window.SchemeSathiDefaults);
    return getScholarships();
  }

  function getProfile() {
    return readJson(KEYS.profile, null);
  }

  function saveProfile(profile) {
    localStorage.setItem(KEYS.profile, JSON.stringify(profile));
  }

  function getSaved() {
    const ids = readJson(KEYS.saved, []);
    if (!Array.isArray(ids) || !ids.every(isText)) throw new Error("Saved scholarship bookmarks are invalid.");
    return ids;
  }

  function toggleSaved(id) {
    const saved = getSaved();
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : saved.concat(id);
    localStorage.setItem(KEYS.saved, JSON.stringify(next));
    return next;
  }

  function getChecklist(id) {
    const allLists = readJson(KEYS.checklist, {});
    if (!allLists || typeof allLists !== "object" || Array.isArray(allLists)) {
      throw new Error("Saved checklist data is invalid.");
    }
    return allLists[id] || {};
  }

  function setChecklist(id, checklist) {
    const allLists = readJson(KEYS.checklist, {});
    allLists[id] = checklist;
    localStorage.setItem(KEYS.checklist, JSON.stringify(allLists));
  }

  window.SchemeData = {
    getScholarships,
    saveScholarships,
    resetScholarships,
    validateScholarship,
    getProfile,
    saveProfile,
    getSaved,
    toggleSaved,
    getChecklist,
    setChecklist
  };
}());
