
// Normalize text for consistent searching
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, "");
}

// Configure Fuse.js for fuzzy company-name searches
function initializeSearch() {
  fuse = new Fuse(companies, {
    keys: [
      {
        name: "name",
        weight: 0.55
      },
      {
        name: "old_name",
        weight: 0.35
      }
    ],
    threshold: 0.4,
    ignoreLocation: true,
    includeScore: true,
    minMatchCharLength: 2
  });
}

// Search companies
function searchCompanies(query) {
  const searchTerm = query.trim();

  if (!searchTerm) {
    return [];
  }

  const normalizedQuery = normalizeText(searchTerm);

  if (!normalizedQuery) {
    return [];
  }

  const matches = new Map();

  // 1. Search company numbers separately
  companies.forEach(company => {
    const number = normalizeText(company.company_number);

    if (number.includes(normalizedQuery)) {
      matches.set(company.id, {
        company,
        score: number === normalizedQuery ? -1 : 0.05,
        reason: number === normalizedQuery
          ? "Exact company number match"
          : "Company number match"
      });
    }
  });

  // 2. Search current and previous company names using Fuse.js
  const fuzzyResults = fuse.search(searchTerm);

  fuzzyResults.forEach(result => {
    const company = result.item;

    const currentName = normalizeText(company.name);
    const previousName = normalizeText(company.old_name);

    let reason = "Fuzzy company name match";

    if (currentName === normalizedQuery) {
      reason = "Exact current company name match";
    } else if (previousName && previousName === normalizedQuery) {
      reason = "Exact previous company name match";
    } else if (currentName.includes(normalizedQuery)) {
      reason = "Current company name match";
    } else if (previousName && previousName.includes(normalizedQuery)) {
      reason = "Previous company name match";
    }

    const existing = matches.get(company.id);

    if (!existing || result.score < existing.score) {
      matches.set(company.id, {
        company,
        score: result.score,
        reason
      });
    }
  });

  return [...matches.values()].sort(
    (a, b) => a.score - b.score
  );
}
