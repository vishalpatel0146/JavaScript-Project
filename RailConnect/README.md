# RailConnect — Frontend-only College Project

A responsive Indian railway passenger-assistant demo made with **HTML, CSS, Bootstrap 5 and regular browser JavaScript**. It does not require Node.js, npm, Express, React or a backend. Open `index.html` with the VS Code **Live Server** extension.

## Features

- Train search between stations with station autocomplete, date filter and result sorting.
- Live train running status, current/next station, delay, progress and station-wise updates.
- Train information and full schedule/route.
- Station autocomplete, station details, live station board and nearby stations.
- Coach position and train autocomplete.
- PNR status enquiry and fare enquiry by source/destination, train, class and quota.
- Food section: sample restaurant/menu cards, add to cart, increase/decrease/remove items, total bill, demo checkout and local demo order history/tracking.
- Responsive design, theme and language controls.

## Run the project (no Node.js)

1. Extract the ZIP.
2. Open the `RailConnect` folder in VS Code.
3. Open `assets/js/rail-api-client.js`.
4. Replace `PASTE_YOUR_RAPIDAPI_KEY_HERE` with your own RapidAPI key. Do not put the key in a screenshot or public repository.
5. Install/use the VS Code **Live Server** extension and click **Go Live** while `index.html` is open.
6. Use the website from the Live Server browser address. Avoid opening the file directly with `file://`.

## RapidAPI key warning

This version makes RapidAPI requests directly from browser JavaScript because the project must run without a backend. That means the key is visible in browser developer tools and in the project source. This is acceptable only as a short-lived classroom demonstration key; do not use a key with valuable quota or share this project publicly with the key included. Revoke/rotate the key after the demonstration.

Direct browser requests also depend on the RapidAPI gateway allowing browser CORS requests. If the browser console reports a CORS error, the provider does not permit this frontend-only setup; a backend proxy would be required for that API. The code cannot bypass CORS.

## Railway API functions (13 Playground endpoints)

The browser client calls these endpoints from the selected RapidAPI listing:

- `/autocomplete/station/{query}` and `/autocomplete/train/{query}`
- `/between/{from}/{to}`
- `/live-train/{trainNo}/status` and `/live-train/{trainNo}/stations` (Running-Status Options)
- `/train/{trainNo}` and `/schedule/{trainNo}`
- `/coach-position/{trainNo}`
- `/station/{code}`, `/station/{code}/trains`, `/station/{code}/nearby`
- `/fare`
- `/getPNRStatus/{pnr}`

Provider response formats, plan limits, data freshness and endpoint availability may change. Real train information appears only when the API request succeeds. Train search and station autocomplete do not substitute sample railway data when an API request fails; they show an error or empty state instead.

## Food feature

Food ordering is a functional **demo**: sample restaurants/menu, cart quantity changes, total bill, demo checkout and local order history. It does not send an order to a restaurant and does not process real payment or delivery.

## Pages

- `index.html` — home and train search form
- `pages/train-search.html` — trains between stations
- `pages/live-status.html` — live train status
- `pages/train-details.html` — train information and schedule
- `pages/stations.html` — station details, live board and nearby stations
- `pages/tools.html` — PNR, fare, coach and autocomplete
- `pages/food.html` — food menu and cart demo
- `pages/orders.html` — local demo order history

## Video explanation points

1. HTML creates the pages and forms; CSS/Bootstrap makes them responsive; JavaScript handles interaction and display.
2. The browser JavaScript sends a `fetch()` request directly to RapidAPI with the RapidAPI key and host headers. RapidAPI returns JSON, and JavaScript displays the returned data.
3. Station autocomplete requests station matches while the user types.
4. Train search uses the selected station codes and date; schedule and live status use the train number.
5. PNR, fare, station board, nearby station and coach tools call their matching endpoints.
6. Food menu/cart/order history use local JavaScript data and `localStorage`; checkout is a demo only.
