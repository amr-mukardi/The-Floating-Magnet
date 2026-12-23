<p align="center"><img src="docs/cover.png" alt="The Floating Magnet — Interactive English Lesson" width="100%"></p>

<h1 align="center">The Floating Magnet</h1>
<p align="center">A bilingual (English ⇄ Arabic) interactive reading lesson with video, vocabulary, listening, a science simulator, crossword, quiz and homework.</p>

<p align="center">
  <a href="https://the-floating-magnet.vercel.app"><img alt="Live Demo" src="https://img.shields.io/badge/Live%20Demo-the--floating--magnet.vercel.app-13BCFF?style=for-the-badge&logo=vercel&logoColor=white"></a>
  <img alt="No build step" src="https://img.shields.io/badge/build-none-42B23C?style=for-the-badge">
  <img alt="PWA" src="https://img.shields.io/badge/PWA-ready-F03A75?style=for-the-badge">
</p>

**Live Demo:** https://the-floating-magnet.vercel.app

Built from the *Reading Course – Episode 12* materials of the zAmericanEnglish channel.

## Features

- English (default) and Arabic with full RTL support; the choice is remembered (`?lang=ar` opens Arabic directly)
- Video lesson with playback speed
- Flip-card vocabulary with pictures and pronunciation
- Read & Listen: audio-synced story with word highlighting and Arabic translation
- Interactive Simulator: perform the floating-magnet experiment step by step
- Picture crossword (keyboard- and touch-friendly, 3 reveals), quiz, Build a Sentence, Idiom Podium and homework
- PDF download of the original lesson sheet
- Responsive, accessible, installable (PWA) and works offline for the app shell — plain HTML/CSS/JS, no build step

## Screenshots

| | | |
|:--:|:--:|:--:|
| <img src="docs/screenshots/01-home.png" width="220"><br>Home | <img src="docs/screenshots/02-home-ar.png" width="220"><br>Home (Arabic / RTL) | <img src="docs/screenshots/03-video.png" width="220"><br>Video lesson |
| <img src="docs/screenshots/04-vocabulary.png" width="220"><br>Vocabulary cards | <img src="docs/screenshots/05-read-listen.png" width="220"><br>Read & Listen | <img src="docs/screenshots/06-simulator.png" width="220"><br>Interactive Simulator |
| <img src="docs/screenshots/07-crossword.png" width="220"><br>Crossword | <img src="docs/screenshots/08-quiz.png" width="220"><br>Quiz | <img src="docs/screenshots/09-build-a-sentence.png" width="220"><br>Build a Sentence |
| <img src="docs/screenshots/10-idiom-podium.png" width="220"><br>Idiom Podium | <img src="docs/screenshots/11-homework.png" width="220"><br>Homework | |

<p align="center"><img src="docs/screenshots/desktop-home.png" width="48%"> <img src="docs/screenshots/desktop-crossword.png" width="48%"></p>

## Project structure

```
the-floating-magnet/
├── index.html              # app shell + SEO metadata
├── 404.html                # custom bilingual 404 page
├── site.webmanifest        # PWA manifest
├── sw.js                   # service worker (offline app shell; media never cached)
├── robots.txt
├── sitemap.xml
├── vercel.json             # clean URLs, security + caching headers, icon rewrites
├── package.json
├── assets/
│   ├── css/style.css
│   ├── js/app.js
│   ├── images/             # lesson illustrations and logo (WebP/PNG)
│   ├── audio/reading.mp3
│   ├── video/              # lesson.mp4 + poster.jpg
│   └── docs/The-Floating-Magnet.pdf
├── meta/                   # favicons, app icons and the Open Graph image
│   ├── favicon.ico · favicon.svg · favicon-16x16.png · favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png · android-chrome-512x512.png · maskable-icon-512x512.png
│   └── og-image.jpg · og-image.png   # 1200×630
└── docs/                   # README media only (not deployed)
    ├── cover.png
    └── screenshots/
```

## Run locally

Open `index.html` in a browser, or serve the folder (needed for the service worker):

```bash
npm start      # or: npx serve .
```

## Deploy

**GitHub:** create a repository and push this folder. The largest file is the 27 MB video, below GitHub's 100 MB limit.

**Vercel:** import the repository with *Framework Preset: Other*, no build command and output directory `.`, or run `vercel --prod` from this folder. `.vercelignore` keeps README media out of the deployment.

After the first deploy, check the share preview with the Facebook Sharing Debugger / LinkedIn Post Inspector, and submit `https://the-floating-magnet.vercel.app/sitemap.xml` in Google Search Console.

## Credits

Lesson content: zAmericanEnglish Channel (Episode 12).
Interactive version designed by AMR AL-MUKARDI · عمرو المكردي.
