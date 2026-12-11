const input = document.getElementById("stationQuery"),
  suggestions = document.getElementById("stationSuggestions"),
  message = document.getElementById("stationMessage"),
  result = document.getElementById("stationResult");
let timer;
const esc = (v) =>
  String(v ?? "—").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function close() {
  suggestions.classList.remove("show");
  suggestions.innerHTML = "";
}
input.addEventListener("input", () => {
  clearTimeout(timer);
  const q = input.value.trim();
  if (q.length < 2) {
    close();
    return;
  }
  timer = setTimeout(async () => {
    try {
      const data = await RailConnectAPI.stations(q);
      const rows = data.results || [];
      suggestions.innerHTML =
        rows
          .map(
            (s, i) =>
              `<button class="station-option" type="button" data-i="${i}"><strong>${esc(s.station_name)}</strong><small>${esc(s.station_code)}</small></button>`,
          )
          .join("") || '<div class="station-empty">No station found</div>';
      suggestions.classList.add("show");
      suggestions.querySelectorAll("[data-i]").forEach((b) =>
        b.addEventListener("click", () => {
          const s = rows[Number(b.dataset.i)];
          input.value = `${s.station_name} (${s.station_code})`;
          close();
          load(s.station_code);
        }),
      );
    } catch (e) {
      close();
      message.textContent = e.message;
    }
  }, 250);
});
async function load(code) {
  message.textContent = "Loading station details and board…";
  result.hidden = true;
  try {
    const [station, board, near] = await Promise.all([
      RailConnectAPI.station(code),
      RailConnectAPI.stationBoard(code),
      RailConnectAPI.nearby(code).catch(() => ({ stations: [] })),
    ]);
    const trains = board.trains || [];
    result.innerHTML = `<article class="live-card"><h2>${esc(station.station_name || code)} <small>(${esc(station.station_code || code)})</small></h2><div class="live-grid"><div class="live-metric"><small>State</small><strong>${esc(station.state)}</strong></div><div class="live-metric"><small>Railway zone</small><strong>${esc(station.zone)}</strong></div><div class="live-metric"><small>Address</small><strong>${esc(station.address)}</strong></div><div class="live-metric"><small>Coordinates</small><strong>${esc(station.latitude)}, ${esc(station.longitude)}</strong></div></div><h3 class="mt-4">Live station board (${trains.length})</h3><div class="table-responsive"><table class="table table-dark table-striped"><thead><tr><th>Train</th><th>Arrival</th><th>Departure</th><th>Platform</th><th>Status</th><th>Delay</th></tr></thead><tbody>${trains.map((t) => `<tr><td><a href="live-status.html?train=${encodeURIComponent(t.train_no)}">${esc(t.train_name)} (${esc(t.train_no)})</a></td><td>${esc(t.scheduled_arrival)}</td><td>${esc(t.scheduled_departure)}</td><td>${esc(t.platform)}</td><td>${esc(t.status)}</td><td>${esc(t.delay_minutes)} min</td></tr>`).join("") || '<tr><td colspan="6">No trains returned.</td></tr>'}</tbody></table></div><h3 class="mt-4">Nearby stations</h3><div class="route-list">${(near.stations || []).map((s) => `<div class="route-stop"><strong>${esc(s.station_name)} (${esc(s.station_code)})</strong><small>${esc(s.state)} · ${esc(s.distance_km)} km away</small></div>`).join("") || "<p>No nearby station list returned.</p>"}</div></article>`;
    result.hidden = false;
    message.textContent = "Station information loaded from RapidAPI.";
  } catch (e) {
    message.textContent = "Could not load station: " + e.message;
  }
}
document.addEventListener("click", (e) => {
  if (e.target !== input && !suggestions.contains(e.target)) close();
});
