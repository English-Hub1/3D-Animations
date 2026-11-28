# Trivia Response Sounds (Correct & Wrong · 3.0s Each)

Self-contained folder containing two distinct ~3.0-second trivia response sounds — **Correct Response** and **Wrong Response** — along with ready-to-use `.wav` files, zero-dependency JavaScript/Web Audio modules, TypeScript declarations, React hooks, and standalone `HOW_TO_USE_README.txt` guides inside each subfolder.

## Folder Layout

- `correct-response/` — Completely self-contained folder for the **Correct Response** sound (`HOW_TO_USE_README.txt`, `correct-response.wav`, `correct-response-sound.js`, `correct-response-sound.d.ts`, `CorrectResponseSound.tsx`, `example.html`).
- `wrong-response/` — Completely self-contained folder for the **Wrong Response** sound (`HOW_TO_USE_README.txt`, `wrong-response.wav`, `wrong-response-sound.js`, `wrong-response-sound.d.ts`, `WrongResponseSound.tsx`, `example.html`).
- `trivia-response-sounds.js` / `.d.ts` — Unified controller combining both sounds (`playCorrect()`, `playWrong()`, `playForAnswer(isCorrect)`).
- `TriviaResponseSounds.tsx` — React hook (`useTriviaResponseSounds`) and component (`<TriviaResponseSounds />`).
- `HOW_TO_USE_README.txt` — Master plain-text integration guide.

## Quick Start

```js
import { createTriviaResponseSounds } from './trivia-response-sounds/trivia-response-sounds.js';

const sounds = createTriviaResponseSounds({ masterVolume: 85 });

// Inside your trivia answer handler:
sounds.playForAnswer(pickedAnswer === question.correctAnswer);
```
