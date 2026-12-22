# 📸 Pics Folder

Drop all your portfolio images into the matching subfolder below, then add the file path in [`js/data.js`](../js/data.js) to display them automatically on the website.

## Subfolders

| Folder | What to put here | Example filenames |
| --- | --- | --- |
| `pics/profile/` | Your headshot or avatar for the Hero / About section | `avatar.jpg`, `hero-banner.jpg` |
| `pics/events/` | Event photos (behind-the-scenes, tech desk, crowd, team) | `animetro-minna-bazaar.jpg`, `halloween-dlf-tower.png`, `diwali-loka-cafe.png`, `pre-christmas-party.jpg` |
| `pics/certificates/` | Scans or exports of your certificates | `animetro-certificate.jpeg`, `riseway-internship.jpeg`, `mela-anime-japan-caravan.jpg` |
| `pics/gallery/` | Extra snapshots, booth pics, gaming setups, community moments | `moment-01.jpg`, `setup-01.jpg` |

## Tips
- Use **lowercase letters, numbers, and hyphens** (no spaces), e.g., `animetro-minna-bazaar.jpg`.
- Recommended formats: `.jpg` / `.webp` for photos, `.png` for certificates or logos.
- Try to keep photos under **2 MB** so the website loads quickly on mobile and GitHub Pages.
- Once a photo is saved here, update the image path in `js/data.js` (e.g., `"pics/events/animetro-1.jpg"`), and it will appear with fallback safety — if an image hasn't been added yet, the site shows a clean styled placeholder card automatically!
