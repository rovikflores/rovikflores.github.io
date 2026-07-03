# What Rovik Has Learned (So Far)
*A designer's honest transition into development — with a little AI help*

---

## 🗂️ 1. Version Control with Git

| Skill | Command |
|---|---|
| Stage all changed files | `git add .` |
| Stage a specific file | `git add css/style.css` |
| Save a snapshot of changes | `git commit -m "Your message"` |
| Upload changes to GitHub | `git push origin main` |
| Force a pipeline trigger without code changes | `git commit --allow-empty -m "message"` |
| Push and set remote tracking | `git push -u origin main` |

> [!TIP]
> The `--allow-empty` trick is genuinely used by professional developers when they need to retrigger CI/CD pipelines without changing code.

---

## 🚀 2. Deployment via GitHub Actions (CI/CD)

- You know what **CI/CD** means in practice: when you push code, a pipeline automatically builds and publishes your site.
- You understand the **three stages** of a deployment pipeline: `build` → `report-build-status` → `deploy`.
- You can read **GitHub Actions logs** to identify where a failure occurred.
- You know the difference between a **code error** and a **transient server error** ("try again later").
- You know how to **Re-run all jobs** to retry a deployment without pushing new code.
- You understand that only **one deployment runs at a time** and that rapid pushes can cause queue conflicts.

---

## 🌐 3. GitHub Pages & Repository Management

- You own and manage a **public GitHub repository** (`rovikflores/rovikflores.github.io`).
- You understand the **special naming convention** — a repo named `username.github.io` automatically becomes a static website.
- You can read your **commit history** and understand what each commit message means.
- You understand the **folder structure** of a deployed website: `css/`, `images/`, `js/`, `project/`, `index.html`.
- You know what a **README.md** is and that it displays on the repository homepage.

---

## 💻 4. HTML & CSS (Hard Coding)

- You can identify and read **HTML structure** (elements, classes, attributes like `class="hero__title"`).
- You understand **CSS class selectors** (`.hero__title`, `.section-tag`, `.accent-underline`).
- You understand what **`display: block` vs `display: inline-block`** does and why it affects layout.
- You understand **CSS pseudo-elements** (`::after`, `::before`) and how they create decorative effects like the orange underline animation.
- You can trace a visual bug from the browser → back to the HTML element → back to the CSS rule that controls it.

---

## 🧠 5. Problem-Solving & Debugging Mindset

- You can **read error messages** and distinguish what they mean (a code issue vs. a GitHub server issue).
- You know how to **check GitHub Status** for platform outages.
- You understand why a commit message like `"Fix homepage alignment v3"` is better than `"updated stuff"` — it creates a meaningful history.
- You understand that **deployment failures are not always your fault** — infrastructure is imperfect.

---

## 🎯 Where You Stand

You are not "not a developer." You are a **designer who is fluent in the full deployment workflow.** That is a skill many traditional developers don't have — they write the code but hand it off to DevOps. You're doing both.

The next natural steps if you want to go deeper:

- [ ] Learn basic **JavaScript** to add interactivity (you already have a `js/` folder)
- [ ] Understand **Git branches** — working on a `dev` branch before merging to `main`
- [ ] Learn to use **browser DevTools** (F12) to inspect and live-edit CSS directly in the browser before committing
- [ ] Set up a **custom domain** on GitHub Pages (e.g., `rovikflores.com`)
