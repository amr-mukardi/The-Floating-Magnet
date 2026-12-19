<p align="center"><img src="assets/cover.png" alt="The Floating Magnet — Interactive English Lesson" width="100%"></p>

# The Floating Magnet — Interactive English Lesson

A bilingual (English ⇄ Arabic) interactive reading lesson, built from the *Reading Course – Episode 12* materials of the zAmericanEnglish channel.

**Live Demo:** https://the-floating-magnet.vercel.app

## Features

- English (default) and Arabic with full RTL support; the language choice is remembered
- Video lesson with playback speed
- Flip-card vocabulary with pictures and pronunciation
- Read & Listen: audio-synced story with word highlighting and Arabic translation
- Interactive Simulator: perform the floating-magnet experiment step by step
- Picture crossword, quiz, "Build a Sentence", Idiom Podium and homework
- PDF download of the original lesson sheet
- Responsive, keyboard-accessible, works offline-first as a static site (no build step)

## Screenshots

| | | |
|:--:|:--:|:--:|
| <img src="screenshots/01-home.png" width="220"><br>Home | <img src="screenshots/02-home-ar.png" width="220"><br>Home (Arabic / RTL) | <img src="screenshots/03-video.png" width="220"><br>Video lesson |
| <img src="screenshots/04-vocabulary.png" width="220"><br>Vocabulary cards | <img src="screenshots/05-read-listen.png" width="220"><br>Read & Listen | <img src="screenshots/06-simulator.png" width="220"><br>Interactive Simulator |
| <img src="screenshots/07-crossword.png" width="220"><br>Crossword | <img src="screenshots/08-quiz.png" width="220"><br>Quiz | <img src="screenshots/09-build-a-sentence.png" width="220"><br>Build a Sentence |
| <img src="screenshots/10-idiom-podium.png" width="220"><br>Idiom Podium | <img src="screenshots/11-homework.png" width="220"><br>Homework | |

<p align="center"><img src="screenshots/desktop-home.png" width="48%"> <img src="screenshots/desktop-crossword.png" width="48%"></p>

## Project structure

```
index.html            # the whole app (HTML + CSS + JS)
assets/               # images, audio, video, PDF, cover.png
screenshots/          # README screenshots
vercel.json           # clean URLs + caching headers
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

**GitHub:** create a repository, then push this folder (the largest file is the 27 MB video, below GitHub's 100 MB limit).

**Vercel:** import the GitHub repository (Framework Preset: *Other*, no build command, output directory: `.`), or run `vercel --prod` from this folder.

## Credits

Lesson content: zAmericanEnglish Channel (Episode 12).
Interactive version designed by AMR AL-MUKARDI · عمرو المكردي.
