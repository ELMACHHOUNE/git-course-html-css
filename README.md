# GitLearn — Interactive Git E‑Learning (Client‑Side)

A modern, fully client‑side e‑learning site to practice Git commands. No backend; all progress is stored in your browser via `localStorage`.

## Pages

- `index.html`: Hero with a terminal animation and quick CTAs.
- `course.html`: Interactive practice terminal for core Git commands; tracks lesson completion.
- `quiz.html`: Multiple‑choice quiz; saves your score history.
- `progress.html`: Dashboard showing lessons completed and quiz history, with a reset.

## How to run

Open `index.html` directly in your browser.

On Windows PowerShell:

```powershell
# Optional: open in default browser
start ./index.html
```

## Data & Storage

- Content lives in `src/data.js` and is attached to `window` as `window.lessons`, `window.quiz`, and `window.STORAGE_KEY`.
- Progress is saved under the `localStorage` key `gitLearn`.
- To reset, use the "Reset All" button in `progress.html`.

## Notes

- Everything works offline. If you clear site data or use a different browser/profile, progress resets.
- For extension ideas: add more lessons, command variations, theme toggle, and badges.
