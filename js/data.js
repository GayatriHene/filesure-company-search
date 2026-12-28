
let companies = [];
let fuse = null;

async function loadCompanyData() {
  const resultsContainer = document.getElementById("results");
  const resultCount = document.getElementById("resultCount");

  try {
    const response = await fetch("data/companies.csv");

    if (!response.ok) {
      throw new Error("Could not load companies.csv");
    }

    const csvText = await response.text();

    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      transformHeader: header => header.trim()
    });

    if (parsed.errors.length > 0) {
      console.warn("CSV parsing warnings:", parsed.errors);
    }

    companies = parsed.data
      .filter(row => row.company_number && row.name)
      .map((row, index) => ({
        id: index + 1,
        company_number: String(row.company_number).trim(),
        name: String(row.name).trim(),
        old_name: String(row.old_name || "").trim(),
        state: String(row.state || "").trim(),
        incorporated: String(row.incorporated || "").trim(),
        status: String(row.status || "").trim(),
        paid_up_capital_inr: String(
          row.paid_up_capital_inr || ""
        ).trim()
      }));

    if (companies.length === 0) {
      throw new Error("No valid company records were found.");
    }

    populateFilters();

    if (resultCount) {
      resultCount.textContent =
        `${companies.length} companies available in the directory`;
    }

    if (resultsContainer) {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <h3>Company data loaded successfully</h3>
          <p>Enter a company name or company number to begin searching.</p>
        </div>
      `;
    }

    console.log(`Successfully loaded ${companies.length} companies.`);

    return companies;

  } catch (error) {
    console.error("Company data loading error:", error);

    if (resultCount) {
      resultCount.textContent = "Unable to load company data";
    }

    if (resultsContainer) {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <h3>Unable to load companies</h3>
          <p>Please check that data/companies.csv exists and reload the page.</p>
        </div>
      `;
    }

    return [];
  }
}

function populateFilters() {
  const stateFilter = document.getElementById("stateFilter");
  const statusFilter = document.getElementById("statusFilter");

  if (!stateFilter || !statusFilter) return;

  const states = [...new Set(
    companies.map(company => company.state).filter(Boolean)
  )].sort();

  const statuses = [...new Set(
    companies.map(company => company.status).filter(Boolean)
  )].sort();

  stateFilter.innerHTML =
    '<option value="">All states</option>';

  statusFilter.innerHTML =
    '<option value="">All statuses</option>';

  states.forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateFilter.appendChild(option);
  });

  statuses.forEach(status => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    statusFilter.appendChild(option);
  });
}
