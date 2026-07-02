# Rovik Flores — Portfolio v3
## "Sharp Technician" — Slate-ink + restrained orange-red accent

---

## 📁 File Structure

```
rovikflores.github.io/
├── index.html         ← Home page (hero, 3 featured projects, about, certs, experience, contact)
├── portfolio.html      ← Full project archive — add new work here over time
├── css/
│   └── style.css       ← Shared by BOTH pages — one place to control the whole look
├── js/
│   └── main.js          ← Shared interactivity (nav, reveals, filters)
├── images/             ← All your photos & project covers go here
└── README.md
```

Because both pages share the same CSS/JS files, any palette or layout tweak you make
updates the whole site at once — you never have to edit two places.

---

## 🖥️ Opening in VS Code

1. Unzip this folder, rename it to `rovikflores.github.io`
2. Open VS Code → `File` → `Open Folder` → select it
3. Install the **Live Preview** extension (Microsoft) via `Ctrl+Shift+X`
4. Right-click `index.html` → **Show Preview**
5. Click the "Open in Browser" icon in the preview panel to see it full-size

---

## 🖼️ Adding Your Photos

Drop files into `images/` with these exact names (or update the `src=""` in the HTML if you rename them):

| Filename | Used for | Suggested size |
|---|---|---|
| `hero-bg.jpg` | Hero background image | tall, ~1200×1600px |
| `rovik-about.jpg` | About section photo | ~800×1000px |
| `trifactor-cover.webp` | Project 1 cover | ~1080×675px |
| `velox-cover.webp` | Project 2 cover | ~1080×675px |
| `perries-cover.webp` | Project 3 cover | ~1080×675px |

Until you add real images, the site shows clean placeholder boxes — nothing looks "broken."

---

## ➕ Adding a New Project to the Archive (portfolio.html)

This is the main reason the archive page exists — so you never touch the homepage again.

1. Open `portfolio.html` in VS Code
2. Find the comment block that says `HOW TO ADD A NEW PROJECT`
3. Copy one entire `<a class="archive-card reveal" ...> ... </a>` block
4. Paste it right above the "Coming Soon" placeholder card
5. Update these 4 things in your pasted copy:
   - `href` → link to the live project page (or `#` if you don't have one yet)
   - `data-category` → one of: `graphic-design`, `motion`, `branding`, `packaging`
   - `src="images/your-cover.webp"` → your new image filename
   - The text inside `<span class="archive-card__tag">` and `<h3 class="archive-card__title">`
6. Save — that's it. The filter buttons at the top automatically pick it up because they filter by `data-category`.

**To feature a project bigger (spans 2 columns):**
Add the class `archive-card--feature` next to `archive-card` in the `<a>` tag.

---

## 🎨 Adjusting the Color Palette

All colors live at the top of `css/style.css` inside `:root { ... }`:

```css
--color-ink:     #12161B;   /* dominant dark background */
--color-paper:   #F2F1EC;   /* light section background */
--color-accent:  #C2541F;   /* the one accent color — use sparingly */
```

Change any hex value here and it updates across both pages instantly.

---

## 🚀 Deploying to GitHub Pages

```bash
git init
git remote add origin https://github.com/rovikflores/rovikflores.github.io.git
git add .
git commit -m "Launch v3 portfolio"
git push -u origin main
```

Site goes live at **https://rovikflores.github.io** in 1–2 minutes.

For future updates (like adding a new project):

```bash
git add .
git commit -m "Add [project name] to portfolio"
git push
```

---

*Built by hand in VS Code · No templates, no page builders*
