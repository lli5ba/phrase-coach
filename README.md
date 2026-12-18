# Phrase Coach

A hands-free spoken phrase trainer for the browser. It says an English phrase, you answer out loud in the language you're learning (Japanese or Mandarin travel phrases, or advanced Spanish), and it checks you with speech recognition. If you miss, you get another try, then the first word said slowly, then the full answer to repeat. Spaced repetition (SM-2) decides when each phrase comes back.

## Run it

```bash
cd ~/coding-projects/phrase-coach && python3 -m http.server 8765
```

Then open http://localhost:8765 in **Chrome** and allow the microphone. Use earbuds with a mic for best results.

Progress is stored in the browser (localStorage). Use Settings → Export progress to back it up.

## Files

- `decks/ja.js`: the Japanese phrases, accepted alternatives, text normalization and voice commands
- `decks/zh.js`: Mandarin travel and conversation phrases with pinyin; a missing or extra 不/没 always counts as wrong (tones can't be graded)
- `decks/es.js`: advanced Spanish (subjunctive, hypotheticals, idioms, false friends), graded word by word so a wrong verb ending counts as wrong
- `app.js`: speech loop, hint ladder, answer matching, spaced repetition, UI
- `index.html`, `styles.css`

## Adding a language

Copy `decks/ja.js` to e.g. `decks/ko.js`, set `code`, `name`, `speechLang` (`zh-CN`), the phrases, a `normalize` function and the commands, then load it in `index.html`. It appears in the language menu. A deck can supply its own `match(heard, target)` to grade differently. For Mandarin, speech recognition returns characters, so it checks that you said the right words but can't reliably grade tones.
