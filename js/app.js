
// DOM elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");
const resultCount = document.getElementById("resultCount");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const sortSelect = document.getElementById("sortSelect");
const clearFiltersButton = document.getElementById("clearFilters");
const detailsPanel = document.getElementById("companyDetails");

let currentResults = [];
let activeQuery = "";

// Escape HTML to safely display CSV values
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Highlight matching text
function highlightText(value, query) {
  const safeValue = escapeHTML(value);

  if (!query || query.trim().length < 2) {
    return safeValue;
  }

  const words = query.trim().split(/\s+/).filter(word => word.length >= 2);

  if (!words.length) return safeValue;

  const pattern = words
    .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  return safeValue.replace(
    new RegExp(`(${pattern})`, "gi"),
    "<mark>$1</mark>"
  );
}

// Format Indian currency
function formatCurrency(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return value ? escapeHTML(value) : "Not available";
  }

  return "₹" + amount.toLocaleString("en-IN");
}

// Status badge styling
function getStatusClass(status) {
  const value = status.toLowerCase();

  if (value === "active") return "status-active";
  if (value === "amalgamated") return "status-amalgamated";
  if (value === "strike off") return "status-strike";
  if (value === "under liquidation") return "status-liquidation";

  return "";
}

// Render company results
function renderResults(results, query = "") {
  resultsContainer.innerHTML = "";

  if (results.length === 0) {
    resultsContainer.innerHTML = `
      <div class="empty-state">
        <h3>No companies found</h3>
        <p>Try checking the spelling, using a shorter name,
        searching by company number, or clearing the filters.</p>
      </div>
    `;

    resultCount.textContent = "0 companies found";
    return;
  }

  results.forEach(result => {
    const company = result.company;

    const card = document.createElement("article");
    card.className = "company-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${company.name}`);

    card.innerHTML = `
      <div class="company-info">
        <h3 class="company-name">
          ${highlightText(company.name, query)}
        </h3>

        <p class="company-number">
          Company No: ${escapeHTML(company.company_number)}
        </p>

        ${company.old_name ? `
          <p class="company-old-name">
            Previous name:
            ${highlightText(company.old_name, query)}
          </p>
        ` : ""}
      </div>

      <div class="company-meta">
        <span>${escapeHTML(company.state || "Unknown state")}</span>
        <span class="status-badge ${getStatusClass(company.status)}">
          ${escapeHTML(company.status || "Unknown status")}
        </span>
      </div>
    `;

    const openDetails = () => showCompanyDetails(result);

    card.addEventListener("click", openDetails);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetails();
      }
    });

    resultsContainer.appendChild(card);
  });

  resultCount.textContent =
    `${results.length} ${results.length === 1 ? "company" : "companies"} found`;
}

// Display company details
function showCompanyDetails(result) {
  const company = result.company;

  detailsPanel.hidden = false;

  detailsPanel.innerHTML = `
    <div class="details-header">
      <div>
        <p class="eyebrow">COMPANY INFORMATION</p>
        <h3>${escapeHTML(company.name)}</h3>
      </div>

      <button class="close-details" id="closeDetails" aria-label="Close details">
        ✕
      </button>
    </div>

    <div class="details-grid">
      <div class="detail-item">
        <span>Company Number</span>
        <strong>${escapeHTML(company.company_number)}</strong>
      </div>

      <div class="detail-item">
        <span>Previous Company Name</span>
        <strong>${escapeHTML(company.old_name || "Not available")}</strong>
      </div>

      <div class="detail-item">
        <span>State</span>
        <strong>${escapeHTML(company.state || "Not available")}</strong>
      </div>

      <div class="detail-item">
        <span>Incorporation Date</span>
        <strong>${escapeHTML(company.incorporated || "Not available")}</strong>
      </div>

      <div class="detail-item">
        <span>Company Status</span>
        <strong>${escapeHTML(company.status || "Not available")}</strong>
      </div>

      <div class="detail-item">
        <span>Paid-up Capital</span>
        <strong>${formatCurrency(company.paid_up_capital_inr)}</strong>
      </div>
    </div>

    <div class="match-reason">
      <strong>Why this result matched:</strong>
      ${escapeHTML(result.reason)}
    </div>
  `;

  document.getElementById("closeDetails").addEventListener("click", () => {
    detailsPanel.hidden = true;
  });

  detailsPanel.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

// Apply filters and sorting
function applyFilters() {
  let filtered = [...currentResults];

  const selectedState = stateFilter.value;
  const selectedStatus = statusFilter.value;

  if (selectedState) {
    filtered = filtered.filter(
      result => result.company.state === selectedState
    );
  }

  if (selectedStatus) {
    filtered = filtered.filter(
      result => result.company.status === selectedStatus
    );
  }

  const sortValue = sortSelect.value;

  if (sortValue === "name") {
    filtered.sort((a, b) =>
      a.company.name.localeCompare(b.company.name)
    );
  } else if (sortValue === "name-desc") {
    filtered.sort((a, b) =>
      b.company.name.localeCompare(a.company.name)
    );
  } else {
    filtered.sort((a, b) => a.score - b.score);
  }

  detailsPanel.hidden = true;
  renderResults(filtered, activeQuery);
}

// Run search
function performSearch() {
  activeQuery = searchInput.value.trim();

  detailsPanel.hidden = true;

  if (!activeQuery) {
    currentResults = [];
    renderResults([], "");
    resultCount.textContent =
      "Enter a company name or company number to search.";
    return;
  }

  currentResults = searchCompanies(activeQuery);
  applyFilters();
}

// Clear all search and filter selections
function clearAllFilters() {
  searchInput.value = "";
  stateFilter.value = "";
  statusFilter.value = "";
  sortSelect.value = "relevance";

  activeQuery = "";
  currentResults = [];

  detailsPanel.hidden = true;

  resultsContainer.innerHTML = `
    <div class="empty-state">
      <h3>Start your company search</h3>
      <p>Enter a company name or company number above.</p>
    </div>
  `;

  resultCount.textContent =
    `${companies.length} companies available in the directory`;
}

// Event listeners
searchButton.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    performSearch();
  }
});

stateFilter.addEventListener("change", applyFilters);
statusFilter.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
clearFiltersButton.addEventListener("click", clearAllFilters);

// Initialize application after HTML is ready
async function initializeApp() {
  const loadedCompanies = await loadCompanyData();

  if (loadedCompanies.length > 0) {
    initializeSearch();
  }
}

initializeApp();
