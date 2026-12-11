
const RAPIDAPI_KEY = 'd614fe1c17msh2937af51e9e87b2p14b033jsn742d4e601b0f';
const RAPIDAPI_HOST = "irctc-indian-railway-pnr-status.p.rapidapi.com";
const RAPIDAPI_BASE = `https://${RAPIDAPI_HOST}`;

window.RailConnectAPI = {
  async get(path) {
    if (!RAPIDAPI_KEY || RAPIDAPI_KEY === "PASTE_YOUR_RAPIDAPI_KEY_HERE") {
      throw new Error("RapidAPI key missing. Add it once in assets/js/rail-api-client.js.");
    }
    let response;
    try {
      response = await fetch(RAPIDAPI_BASE + path, {
        method: "GET",
        headers: {
          "X-RapidAPI-Key": RAPIDAPI_KEY,
          "X-RapidAPI-Host": RAPIDAPI_HOST,
          "Accept": "application/json"
        }
      });
    } catch (error) {
      throw new Error("RapidAPI connection failed. Check internet and browser CORS support for this API.");
    }
    const body = await response.json().catch(() => ({}));
    if (!response.ok || body.success === false) {
      throw new Error(body.message || body.error || `RapidAPI error (${response.status}). Check endpoint and plan limits.`);
    }
    // The provider wraps most results in { success, data, generatedTimeStamp }.
    return body.data !== undefined ? body.data : body;
  },
  health() { return Promise.resolve({ provider: RAPIDAPI_HOST, keyConfigured: RAPIDAPI_KEY !== "PASTE_YOUR_RAPIDAPI_KEY_HERE" }); },
  stations(query) { return this.get(`/autocomplete/station/${encodeURIComponent(query)}?limit=10`); },
  trains(query) { return this.get(`/autocomplete/train/${encodeURIComponent(query)}?limit=10`); },
  journeys(from, to, date) {
    const query = date ? `?date=${encodeURIComponent(date.split('-').reverse().join('-'))}` : '';
    return this.get(`/between/${encodeURIComponent(from)}/${encodeURIComponent(to)}${query}`);
  },
  live(number, date) {
    const query = date ? `?date=${encodeURIComponent(new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }).replaceAll(' ', '-'))}` : '';
    return this.get(`/live-train/${encodeURIComponent(number)}/status${query}`);
  },
  liveOptions(number) { return this.get(`/live-train/${encodeURIComponent(number)}/stations`); },
  schedule(number) { return this.get(`/schedule/${encodeURIComponent(number)}`); },
  train(number) { return this.get(`/train/${encodeURIComponent(number)}`); },
  coach(number) { return this.get(`/coach-position/${encodeURIComponent(number)}`); },
  station(code) { return this.get(`/station/${encodeURIComponent(code)}`); },
  stationBoard(code) { return this.get(`/station/${encodeURIComponent(code)}/trains`); },
  nearby(code, km = 50) { return this.get(`/station/${encodeURIComponent(code)}/nearby?km=${km}&limit=20`); },
  fare(params) { return this.get(`/fare?${new URLSearchParams(params).toString()}`); },
  pnr(number) { return this.get(`/getPNRStatus/${encodeURIComponent(number)}`); }
};
