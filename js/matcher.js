// Unknown criteria stay unknown; they never count as a successful match.
(function () {
  "use strict";

  const STATUS_LABELS = {
    eligible: "Strong match",
    "possibly-eligible": "Partial match",
    "not-matched": "Not a match"
  };

  function hasValue(value) {
    return value !== null && value !== undefined && value !== "";
  }

  function numberText(value, maximumFractionDigits) {
    return Number(value).toLocaleString("en-IN", {
      maximumFractionDigits: maximumFractionDigits === undefined ? 0 : maximumFractionDigits
    });
  }

  function listCheck(label, requirement, value, displayLabel) {
    if (!Array.isArray(requirement) || requirement.length === 0) return null;
    if (!hasValue(value)) {
      return { label, state: "unknown", hint: "Add your " + (displayLabel || label.toLowerCase()) + " to check this" };
    }
    if (requirement.includes("Any") || requirement.includes(value)) return { label, state: "match" };
    const options = requirement.join(" or ");
    const gap = requirement.length === 1
      ? "Open to " + requirement[0].toLowerCase() + " students only"
      : "Requires " + options + "; you selected " + value;
    return { label, state: "fail", gap };
  }

  function scalarCheck(label, requirement, value, wildcard, missingLabel) {
    if (!hasValue(requirement)) return null;
    if (!hasValue(value)) {
      return { label, state: "unknown", hint: "Add your " + (missingLabel || label.toLowerCase()) + " to check this" };
    }
    if (requirement === wildcard || requirement === value) return { label, state: "match" };
    const gap = label === "Gender"
      ? "Open to " + String(requirement).toLowerCase() + " students only"
      : "Open to " + requirement + " students only";
    return { label, state: "fail", gap };
  }

  function evaluateScholarship(scholarship, profile) {
    const checks = [
      scalarCheck("State", scholarship.state, profile.state, "All India", "state"),
      listCheck("Category", scholarship.categories, profile.category, "category"),
      scalarCheck("Gender", scholarship.gender, profile.gender, "Any", "gender"),
      listCheck("Course level", scholarship.courseLevels, profile.courseLevel, "course level"),
      listCheck("Stream", scholarship.streams, profile.stream, "stream")
    ].filter(Boolean);

    if (scholarship.maxFamilyIncome !== null && scholarship.maxFamilyIncome !== undefined && !hasValue(profile.annualIncome)) {
      checks.push({
        label: "Family income",
        state: "unknown",
        hint: "Add your annual family income to check this"
      });
    } else if (scholarship.maxFamilyIncome !== null && scholarship.maxFamilyIncome !== undefined &&
        profile.annualIncome <= scholarship.maxFamilyIncome) {
      checks.push({ label: "Family income", state: "match" });
    } else if (scholarship.maxFamilyIncome !== null && scholarship.maxFamilyIncome !== undefined) {
      checks.push({
        label: "Family income",
        state: "fail",
        gap: "Family income is ₹" + numberText(profile.annualIncome - scholarship.maxFamilyIncome) +
          " above the ₹" + numberText(scholarship.maxFamilyIncome) + " limit"
      });
    }

    if (scholarship.minPercentage !== null && scholarship.minPercentage !== undefined && !hasValue(profile.percentage)) {
      checks.push({
        label: "Academic percentage",
        state: "unknown",
        hint: "Add your percentage to check this"
      });
    } else if (scholarship.minPercentage !== null && scholarship.minPercentage !== undefined &&
        profile.percentage >= scholarship.minPercentage) {
      checks.push({ label: "Academic percentage", state: "match" });
    } else if (scholarship.minPercentage !== null && scholarship.minPercentage !== undefined) {
      checks.push({
        label: "Academic percentage",
        state: "fail",
        gap: "Needs " + numberText(scholarship.minPercentage, 2) + "%, you entered " +
          numberText(profile.percentage, 2) + "%"
      });
    }

    if (scholarship.disabilityOnly === false) {
      checks.push({ label: "Disability requirement", state: "match" });
    } else if (scholarship.disabilityOnly === true &&
        (profile.disability === null || profile.disability === undefined)) {
      checks.push({
        label: "Disability requirement",
        state: "unknown",
        hint: "Share whether you have a disability to check this"
      });
    } else if (scholarship.disabilityOnly === true && !profile.disability) {
      checks.push({ label: "Disability requirement", state: "fail", gap: "Requires a student with a disability" });
    } else if (scholarship.disabilityOnly === true) {
      checks.push({ label: "Disability requirement", state: "match" });
    }

    if (scholarship.eligibilityVerified !== true) {
      checks.push({
        label: "Source verification",
        state: "unknown",
        hint: "Check the official notice to confirm current eligibility"
      });
    }

    const failures = checks.filter((check) => check.state === "fail").length;
    const matches = checks.filter((check) => check.state === "match").length;
    const unknowns = checks.filter((check) => check.state === "unknown").length;
    const status = failures > 0 ? "not-matched" : (unknowns === 0 ? "eligible" : "possibly-eligible");

    return {
      scholarship,
      status,
      statusLabel: STATUS_LABELS[status],
      score: matches + failures ? matches / (matches + failures) : 0,
      knownCount: matches + failures,
      matchCount: matches,
      unknownCount: unknowns,
      failedCount: failures,
      checks,
      summary: scholarship.eligibilityVerified
        ? "Matched against the criteria represented in this record. Confirm full rules at the official source."
        : "Some criteria are unknown or unverified. Confirm the current notice at the official source."
    };
  }

  function matchScholarships(scholarships, profile) {
    const priority = { eligible: 0, "possibly-eligible": 1, "not-matched": 2 };
    return scholarships
      .map((scholarship) => evaluateScholarship(scholarship, profile))
      .sort((a, b) => priority[a.status] - priority[b.status] ||
        (a.status === "possibly-eligible" ? b.matchCount - a.matchCount : 0) ||
        a.scholarship.name.localeCompare(b.scholarship.name));
  }

  window.SchemeMatcher = { evaluateScholarship, matchScholarships, statusLabels: STATUS_LABELS };
}());
