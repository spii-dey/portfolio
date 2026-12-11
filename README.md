# SPIDEY // Earth-616 Portfolio

A Spider-Man inspired personal & gaming portfolio website built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero backend, zero frameworks, and full client-side persistence via `localStorage` with a JSON fallback in `data.js`.

---

## Features

- **Cinematic Preloader & Atmospheric Effects**: Interactive animated spider-web background (`#web-canvas`), hanging spider emblem, comic halftone & web overlays, and a 5-second Spider HUD preloader (`250ms` fast reveal on the Admin route).
- **Real-Time 3D Spider-Man Logo**: WebGL extruded 3D Spider emblem rendered directly on the Home screen alongside rotating quotes.
- **Dedicated Single-Section Navigation**:
  - **Home**: Bold `SPIDEY` title, rotating quotes, 3D WebGL logo, and **Read More** call-to-action.
  - **About**: Rotating quotes, CS student bio, personal specs (`Male`, `Straight`, `Age 21`, `180 cm`, `51 kg`, `Tamil Nadu`), languages (`Malayalam`, `Tamil`, `English`, `Hindi`), and live rotating favorite-game highlight.
  - **Games Vault (`66` titles)**: Searchable, filterable (`All`, `Favorites ★`, `Most Used`, `Least Used`), sortable poster vault with real cover art + SVG comic cover fallback.
  - **Hobbies (`4`)**: Interactive hobby cards with tags.
  - **Movies & Series (`233` titles)**: Filterable showcase (`All`, `Movies`, `Web Series`), search, ratings, and favorite toggles.
  - **Fav Songs (`12` tracks / `6` favorite artists)**: Vinyl-inspired now-playing deck UI with track selection, artist chips, and Spotify/external links.
  - **Socials (`4` channels)**: Screen-filling cards with **QR codes**, one-click handle copy, and direct links (**Instagram**, **Discord**, **Snapchat**, **GitHub**).
- **Theme & Suit Switcher**:
  - **Dark / Light Mode Toggle**: Instant theme switch persisted in `localStorage` (`spidey_color_mode`) with full light-mode styling and adaptive canvas web colors.
  - **Suit Themes**: Cycle between `CLASSIC`, `SYMBIOTE`, and `SUIT 2099` (`spidey_suit`).
- **Mobile-Only Floating Menu**:
  - Hidden on desktop (`> 980px`) and active on mobile (`<= 980px`).
  - Fixed bottom liquid-glass dock with quick navigation tabs (`Home`, `About`, `Games`, `Movies`, `Menu`) plus an expandable floating sheet containing all 7 pages, **Dark / Light Mode** toggle, and **Suit Theme** switcher.
- **Hidden Admin Control Center (`/admin/spidey`)**:
  - Client-side **Web Crypto API (`SHA-256`)** authentication (`crypto.subtle.digest`).
  - Full CRUD management for Hero/About, Games, Hobbies, Movies & Series, Fav Songs, and Socials.
  - **Admin-Only Live View Counter**: Tracks browser visits (`spidey_site_views_v1`) with cross-tab live updates via `storage` and `BroadcastChannel`, plus a counter reset option.
  - **Portability**: Export full state as `spidey-portfolio-backup.json`, import `.json` files or pasted JSON, update Admin credentials, or reset to defaults.

---

## Project Structure

```text
spideyport/
├── index.html              # Root portfolio entry point
├── style.css               # Design system, themes, animations, responsive & mobile dock CSS
├── data.js                 # Default dataset & SHA-256 credentials config
├── app.js                  # SPA routing, WebGL 3D logo, UI rendering, views tracker & Admin CRUD
├── README.md               # Project documentation
├── admin/
│   └── spidey/
│       └── index.html      # Dedicated static entry for /admin/spidey
└── assets/
    ├── favicon.svg         # Spider logo favicon
    └── spidey-hero.svg     # Hero SVG asset
```

---

## Running Locally

Because `crypto.subtle` (Web Crypto SHA-256) requires a secure context (`http://localhost`, `http://127.0.0.1`, or `https://`), serve the folder with any static HTTP server rather than opening via `file://`:

### Option 1: VS Code Live Server
1. Open the `spideyport` folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server** (e.g. `http://127.0.0.1:5500/`).

### Option 2: Node / Python Static Server
```powershell
# Using Node.js
npx serve .
```
or:
```powershell
# Using Python
python -m http.server 5500
```

---

## Accessing the Admin Panel

The Admin button is hidden from the public navigation bar. You can access the Admin Control Center in either of two ways:

1. **Direct URL**: Visit `/admin/spidey` (for example `http://127.0.0.1:5500/admin/spidey`).
2. **Search Shortcut**: Type `/admin/spidey` in the **Games** or **Movies & Series** search input.

### Default Credentials (defined in `data.js`)
- **Username**: `spidey@10`
- **Password**: `spidey.v@10`

> You can change both the username and password hash anytime inside **Admin → Security & Backup**, and export your updated JSON backup (`spidey-portfolio-backup.json`) to carry edits across devices.

---

## Tech Stack & Persistence

- **HTML5 / CSS3 / Vanilla ES6+ JavaScript** (no build step or external dependencies)
- **WebGL** (3D Spider-Man centerpiece) & **HTML5 Canvas** (interactive web mesh)
- **Web Crypto API** (`SHA-256` password verification)
- **Storage Keys**:
  - `spidey_portfolio_state_v15` — portfolio content & auth hash
  - `spidey_site_views_v1` — browser visit count & timestamp (Admin-only)
  - `spidey_color_mode` — `'dark'` / `'light'` preference
  - `spidey_suit` — `'classic'` / `'symbiote'` / `'2099'` preference
