const params = new URLSearchParams(location.search);
const from = params.get("from") || "Origin",
  to = params.get("to") || "Destination";
const fromCode = params.get("fromCode"),
  toCode = params.get("toCode"),
  dateValue =
    params.get("date") ||
    new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
      new Date(),
    );
const resultsContainer = document.getElementById("trainResults"),
  emptyState = document.getElementById("emptyState"),
  sortSelect = document.getElementById("sortTrains"),
  countLabel = document.getElementById("resultCount");
let trains = [],
  isApiData = false;
function durationMinutes(value) {
  if (!value) return 0;
  const parts = String(value).split(".").map(Number);
  return (parts[0] || 0) * 60 + (parts[1] || 0);
}
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function minutes(t) {
  if (!t) return 0;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
function period(t) {
  const h = Number((t || "00:00").split(":")[0]);
  return h >= 6 && h < 12
    ? "morning"
    : h >= 12 && h < 18
      ? "afternoon"
      : "night";
}
function render() {
  const periods = [
    ...document.querySelectorAll('[name="timeFilter"]:checked'),
  ].map((x) => x.value);
  let rows = [...trains];
  if (periods.length)
    rows = rows.filter((t) =>
      periods.includes(period(t.departure_time || t.departure)),
    );
  const sort = sortSelect.value;
  rows.sort((a, b) =>
    sort === "duration"
      ? (a.duration_minutes ?? a.duration) - (b.duration_minutes ?? b.duration)
      : minutes(a[sort + "_time"] || a[sort]) -
        minutes(b[sort + "_time"] || b[sort]),
  );
  countLabel.textContent = `${rows.length} API result${rows.length === 1 ? "" : "s"}`;
  emptyState.hidden = !!rows.length;
  resultsContainer.innerHTML = rows
    .map((t) => {
      const dep = t.departure_time || t.departure || "—",
        arr = t.arrival_time || t.arrival || "—",
        dur = t.duration_minutes ?? t.duration ?? 0;
      return `<article class="train-card"><div class="train-card-top"><div><h3 class="train-name">${esc(t.extended_train_name || t.train_name || t.name)}</h3><div class="train-number">${esc(t.train_number || t.number || "")} · RapidAPI data</div></div><span class="sample-tag">RAPIDAPI DATA</span></div><div class="train-times"><div class="time-block"><strong>${esc(dep)}</strong><span>${esc(t.from_station_name || from)}</span></div><div class="duration"><span>${Math.floor(dur / 60)}h ${dur % 60}m</span><div class="duration-line"></div><span>Scheduled duration</span></div><div class="time-block"><strong>${esc(arr)}</strong><span>${esc(t.to_station_name || to)}</span></div></div><div class="train-card-bottom"><span>◷ ${(t.running_days || t.days || []).join?.(", ") || t.days || "Days not listed"}</span><div class="class-list">${(t.classes || []).map((c) => `<span class="class-chip">${esc(c)}</span>`).join("")}</div>${isApiData ? `<a class="text-link" href="train-details.html?train=${encodeURIComponent(t.train_number)}">Train schedule ↗</a><a class="text-link" href="live-status.html?train=${encodeURIComponent(t.train_number)}">Live status ↗</a>` : ""}</div></article>`;
    })
    .join("");
}
function formatDate(v) {
  const d = new Date(`${v}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? v
    : d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}
document.getElementById("fromTitle").textContent = from;
document.getElementById("toTitle").textContent = to;
document.getElementById("journeyDate").textContent = formatDate(dateValue);
document.getElementById("currentYear").textContent = new Date().getFullYear();
const notice = document.querySelector(".demo-notice");
async function load() {
  trains = [];
  isApiData = true;
  if (!fromCode || !toCode) {
    notice.innerHTML =
      "<strong>Select both stations first</strong><span>Use the station suggestions to choose valid station codes, then search again. No sample trains are displayed.</span>";
    render();
    return;
  }
  if (!window.RailConnectAPI) {
    notice.innerHTML =
      "<strong>API client unavailable</strong><span>Reload the page using VS Code Live Server.</span>";
    render();
    return;
  }
  try {
    const data = await RailConnectAPI.journeys(fromCode, toCode, dateValue);
    trains = (data.trains || []).map((t) => ({
      train_number: t.train_no,
      train_name: t.train_name,
      extended_train_name: t.train_name,
      departure_time: (t.from_time || "").replace(".", ":"),
      arrival_time: (t.to_time || "").replace(".", ":"),
      duration_minutes: durationMinutes(t.travel_time),
      running_days: t.runs_on || [],
      classes: [],
    }));
    notice.innerHTML =
      "<strong>RapidAPI train results</strong><span>Only results returned by the selected RapidAPI provider are displayed. Live position is checked separately.</span>";
    notice.classList.add("api-notice");
    if (!trains.length)
      notice.innerHTML =
        "<strong>No trains returned</strong><span>The API returned no trains for this station pair and date.</span>";
  } catch (err) {
    trains = [];
    notice.innerHTML = `<strong>API request failed — no demo data shown</strong><span>${esc(err.message)}. Check your API key, subscription, endpoint response and browser CORS support.</span>`;
  }
  render();
}
sortSelect.addEventListener("change", render);
document
  .querySelectorAll('[name="timeFilter"]')
  .forEach((x) => x.addEventListener("change", render));
document.getElementById("resetFilters").addEventListener("click", () => {
  document
    .querySelectorAll('[name="timeFilter"]')
    .forEach((x) => (x.checked = false));
  sortSelect.value = "departure";
  render();
});
const themeButton = document.getElementById("themeToggle");
function applyTheme() {
  const theme = localStorage.getItem("railconnect-theme") || "dark";
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "☼" : "☾";
}
applyTheme();
themeButton.addEventListener("click", () => {
  const next =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("railconnect-theme", next);
  themeButton.textContent = next === "dark" ? "☼" : "☾";
});
load();
