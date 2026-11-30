# Personal Developer Portfolio (Static HTML / CSS / Vanilla JS)

A modern, dark-themed, responsive software developer portfolio built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**—zero frameworks, zero build steps, and ready to open directly in a browser or deploy to **Cloudflare Pages**.

## Project Structure

```text
├── index.html                   # Semantic HTML5 markup & SEO / Open Graph metadata
├── style.css                    # Modular dark editorial CSS3 design system
├── script.js                    # Editable project/journey data, navigation, filter, modal & reveal logic
├── assets/
│   ├── favicon.svg              # Vector monogram favicon (replace with your own)
│   ├── resume-placeholder.pdf   # Sample CV PDF (replace with your real CV)
│   └── images/                  # Project & studio preview images
└── README.md                    # Setup & Cloudflare Pages deployment guide
```

## Quick Customization Guide

1. **Personal Details & Social Links**:
   - Search `index.html` and `script.js` for `[Your Name]`, `your.name@example.com`, `your-username`, and `your-profile`.
2. **Replace CV / Resume**:
   - Replace `assets/resume-placeholder.pdf` with your actual PDF resume (keep the filename or update the `href` on the **Download CV** buttons in `index.html`).
3. **Edit Featured Projects**:
   - Open `script.js` and edit the `PROJECTS` array at the top of the file. Each project has `title`, `category`, `year`, `description`, `tech`, `image`, `githubUrl`, `liveUrl`, and `highlights`.
4. **Contact Form Backend**:
   - Because this is a pure static site, the contact form in `index.html` is a frontend template. Connect its `action` or JavaScript submit handler to a static form service (e.g., Formspree, Web3Forms, or Cloudflare Workers) to receive live emails.

## Running Locally

- **Option 1 (Direct File Open)**: Double-click `index.html` in your file explorer to open it directly in any modern browser.
- **Option 2 (Local HTTP Server)**: Run `npx serve .` or `python3 -m http.server 8080`.

## Deploying to Cloudflare Pages

1. Push `index.html`, `style.css`, `script.js`, and `assets/` to a GitHub/GitLab repository (or upload the folder directly in the Cloudflare Pages dashboard).
2. In **Cloudflare Pages** -> **Create a project**:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/` (or `.`)
3. Deploy — your site will be live globally on Cloudflare's edge network.
