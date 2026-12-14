# TitleForge — Viral Title & Hashtag Generator for Short Videos

A free, open-source web tool that helps short-video creators generate
scroll-stopping titles and ready-to-paste hashtag sets for YouTube Shorts,
TikTok, and Instagram / Facebook Reels.

No sign-up, no tracking, no server: everything runs locally in your browser.

## Features

- **4 title styles** — Clickbait, Question, List/Number, and Clean & Simple
- **8 categories** — Gaming, Funny, Product/Shopping, Food, Travel, Tech,
  Fitness, and General, each with its own hashtag pool
- **Platform-aware hashtags** — different tag sets for YouTube Shorts,
  TikTok, and Reels, plus an automatic hashtag built from your topic
- **One-tap copy** — copy a single title (with hashtags), all titles, or
  just the hashtag set; works with a clipboard fallback for older browsers
- **Character counts** shown for every generated title
- **Recent topics** remembered locally (localStorage) for quick re-runs
- **Dark / light theme** with system-preference detection
- **Fully responsive** — designed mobile-first, tested across screen sizes
- **Accessible** — semantic HTML, aria labels, live-region toast messages,
  and `prefers-reduced-motion` support

## How to use

1. Open `index.html` in any modern browser (or serve the folder with any
   static host, e.g. GitHub Pages).
2. Type what your video is about, e.g. `GTA 6 giant snake`.
3. Pick a category, platform, and style.
4. Hit **Generate** and copy your favourite title + hashtags.

## Run locally

No build step and no dependencies. Either open `index.html` directly, or:

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
titleforge/
├── index.html   # page structure
├── style.css    # responsive styling, light/dark themes
├── app.js       # title templates, hashtag pools, UI logic
├── LICENSE      # MIT License
└── README.md
```

## Browser & device testing

Because creators open this tool from every kind of phone and browser,
cross-browser and real-device testing matters a lot for this project
(clipboard behaviour, iOS input zoom, small-screen layout, dark mode).

This project is tested with BrowserStack.

[![BrowserStack](https://www.browserstack.com/images/layout/browserstack-logo-600x315.png)](https://www.browserstack.com/open-source)

## Contributing

Issues and pull requests are welcome. Good first contributions:

- New title templates for existing styles
- New categories or hashtag pools
- Translations of the UI

Please keep the project dependency-free (vanilla HTML/CSS/JS) so it stays
fast and easy to host anywhere.

## License

[MIT](LICENSE) — free to use, modify, and share.
