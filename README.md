# Phrase Coach

A hands-free spoken phrase trainer for the browser. It says an English phrase, you answer out loud in Japanese, and it checks you with speech recognition. If you miss, you get another try, then the first word said slowly, then the full answer to repeat. Spaced repetition (SM-2) decides when each phrase comes back.

## Run it

```bash
cd ~/coding-projects/phrase-coach && python3 -m http.server 8765
```

Then open http://localhost:8765 in **Chrome** and allow the microphone. Use earbuds with a mic for best results.

Progress is stored in the browser (localStorage). Use Settings → Export progress to back it up.

## Files

- `decks/ja.js`: the Japanese phrases, accepted alternatives, text normalization and voice commands
- `app.js`: speech loop, hint ladder, answer matching, spaced repetition, UI
- `index.html`, `styles.css`

## Adding a language

Copy `decks/ja.js` to e.g. `decks/zh.js`, set `code`, `name`, `speechLang` (`zh-CN`), the phrases, a `normalize` function and the commands, then load it in `index.html` and point `deck` in `app.js` at it. For Mandarin, speech recognition returns characters, so it checks that you said the right words but can't reliably grade tones.
