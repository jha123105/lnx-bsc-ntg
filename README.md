# Dev & Linux Field Guide

A responsive, beginner-friendly static website covering:

- HTML fundamentals
- CSS fundamentals and responsive layouts
- JavaScript basics and DOM events
- Basic Linux networking commands and troubleshooting

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in your browser.

For a local development server, you can run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `dev-linux-field-guide`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings.

## Customize

- Edit the page content in `index.html`.
- Change colors, spacing, and responsive layouts in `styles.css`.
- Add or update interactions in `script.js`.

## Notes

- The website is plain HTML, CSS, and JavaScript. It does not require a framework or build step.
- The Google Fonts import is optional. The page has fallback fonts if the font service is unavailable.
- Linux command output varies by distribution and network setup. Some commands may not be installed by default.
- Use networking commands only on systems and networks you own or are authorized to inspect.
