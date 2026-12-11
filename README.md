# Vir — Flutter Developer Portfolio

Personal portfolio for a Flutter and Kotlin mobile developer. Built as a single static page with plain HTML, CSS and JavaScript, so it needs no build step.

## Structure

```
.
├── index.html            # Page markup (scenes: Intro, apps, MotionFlow, All projects, Contact)
├── assets/
│   ├── css/style.css     # All styles
│   ├── js/main.js        # Interactions, WebGL backdrop, sound, project grid
│   ├── images/           # Screenshots and images
│   └── docs/             # Resume PDF
├── demos/                # Optional hosted app demos shown inside the phone mockups
└── .nojekyll             # Serve files as-is on GitHub Pages
```

## Editing content

Open `assets/js/main.js` and edit the `CONFIG` block at the top:

- `CONFIG.email`: your contact email (used by every "Get in touch" button)
- `PROJECTS`: cards in the "All projects" section (`n` name, `d` description, `t` tags, `c` accent colour, `l` link)
- `DEMOS`: put real demo HTML in `html`, or a URL in `src`, to replace a phone's mock screen

To add the resume, put the PDF in `assets/docs/` and set the two `Resume` links in `index.html` to `assets/docs/<file>.pdf`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy

Settings → Pages → Deploy from branch → `main` / root.
