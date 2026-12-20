# Building Business Models with AI Agents · 10-Lecture Course Portal

A responsive static website for **Prof. Myeongjae Choi, KAIST Startup Institute**, where students can read the 10-lecture *Building Business Models with AI Agents* series, search across every slide, and complete a hands-on worksheet for each lecture.

- **Live:** https://cmj6517.github.io/ai-agent-bm-en/ (GitHub Pages — `main` branch root, auto-deployed on push to `main`)
- **Repository:** https://github.com/cmj6517/ai-agent-bm-en (public)
- **Working copy:** `projects/ai-agent-bm-en/`
- **Vercel:** Import this repository into Vercel and it deploys as-is at `https://ai-agent-bm-en.vercel.app` (static site configuration).
- **Course assets:** 170 white KAIST slide WebPs (1440×810, English edition) · 170 thumbnails (480px) · 10 English slide PDFs (170 pages total) · 10 English audio lectures (MP3, 2 hr 40 min total) · 10 interactive worksheets

## Structure

| Part | Lectures | Style | Estimated time | Slides |
|---|---|---|---|---|
| Part 1 · Foundations | Lectures 1–6 | White KAIST | About 12 min per lecture · 1 hr 15 min total | 79 slides |
| Part 2 · Deep Dive | Lectures 7–10 | White KAIST | About 21 min per lecture · 1 hr 25 min total | 91 slides |
| Total | Lectures 1–10 | White KAIST | 2 hr 40 min of audio | 170 slides |

- **Lecture 7** Customer Segments & JTBD — 23 slides · 21 min 42 sec
- **Lecture 8** Prompt & Context Engineering — 24 slides · 21 min 56 sec
- **Lecture 9** Multi-Agent Architecture Design — 22 slides · 20 min 57 sec
- **Lecture 10** No-Code & Low-Code Automation in Practice — 22 slides · 20 min 27 sec

## Features

| Feature | Description |
|---|---|
| Home · 10-lecture curriculum | Course introduction (**Prof. Myeongjae Choi, KAIST Startup Institute**), Part 1 (Lectures 1–6, Foundations) and Part 2 (Lectures 7–10, Deep Dive) cards, the 5 AI BM package deliverables + 4 Part 2 deliverables, learning progress (`localStorage`), and resume where you left off |
| Lecture viewer (Lectures 1–10) | White KAIST slide WebPs shown one at a time at 16:9. Slide chips `01`–`24/24`, previous/next (←/→ keys, buttons, touch swipe), the **All Slides** modal, and **Open PDF** / **Download PDF** in the lecture header |
| Keyword search jump | Search slide titles, key terms, and body text across all 170 slides, then jump straight to the matching lecture and slide with the match highlighted. Try `Break-even`, `JTBD`, `n8n`, `Hallucination`, `Overhead`, `Red team`, `Approval gate`, `30-day roadmap` |
| English audio narration (10 MP3s) | Narrated audio for every lecture, timed to the slides. Inline player under the slide viewer: play/pause, scrubber with slide ticks, elapsed/total time, speed selector (`0.9x`, `1x`, `1.25x`, `1.5x`, `2x`), slide sync toggle, and **MP3 ↓** download. Clicking any slide chip jumps the audio to that slide's start; while playing, the active slide follows the audio |
| Lecture summary | Lecture summary, three key takeaways, learning objectives, and keywords |
| Interactive worksheets (10) | Each lecture's workshop mission as an interactive form. Autosaves to `localStorage`, **Copy Worksheet** (clean plain text to the clipboard), **Reset**. Lecture 3 automatically calculates contribution margin and break-even from two price options, variable cost, and monthly fixed cost |
| Resource Library | English slide PDFs (open · download) and audio narration (inline player · listen in lecture · download MP3) for Lectures 1–10, grouped by Part 1 and Part 2 |
| Theme | **White KAIST (light mode, default)** / dark theme toggle in the top-right corner (stored under `ai-agent-bm-en.theme.v1`) |
| Text | Concise, direct summary and search text in English (fully translated from the lecture decks; 0 Korean characters anywhere in the portal UI) |

## Folder structure

```
projects/ai-agent-bm-en/
├── index.html              # Shell (sidebar · topbar · search · theme · footer)
├── assets/
│   ├── styles.css          # White KAIST (light default) / dark design system
│   ├── app.js              # Routing · viewer · audio player · search · worksheets
│   ├── audio/
│   │   └── AI_Agent_BM_LN_EN_Audio.mp3    # Lectures 1–10 narration MP3s (10 tracks)
│   ├── fonts/PretendardVariable.woff2
│   ├── docs/
│   │   └── AI_Agent_BM_LN_EN_Slides.pdf   # Lectures 1–10 slide PDFs (170 pages)
│   ├── slides/lectureN/sNN.webp           # 1440×810 WebP slides (170 images)
│   └── thumbs/lectureN/sNN.webp           # 480px thumbnails (170 images)
├── data/course.js          # Lecture metadata · slide titles/text · timing cues · worksheet definitions
├── vercel.json
└── README.md
```

## Deployment notes

- Static site (GitHub Pages / Vercel). Pushing to `main` deploys automatically.
- English audio narration (10 MP3s, ~110 MB) is included under `assets/audio/` and loaded with `?v=audio1`. Lecture videos (MP4) are not included.
- Large files are pushed in split commits of roughly 15–25 MB each (to avoid a single-push HTTP 413 error).
- Cache-busting query string: `?v=en2` for `data/course.js`, `assets/app.js`, `assets/styles.css`; slide and thumbnail images use `?v=en1`.

---

Prof. Myeongjae Choi, KAIST Startup Institute — *Building Business Models with AI Agents* · 10-Lecture Course Portal
