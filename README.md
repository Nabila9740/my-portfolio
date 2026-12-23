# Nabila Sharif — Personal Portfolio

A responsive, modern personal portfolio built with **HTML5**, **Tailwind CSS v4**, **daisyUI v5**, and **Vanilla JavaScript** (no frontend JS frameworks).

## Tech Stack
- **HTML5** (semantic landmarks, accessible forms & labels)
- **Tailwind CSS v4** (loaded cleanly via official `@tailwindcss/browser@4` CDN)
- **daisyUI v5** (custom `nabila-dark` and `nabila-light` themes saved in `localStorage`)
- **Vanilla JavaScript** (mobile menu, scroll reveal, active nav highlighting, resume fallback modal, asset hydration, contact form validation with `mailto:` draft handoff)
- **Python 3 build script** (`scripts/build.py` — zero external dependencies, prepares `dist/` for Netlify)

## Folder Structure
```text
Nabila Portfolio/
├── index.html                        # Main portfolio page
├── projects/
│   ├── smart-hospital.html           # Verified from github.com/Nabila9740/Hospital-Management-System
│   ├── mediconnect.html              # Editable placeholder (no public repo found)
│   └── smart-campus.html             # Editable placeholder (no public repo found)
├── assets/
│   ├── css/style.css                 # Custom daisyUI themes, glassmorphism & animations
│   └── js/
│       ├── asset-manifest.js         # Auto-updated by scripts/build.py
│       └── main.js                   # Interactive functionality
├── public/
│   ├── images/
│   │   ├── projects/ucare-*.svg      # Real Figma mockups from Hospital-Management-System repo
│   │   ├── profile.png               # (Add your own photo here)
│   │   ├── hospital-project.png      # (Optional custom screenshot override)
│   │   ├── mediconnect.png           # (Add your own screenshot here)
│   │   └── campus-hub.png            # (Add your own screenshot here)
│   └── resume/
│       └── Nabila-Sharif-Resume.pdf  # (Add your own resume PDF here)
├── scripts/build.py                  # Copies site + flattens public/ into dist/
├── netlify.toml                      # Netlify build command, publish dir & security headers
└── _redirects                        # Clean project detail URLs
```

## How to Run Locally
No Node.js installation is required.

1. Build the production-style `dist/` directory:
   ```bash
   python scripts/build.py
   ```
2. Serve `dist/` locally:
   ```bash
   python -m http.server 8000 --directory dist
   ```
3. Open `http://localhost:8000` in your browser.

> **Tip:** Whenever you add your photo, screenshots, or resume PDF inside `public/`, run `python scripts/build.py` again so `dist/assets/js/asset-manifest.js` automatically enables them with zero code changes and zero 404 console errors.

## How to Deploy to Netlify
1. Push this repository to GitHub (e.g., under `https://github.com/Nabila9740`).
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Select your GitHub repository.
4. Netlify automatically detects `netlify.toml`:
   - **Build command:** `python3 scripts/build.py`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

## Before Publishing Checklist
- [ ] Add your real photo at `public/images/profile.png`
- [ ] Add your actual resume PDF at `public/resume/Nabila-Sharif-Resume.pdf`
- [ ] Add real screenshots for MediConnect (`public/images/mediconnect.png`) and Smart Campus HubOne (`public/images/campus-hub.png`)
- [ ] Replace editable placeholders on `projects/mediconnect.html` and `projects/smart-campus.html`
- [ ] Add verified GitHub repository and Live Demo URLs as projects are published/deployed
- [ ] Fill in your exact role & development challenges on `projects/smart-hospital.html`
- [ ] Optionally connect the contact form to a service (e.g., Netlify Forms or Formspree)
