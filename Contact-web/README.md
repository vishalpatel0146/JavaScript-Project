# Keeper – Digital Contact Management Website

**Your contacts, organized in one place.**

Keepr is a web-based contact manager that replaces paper business cards and contact notebooks with a clean digital dashboard. Users can save, search, view, edit, delete and favourite their business contacts, all inside the browser with no backend required.

The interface is a premium **dark-theme SaaS-style UI**: a floating glass sidebar, gradient accents, glowing components and a fully responsive layout.

---

## ✨ Features

- **Dashboard:** Overview with stat tiles, a hero banner, recently added and saved cards.
- **Add Contact:** Save new contacts with name, designation, company, phone, email and website, with form validation.
- **All Contacts:** Browse every saved contact as a card, with **live search** by name, company, phone or email.
- **Contact Details:** Full profile view with contact information and notes.
- **Edit Contact:** Update previously saved information.
- **Delete Contact:** Remove a contact after a confirmation dialog.
- **Favourite Contacts:** Star important contacts and view them on their own page.
- **Dynamic Rendering:** Contact cards are generated with JavaScript.
- **Avatar Initials:** Initials are generated automatically from contact names.
- **LocalStorage:** Data persists in the browser between visits.
- **Responsive Design:** Desktop, laptop, tablet and mobile layouts.

---

## 🎨 UI Redesign

The interface was completely redesigned **without touching any HTML or JavaScript**. Every HTML ID, class, attribute and JavaScript function is unchanged, so all behaviour is identical to the original. All visual changes live in `assets/css/style.css`.

### Design system

| Area | What it uses |
|---|---|
| **Theme** | Deep navy/charcoal background with soft indigo, violet and cyan ambient glows and a faint fading grid |
| **Accent** | Indigo → violet gradient for primary actions and the active navigation item |
| **Typography** | *Plus Jakarta Sans* for headings and numbers, *Inter* for body text (both self-hosted) |
| **Surfaces** | Raised glass cards with subtle borders, inner highlights, depth shadows and 20–28px rounded corners |
| **Motion** | Short hover lifts, glow transitions and a floating hero artwork, disabled automatically for users who prefer reduced motion |

### Layout changes per page

| Page | Redesign |
|---|---|
| **Dashboard** (`index.html`) | Gradient hero with tilted sample-card artwork, icon-first stat tiles with colour-matched glows, glass contact cards |
| **All Contacts** (`cards.html`) | Glass search toolbar with focus glow, count pill, responsive card grid |
| **Add Card** (`add-card.html`) | Icon-led form fields, glowing focus ring, pill-style validation badges that never shift the layout |
| **Edit Card** (`edit-card.html`) | Same form system as Add, with a profile chip in the sidebar |
| **Card Details** (`card-detail.html`) | Profile card with gradient banner and overlapping avatar, icon-tile contact rows, one-row action buttons, redesigned delete modal |
| **Favourites** (`favourite-card.html`) | Same card system with amber-glow stars and a designed empty state |

### Responsive behaviour

| Screen | Behaviour |
|---|---|
| **Desktop (≥ 1280px)** | Floating sidebar, 4-column stats, 3-column cards, hero artwork |
| **Laptop (1025–1279px)** | Slimmer sidebar, 2×2 stat grid |
| **Tablet (769–1024px)** | Sidebar collapses to an icon rail; labels appear as tooltips on hover |
| **Mobile (≤ 768px)** | Compact top bar and a floating bottom navigation dock; single-column content |
| **Small phones (≤ 380px)** | Tighter spacing and type |

---

## 🛠️ Technologies Used

- HTML5
- CSS3 (custom properties, Grid, Flexbox, `:has()`, `color-mix()`, `mask`)
- JavaScript (ES6)
- Browser LocalStorage
- SVG icons
- Remix Icon (CDN, used by the markup for a few icon classes)
- Inter and Plus Jakarta Sans variable fonts (self-hosted in `assets/fonts`, SIL Open Font License)

No frameworks, build tools or npm packages are required.

---

## 📂 Project Structure

```text
CardVault/
│
├── index.html
├── cards.html
├── add-card.html
├── edit-card.html
├── card-detail.html
├── favourite-card.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── add-contact.js
│   │   ├── card-detail.js
│   │   ├── card.js
│   │   ├── delete.js
│   │   ├── edit-card.js
│   │   └── favourite-card.js
│   ├── fonts/            (Inter, Plus Jakarta Sans + licences)
│   ├── images/
│   │   ├── logo.svg
│   │   └── sample-cards/
│   └── icons/
│
└── README.md
```

### How `style.css` is organised

1. Fonts and design tokens (colours, spacing, radii, shadows)
2. Base styles and ambient background
3. App shell: sidebar, header, content area
4. Components: buttons, badges, stat tiles, contact cards, forms, upload
5. Pages: dashboard, contacts, add card, card details
6. Modal and form validation
7. States and utilities: empty states, scrollbars, reduced motion
8. Responsive breakpoints

To change the colour scheme, edit the variables at the top of `:root`, such as `--primary`, `--grad-brand` and `--card-bg`.

---

## ⚙️ How It Works

1. **Add:** The user fills in the Add Contact form.
2. **Store:** JavaScript saves the contact to LocalStorage.
3. **Display:** Saved contacts render dynamically on the dashboard and listing pages.
4. **Search:** The search box filters the list as you type.
5. **View:** Opening a card shows the full profile.
6. **Edit:** Changes replace the previously stored data.
7. **Favourite:** The star toggles favourite status.
8. **Delete:** Removing a contact deletes it from LocalStorage after confirmation.

### Data management

- Contact data persists after refreshing the page in the same browser.
- Favourite status is stored with each contact.
- Deleted contacts are removed from the stored collection.

> **Note:** All data is stored locally in the user's browser. There is currently no backend database, cloud sync or authentication.

---

## 🚀 Getting Started

```bash
git clone YOUR_REPOSITORY_URL
cd CardVault
```

Then open `index.html` in a modern browser, or use the **Live Server** extension in VS Code.

A recent browser (Chrome, Edge, Firefox or Safari from 2023 onwards) is recommended.

---

## 📌 Known Limitations

- The dashboard's stat numbers and sample cards in `index.html` are static HTML and do not reflect saved contacts.
- The "View Details" links on the dashboard's sample cards point to `card-details.html`, but the file is named `card-detail.html`.
- The Meeting Notes panel on the details page is placeholder text shown for every contact.

---

## 🔮 Future Improvements

- Filter and sort contacts.
- Import and export contact data.
- Connect the dashboard statistics to real saved data.
- Backend and database integration.
- User authentication.
- Cloud-based contact synchronization.

---

## Explanation Video ;- 
https://drive.google.com/file/d/1MbKY7SKpyRBwLZ12veBmiXrdQJTBnoSQ/view?usp=sharing

---

**Keepr – Your contacts, organized in one place.**
