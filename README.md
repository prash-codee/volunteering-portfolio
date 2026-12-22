# Prasad Kumar Panda — Interactive Volunteering Portfolio

An interactive, responsive personal portfolio built from Prasad Kumar Panda's Event Volunteer Portfolio PDF. Zero build tools or frameworks required — just open `index.html` or deploy straight to GitHub Pages.

## Features
- **Dark & Light Theme Toggle** (saved automatically in browser storage)
- **Interactive Hero** with animated role highlights, live availability badge, animated stat counters, and copyable contact chips
- **Filterable Experience & Internship Cards** (`All`, `Volunteering`, `Tech Team`, `Internship`) with click-to-open detail modals
- **Certificates Showcase** with built-in digital previews of both certificates and a full lightbox viewer (auto-switches to real images when dropped into `pics/certificates/`)
- **Skills & Interactive Preferred Roles** selector with direct "Invite for this role" jump button
- **Filterable Anime & Gaming Interests** (`Anime`, `Characters`, `Gaming`)
- **Photo Gallery** mapped directly to `pics/` with keyboard-navigable lightbox (`←`, `→`, `Esc`)
- **Quick Event Invite Builder** that drafts an email (`mailto:`) or copies a ready-to-paste message for Instagram / WhatsApp

## Folder Structure
```text
volunteering-portfolio/
├── index.html          # Website layout & modal shells
├── css/
│   └── styles.css      # Dark & light themes, animations, responsive grid
├── js/
│   ├── data.js         # 👈 Edit THIS file to add or update any info
│   └── app.js          # Interactive rendering, filters, modals & lightbox
├── pics/               # 👈 Drop ALL your photos into these subfolders
│   ├── profile/        # avatar.jpg
│   ├── events/         # animetro-minna-bazaar.jpg, halloween-dlf-tower.jpg, diwali-loka-cafe.jpg
│   ├── certificates/   # animetro-certificate.png, riseway-internship.png
│   ├── gallery/        # Extra moments, anime/gaming images, behind-the-scenes
│   └── README.md       # Quick guide to naming & adding photos
└── README.md
```

## How to Add More Info Later
1. Open [`js/data.js`](js/data.js).
2. Scroll to the section you want to update (`experiences`, `certificates`, `skills`, `interests`, `preferredRoles`, or `gallery`).
3. Copy the commented template right inside that list, fill in your new details, and save!

## How to Add Your Pictures
Drop images into the matching subfolder inside [`pics/`](pics/README.md). If you use the default filenames listed above, they appear automatically on refresh — no code changes needed!

## Publishing on GitHub Pages
1. Push this folder to your GitHub repository (`prasad692007/volunteering-portfolio`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select branch `main` and folder `/ (root)`, then click **Save**.
4. Your interactive portfolio will be live at `https://prasad692007.github.io/volunteering-portfolio/`.
