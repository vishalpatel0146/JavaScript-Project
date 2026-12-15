
# 🚆 RailConnect
### Your Journey, Made Smarter.

RailConnect is a responsive railway travel assistance web application designed to make train journeys easier and more convenient.

It brings railway information, train search, station details and food ordering features together in one platform.

---

## ✨ Features

### 🚉 Railway Services

- **Train Search:** Search trains between source and destination stations.
- **Station Autocomplete:** Get station suggestions while entering station names.
- **Live Train Status:** Check train running status and station-wise updates.
- **Train Details:** View train information and complete route schedule.
- **Station Information:** Explore station details and available trains.
- **Nearby Stations:** Find nearby railway stations.
- **Coach Position:** Check train coach position information.
- **PNR Status:** Check passenger PNR status.
- **Fare Enquiry:** Get fare information using journey details.
- **Train Autocomplete:** Search trains using train suggestions.

### 🍔 Food Ordering System

- Browse sample restaurants.
- Explore available food items.
- Add food items to the cart.
- Increase or decrease item quantity.
- Remove products from the cart.
- Calculate the total bill automatically.
- Complete a demo checkout.
- View local order history.
- View a demo order tracking timeline.

### 🎨 User Interface

- Responsive website design.
- Dark and Light theme support.
- English, Hindi and Gujarati translation support.
- Interactive navigation and user-friendly layouts.
- Separate pages for different railway services.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| Bootstrap 5 | Responsive components and grid |
| JavaScript | Functionality and interactivity |
| LocalStorage | Saving preferences, cart and demo orders |
| Fetch API | Sending API requests |
| RapidAPI | Railway information services |

---

## 📂 Project Structure

```text
RailConnect/
│
├── index.html
│
├── pages/
│   ├── train-search.html
│   ├── live-status.html
│   ├── train-details.html
│   ├── stations.html
│   ├── tools.html
│   ├── food.html
│   └── orders.html
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   ├── train.css
│   │   ├── train-search.css
│   │   ├── live-status.css
│   │   ├── station-autocomplete.css
│   │   ├── food.css
│   │   └── food-page.css
│   │
│   └── js/
│       ├── app.js
│       ├── storage.js
│       ├── language.js
│       ├── rail-api-client.js
│       ├── station-autocomplete.js
│       ├── train.js
│       ├── train-search.js
│       ├── train-details.js
│       ├── live-status.js
│       ├── stations-page.js
│       ├── tools.js
│       ├── food.js
│       ├── food-page.js
│       └── orders.js
│
└── README.md
```

---

## 🔌 Railway API Integration

RailConnect uses RapidAPI to request railway-related information.

The API client includes functions for:

- Station and train autocomplete.
- Train search between stations.
- Live train running status.
- Train schedule and details.
- Coach position.
- Station information.
- Station train board.
- Nearby stations.
- PNR status.
- Fare enquiry.

API responses are handled using JavaScript Fetch API.

**Note:** Actual railway information depends on API availability, subscription limits and successful API responses.

---

## 🛒 Food Ordering

The food ordering module is a frontend demonstration.

It includes sample restaurant and food data, cart management, quantity updates, automatic bill calculation, demo checkout and local order history.

**Note:** Real restaurant ordering, online payments and actual food delivery are not connected.

---

## Explanation Video
https://drive.google.com/file/d/160MusxpuUbgkZ7PlnBsDjj38GPKFga_r/view?usp=sharing

---

### Created for educational and learning purposes.
