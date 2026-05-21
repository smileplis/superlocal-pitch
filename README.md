# Superlocal — YC Pitch Deck

Static web slide deck for the Superlocal YC Summer 2026 application.

## How to open

Open `index.html` directly in any modern browser (Chrome, Firefox, Safari, Edge).
No build step, no server, no dependencies.

## Navigation

| Action | Control |
|---|---|
| Next slide | Arrow Right / Arrow Down |
| Previous slide | Arrow Left / Arrow Up |
| Slide overview grid | Escape |
| Jump to slide | Click a progress dot at the bottom |
| Swipe (desktop) | Swipe left / right |

## Export to PDF

1. Open `index.html` in Google Chrome
2. Press `Ctrl + P` (Windows/Linux) or `Cmd + P` (macOS)
3. Set Destination to "Save as PDF"
4. Set Layout to "Landscape"
5. Set Margins to "None"
6. Enable "Background graphics"
7. Click Save

Each slide prints as one page. The print stylesheet removes navigation UI automatically.

## Deploy to GitHub Pages

1. Push the `superlocal_pitch/` folder to a GitHub repo
2. Go to repo Settings > Pages
3. Set Source to "Deploy from a branch", branch `main`, folder `/ (root)`
4. Your deck will be live at `https://<username>.github.io/<repo>/`

## File structure

```
superlocal_pitch/
  index.html   — all 13 slide sections
  style.css    — full design system + layouts + responsive + print
  script.js    — navigation, keyboard, swipe, overview, copy buttons
  README.md    — this file
```

## Slide map

| # | Slide | Type |
|---|---|---|
| 1 | Title | Brand gradient |
| 2 | The Problem | Content |
| 3 | The Solution | Content |
| 4 | The Product | Content |
| 5 | Market Size | Content |
| 6 | Business Model | Content |
| 7 | Traction | Content |
| 8 | Competition | Content |
| 9 | Go-To-Market | Content |
| 10 | The Team | Content |
| 11 | The Ask | Brand gradient |
| 12 | Close | Brand gradient |
| 13 | Application Notes | Internal (amber) |

Slide 13 is accessible via a small link at the bottom of slide 12. It contains copyable suggested answers for unanswered YC application questions and is not shown in the main progress counter.
