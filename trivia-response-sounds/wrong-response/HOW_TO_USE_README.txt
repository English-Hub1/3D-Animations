================================================================================
WRONG RESPONSE SOUND (~3.0 SECONDS) - HOW TO USE & INTEGRATION GUIDE
================================================================================

This self-contained folder gives you everything needed to add the 3.0-second
"Wrong Response" sound to ANY web app, trivia quiz, mobile app, or game engine.

Sound Profile:
  * Duration : 3.00 seconds (smooth fade-out to silence, zero clipping)
  * Character: Warm descending game-show brass-synth motif with expressive tail
  * Formats  : High-fidelity 44.1 kHz stereo WAV file + zero-asset Web Audio synth

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt     -> This plain-text integration guide.
  wrong-response.wav        -> Ready-to-use 3.0s stereo 16-bit PCM WAV file.
  wrong-response-sound.js   -> Zero-dependency JS module (WAV + Web Audio synth).
  wrong-response-sound.d.ts -> TypeScript type definitions.
  WrongResponseSound.tsx    -> Drop-in React hook & component wrapper.
  example.html              -> Standalone runnable HTML test page.


--------------------------------------------------------------------------------
2. OPTION A: EASIEST ONE-LINER IN ANY HTML / JAVASCRIPT APP OR GAME
--------------------------------------------------------------------------------

Step 1: Copy the "wrong-response" folder into your project.
Step 2: Import and call playWrongResponseSound() when the user answers wrong:

  <script type="module">
    import { playWrongResponseSound } from './wrong-response/wrong-response-sound.js';

    function onWrongAnswer() {
      playWrongResponseSound({ volume: 0.85 });
    }
  </script>

Note: In modern browsers, audio must be triggered from a user gesture (like a
click or tap on an answer button).


--------------------------------------------------------------------------------
3. OPTION B: FULL CONTROLLER (VOLUME, MUTE, STOP, PRELOAD)
--------------------------------------------------------------------------------

If your app or game has a settings volume slider, mute toggle, or rapid clicks:

  import { createWrongResponseSound } from './wrong-response/wrong-response-sound.js';

  const wrongSfx = createWrongResponseSound({
    volume: 0.85,          // 0.0 to 1.0 (or use masterVolume: 0 to 100)
    mode: 'auto',          // 'auto' | 'wav' | 'synth'
    onPlay: () => console.log('Wrong sound started'),
    onEnd: () => console.log('3.0s sound finished'),
  });

  // Trigger when player picks an incorrect answer:
  wrongSfx.play();

  // Optional controls:
  wrongSfx.setMasterVolume(60); // 60% volume
  wrongSfx.setMuted(true);      // Mute
  wrongSfx.stop();              // Stop immediately (e.g. player skips to next question)
  wrongSfx.destroy();           // Clean up AudioContext on unmount


--------------------------------------------------------------------------------
4. OPTION C: ADD TO A REACT / NEXT.JS / VITE APP
--------------------------------------------------------------------------------

Step 1: Copy the "wrong-response" folder into your "src/" directory.
Step 2: Use the hook inside your quiz or game component:

  import { useWrongResponseSound } from './wrong-response/WrongResponseSound';

  export function QuizQuestion({ question }) {
    const { play, stop } = useWrongResponseSound({ volume: 0.85 });

    const handleSelect = (answer: string) => {
      if (answer !== question.correctAnswer) {
        play();
      }
    };

    return (
      <button onClick={() => handleSelect('Wrong Option')}>
        Submit Answer
      </button>
    );
  }


--------------------------------------------------------------------------------
5. OPTION D: USE THE .WAV FILE DIRECTLY (PLAIN HTML, PHASER, UNITY, GODOT, ETC.)
--------------------------------------------------------------------------------

You can also use "wrong-response.wav" directly without any JS module:

  * Plain HTML / JS:
      const audio = new Audio('./wrong-response/wrong-response.wav');
      audio.volume = 0.85;
      audio.play();

  * Phaser 3 (HTML5 Game):
      // In preload():
      this.load.audio('wrong', 'assets/wrong-response/wrong-response.wav');
      // When answered incorrectly:
      this.sound.play('wrong', { volume: 0.85 });

  * Unity / Godot / Unreal / React Native / Flutter:
      Import "wrong-response.wav" directly into your project's Audio / Assets
      folder and trigger it with your engine's AudioSource / AudioStreamPlayer.


--------------------------------------------------------------------------------
6. HOW 'auto' vs 'synth' vs 'wav' MODES WORK
--------------------------------------------------------------------------------

  * mode: 'auto'  -> Plays "wrong-response.wav" via Web Audio API for studio
                     fidelity (cached in memory after first load). If fetch is
                     unavailable (e.g. file:// offline mode), it automatically
                     uses the built-in 3.0s Web Audio synthesizer.
  * mode: 'synth' -> Zero external audio files required; synthesizes the 3.0s
                     descending tone directly in Web Audio API.
  * mode: 'wav'   -> Plays "wrong-response.wav" strictly.


--------------------------------------------------------------------------------
7. TESTING LOCALLY
--------------------------------------------------------------------------------

Serve this folder with any static server:
  npx serve .
  (or: python3 -m http.server 8080)

Open http://localhost:8080/example.html and click "Play Wrong Sound (3s)".
================================================================================
