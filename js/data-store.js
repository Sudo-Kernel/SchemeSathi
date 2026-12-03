// A small storage layer keeps browser persistence in one place.
(function () {
  "use strict";

  const KEYS = {
    scholarships: "schemesathi.scholarships.v1",
    profile: "schemesathi.profile.v1",
    saved: "schemesathi.saved.v1",
    checklist: "schemesathi.checklist.v1"
  };
  const memory = new Map();
  let storageWarningSent = false;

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

  function isIsoDate(value) {
    if (value === null) return true;
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    try {
      return new Date(value + "T00:00:00Z").toISOString().slice(0, 10) === value;
    } catch (error) {
      return false;
    }
  }

  function warnStorageUnavailable() {
    if (storageWarningSent) return;
    storageWarningSent = true;
    window.dispatchEvent(new CustomEvent("schemesathi:storage-unavailable"));
  }

  function normalizeScholarship(record) {
    if (!record || typeof record !== "object" || Array.isArray(record)) return record;
    return {
      ...record,
      amountValue: record.amountValue === undefined ? null : record.amountValue,
      deadlineDate: record.deadlineDate === undefined ? null : record.deadlineDate,
      sourceUrl: record.sourceUrl === undefined ? null : record.sourceUrl,
      lastVerified: record.lastVerified === undefined || record.lastVerified === "Not verified" ? null : record.lastVerified,
      criteriaNotes: record.criteriaNotes === undefined ? "" : record.criteriaNotes,
      isDemoOnly: record.isDemoOnly === true
    };
  }

  // Validate both imported and saved records before the UI uses their content.
  function validateScholarship(record) {
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      throw new Error("Each scholarship must be an object.");
    }

    const textFields = [
      "id", "name", "provider", "state", "amount", "deadline",
      "description"
    ];
    if (!textFields.every((field) => isText(record[field]) && record[field].trim())) {
      throw new Error("A scholarship is missing a required text field.");
    }
    if (!isText(record.criteriaNotes) || !isText(record.officialLink) ||
        !(record.sourceUrl === null || isText(record.sourceUrl))) {
      throw new Error("Official website and source URLs must be text or unknown.");
    }
    if (!isStringListOrUnknown(record.categories) ||
        !isStringListOrUnknown(record.courseLevels) ||
        !isStringListOrUnknown(record.streams)) {
      throw new Error("Categories, course levels and streams must be text lists or unknown (null).");
    }
    if (!(record.gender === null || isText(record.gender))) {
      throw new Error("Gender must be text or unknown (null).");
    }
    if (!isNullableNumber(record.maxFamilyIncome) || !isNullableNumber(record.minPercentage) ||
        !isNullableNumber(record.amountValue) ||
        (record.minPercentage !== null && record.minPercentage > 100) ||
        !(record.disabilityOnly === null || typeof record.disabilityOnly === "boolean") ||
        !isIsoDate(record.deadlineDate) || !isIsoDate(record.lastVerified)) {
      throw new Error("Income, percentage, amount, date or disability data has an invalid value.");
    }
    if (!Array.isArray(record.documents) || !record.documents.every(isText)) {
      throw new Error("Documents must be a list of text.");
    }
    if (typeof record.eligibilityVerified !== "boolean" ||
        (record.isDemoOnly !== undefined && typeof record.isDemoOnly !== "boolean")) {
      throw new Error("Verification flags must be true or false.");
    }
    if (record.officialLink || record.sourceUrl) {
      let url;
      try {
        url = new URL(record.sourceUrl || record.officialLink);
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
    let raw;
    try {
      raw = localStorage.getItem(key);
    } catch (error) {
      warnStorageUnavailable();
      return memory.has(key) ? clone(memory.get(key)) : clone(fallback);
    }
    if (raw === null) return memory.has(key) ? clone(memory.get(key)) : clone(fallback);
    try {
      return JSON.parse(raw);
    } catch (error) {
      throw new Error("Saved browser data could not be read. Use the admin reset option to restore defaults.");
    }
  }

  function writeJson(key, value) {
    const serialized = JSON.stringify(value);
    try {
      localStorage.setItem(key, serialized);
      memory.set(key, clone(value));
    } catch (error) {
      memory.set(key, clone(value));
      warnStorageUnavailable();
    }
  }

  function getScholarships() {
    const stored = readJson(KEYS.scholarships, window.SchemeSathiDefaults);
    if (!Array.isArray(stored)) throw new Error("Saved scholarship data is not a list. Reset it from the admin page.");
    const records = stored
      .filter((record) => !(record && (record.isDemoOnly || String(record.name || "").startsWith("DEMO ONLY:"))))
      .map(normalizeScholarship);
    records.forEach(validateScholarship);
    const ids = new Set(records.map((record) => record.id));
    if (ids.size !== records.length) throw new Error("Saved scholarship data contains duplicate IDs.");
    return records;
  }

  function saveScholarships(records) {
    if (!Array.isArray(records)) throw new Error("Scholarships must be provided as a list.");
    const normalized = records.map(normalizeScholarship);
    normalized.forEach(validateScholarship);
    const ids = new Set(normalized.map((record) => record.id));
    if (ids.size !== normalized.length) throw new Error("Scholarship IDs must be unique.");
    writeJson(KEYS.scholarships, normalized);
  }

  function resetScholarships() {
    saveScholarships(window.SchemeSathiDefaults);
    return getScholarships();
  }

  function getProfile() {
    return readJson(KEYS.profile, null);
  }

  function saveProfile(profile) {
    writeJson(KEYS.profile, profile);
  }

  function getSaved() {
    const ids = readJson(KEYS.saved, []);
    if (!Array.isArray(ids) || !ids.every(isText)) throw new Error("Saved scholarship bookmarks are invalid.");
    return ids;
  }

  function toggleSaved(id) {
    const saved = getSaved();
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : saved.concat(id);
    writeJson(KEYS.saved, next);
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
    writeJson(KEYS.checklist, allLists);
  }

  window.SchemeData = {
    getScholarships,
    saveScholarships,
    resetScholarships,
    validateScholarship,
    normalizeScholarship,
    getProfile,
    saveProfile,
    getSaved,
    toggleSaved,
    getChecklist,
    setChecklist,
    isStoragePersistent: () => !storageWarningSent
  };
}());
