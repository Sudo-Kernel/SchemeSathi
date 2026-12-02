// Unknown criteria stay unknown; they never count as a successful match.
(function () {
  "use strict";

  function listCheck(label, requirement, value) {
    if (!Array.isArray(requirement) || requirement.length === 0 || value === null || value === undefined || value === "") {
      return { label, state: "unknown" };
    }
    if (requirement.includes("Any") || requirement.includes(value)) {
      return { label, state: "match" };
    }
    return { label, state: "fail" };
  }

  function scalarCheck(label, requirement, value, wildcard) {
    if (requirement === null || requirement === undefined || requirement === "" ||
        value === null || value === undefined || value === "") {
      return { label, state: "unknown" };
    }
    return { label, state: requirement === wildcard || requirement === value ? "match" : "fail" };
  }

  function evaluateScholarship(scholarship, profile) {
    const checks = [
      scalarCheck("State", scholarship.state, profile.state, "All India"),
      listCheck("Category", scholarship.categories, profile.category),
      scalarCheck("Gender", scholarship.gender, profile.gender, "Any"),
      listCheck("Course level", scholarship.courseLevels, profile.courseLevel),
      listCheck("Stream", scholarship.streams, profile.stream),
      scholarship.maxFamilyIncome === null || profile.annualIncome === null || profile.annualIncome === undefined
        ? { label: "Family income", state: "unknown" }
        : { label: "Family income", state: profile.annualIncome <= scholarship.maxFamilyIncome ? "match" : "fail" },
      scholarship.minPercentage === null || profile.percentage === null
        ? { label: "Academic percentage", state: "unknown" }
        : { label: "Academic percentage", state: profile.percentage >= scholarship.minPercentage ? "match" : "fail" }
    ];

    if (scholarship.disabilityOnly === false) {
      checks.push({ label: "Disability requirement", state: "match" });
    } else if (scholarship.disabilityOnly === null || profile.disability === null) {
      checks.push({ label: "Disability requirement", state: "unknown" });
    } else if (scholarship.disabilityOnly && !profile.disability) {
      checks.push({ label: "Disability requirement", state: "fail" });
    } else {
      checks.push({ label: "Disability requirement", state: "match" });
    }

    // Sample opportunities cannot be confirmed by this prototype, even when known fields match.
    const isTrustedDemo = scholarship.isDemoOnly && scholarship.eligibilityVerified;
    if (!isTrustedDemo) checks.push({ label: "Source verification", state: "unknown" });

    const failures = checks.filter((check) => check.state === "fail").length;
    const matches = checks.filter((check) => check.state === "match").length;
    const unknowns = checks.filter((check) => check.state === "unknown").length;
    const status = failures > 0 ? "not-matched" : (unknowns === 0 ? "eligible" : "possibly-eligible");

    return {
      scholarship,
      status,
      score: matches + failures ? matches / (matches + failures) : 0,
      knownCount: matches + failures,
      checks,
      summary: scholarship.isDemoOnly
        ? "Fictional practice record only. This is not a real scholarship."
        : "Sample record; confirm all requirements on the official portal."
    };
  }

  function matchScholarships(scholarships, profile) {
    return scholarships
      .map((scholarship) => evaluateScholarship(scholarship, profile))
      .sort((a, b) => b.score - a.score || a.scholarship.name.localeCompare(b.scholarship.name));
  }

  window.SchemeMatcher = { evaluateScholarship, matchScholarships };
}());
