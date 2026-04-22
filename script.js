const watchRows = document.querySelectorAll(".watch-row");
const ticketNote = document.getElementById("ticket-note");
const marketTitle = document.querySelector(".chart-panel h2");
const marketPrice = document.querySelector(".market-meta strong");
const marketChange = document.querySelector(".market-meta span");

const fakeMarkets = {
  NRVA: { name: "Nova Robotics", price: "$184.22", change: "+8.46 today", tone: "up" },
  QBIT: { name: "Quantum Bridge", price: "$92.16", change: "-1.21 today", tone: "down" },
  ALTO: { name: "Alto Energy", price: "$48.05", change: "+0.99 today", tone: "up" },
  LUMN: { name: "Lumen Freight", price: "$211.80", change: "+12.44 today", tone: "up" },
  VRTX: { name: "Vertex Cloud", price: "$67.40", change: "-0.61 today", tone: "down" }
};

if (watchRows.length && ticketNote && marketTitle && marketPrice && marketChange) {
  watchRows.forEach((row) => {
    row.addEventListener("click", () => {
      watchRows.forEach((button) => button.classList.remove("active"));
      row.classList.add("active");

      const symbol = row.querySelector("strong").textContent;
      const market = fakeMarkets[symbol];

      marketTitle.textContent = `${symbol} / ${market.name}`;
      marketPrice.textContent = market.price;
      marketChange.textContent = market.change;
      marketChange.className = market.tone;
      ticketNote.textContent = `${symbol} loaded into the paper trading view. Market data is fictional.`;
    });
  });

  document.querySelector(".buy-button").addEventListener("click", () => {
    ticketNote.textContent = "Paper buy order staged. No real exchange connection is active.";
  });

  document.querySelector(".sell-button").addEventListener("click", () => {
    ticketNote.textContent = "Paper sell order staged. No real exchange connection is active.";
  });
}

const searchInput = document.getElementById("stock-search");
const filterButtons = document.querySelectorAll(".filter-chip");
const stockRows = document.querySelectorAll(".stock-row");
const emptyState = document.getElementById("stocks-empty");

if (searchInput && filterButtons.length && stockRows.length && emptyState) {
  let activeFilter = "all";

  function matchesFilter(row) {
    if (activeFilter === "all") {
      return true;
    }

    if (activeFilter === "large") {
      return row.dataset.size === "large";
    }

    return row.dataset.trend === activeFilter;
  }

  function applyStockFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    stockRows.forEach((row) => {
      const text = `${row.dataset.symbol} ${row.dataset.company}`.toLowerCase();
      const visible = matchesFilter(row) && text.includes(query);
      row.hidden = !visible;

      if (visible) {
        visibleCount += 1;
      }
    });

    emptyState.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", applyStockFilters);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      applyStockFilters();
    });
  });

  applyStockFilters();
}
