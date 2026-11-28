================================================================================
CORRECT RESPONSE SOUND (~3.0 SECONDS) - HOW TO USE & INTEGRATION GUIDE
================================================================================

This self-contained folder gives you everything needed to add the 3.0-second
celebratory "Correct Response" sound to ANY web app, trivia quiz, mobile app,
or game engine.

Sound Profile:
  * Duration : 3.00 seconds (clean fade-out to silence, zero clipping)
  * Character: Bright ascending Major-9th bell arpeggio + warm sustain shimmer
  * Formats  : High-fidelity 44.1 kHz stereo WAV file + zero-asset Web Audio synth

--------------------------------------------------------------------------------
1. FOLDER CONTENTS
--------------------------------------------------------------------------------

  HOW_TO_USE_README.txt     -> This plain-text integration guide.
  correct-response.wav      -> Ready-to-use 3.0s stereo 16-bit PCM WAV file.
  correct-response-sound.js -> Zero-dependency JS module (WAV + Web Audio synth).
  correct-response-sound.d.ts -> TypeScript type definitions.
  CorrectResponseSound.tsx  -> Drop-in React hook & component wrapper.
  example.html              -> Standalone runnable HTML test page.


--------------------------------------------------------------------------------
2. OPTION A: EASIEST ONE-LINER IN ANY HTML / JAVASCRIPT APP OR GAME
--------------------------------------------------------------------------------

Step 1: Copy the "correct-response" folder into your project.
Step 2: Import and call playCorrectResponseSound() when the user answers right:

  <script type="module">
    import { playCorrectResponseSound } from './correct-response/correct-response-sound.js';

    function onCorrectAnswer() {
      playCorrectResponseSound({ volume: 0.85 });
    }
  </script>

Note: In modern browsers, audio must be triggered from a user gesture (like a
click or tap on an answer button).


--------------------------------------------------------------------------------
3. OPTION B: FULL CONTROLLER (VOLUME, MUTE, STOP, PRELOAD)
--------------------------------------------------------------------------------

If your app or game has a settings volume slider, mute toggle, or rapid clicks:

  import { createCorrectResponseSound } from './correct-response/correct-response-sound.js';

  const correctSfx = createCorrectResponseSound({
    volume: 0.85,          // 0.0 to 1.0 (or use masterVolume: 0 to 100)
    mode: 'auto',          // 'auto' | 'wav' | 'synth'
    onPlay: () => console.log('Correct sound started'),
    onEnd: () => console.log('3.0s sound finished'),
  });

  // Trigger when player gets the right answer:
  correctSfx.play();

  // Optional controls:
  correctSfx.setMasterVolume(60); // 60% volume
  correctSfx.setMuted(true);      // Mute
  correctSfx.stop();              // Stop immediately (e.g. player skips to next question)
  correctSfx.destroy();           // Clean up AudioContext on unmount


--------------------------------------------------------------------------------
4. OPTION C: ADD TO A REACT / NEXT.JS / VITE APP
--------------------------------------------------------------------------------

Step 1: Copy the "correct-response" folder into your "src/" directory.
Step 2: Use the hook inside your quiz or game component:

  import { useCorrectResponseSound } from './correct-response/CorrectResponseSound';

  export function QuizQuestion({ question }) {
    const { play, stop } = useCorrectResponseSound({ volume: 0.85 });

    const handleSelect = (answer: string) => {
      if (answer === question.correctAnswer) {
        play();
      }
    };

    return (
      <button onClick={() => handleSelect(question.correctAnswer)}>
        Submit Answer
      </button>
    );
  }


--------------------------------------------------------------------------------
5. OPTION D: USE THE .WAV FILE DIRECTLY (PLAIN HTML, PHASER, UNITY, GODOT, ETC.)
--------------------------------------------------------------------------------

You can also use "correct-response.wav" directly without any JS module:

  * Plain HTML / JS:
      const audio = new Audio('./correct-response/correct-response.wav');
      audio.volume = 0.85;
      audio.play();

  * Phaser 3 (HTML5 Game):
      // In preload():
      this.load.audio('correct', 'assets/correct-response/correct-response.wav');
      // When answered correctly:
      this.sound.play('correct', { volume: 0.85 });

  * Unity / Godot / Unreal / React Native / Flutter:
      Import "correct-response.wav" directly into your project's Audio / Assets
      folder and trigger it with your engine's AudioSource / AudioStreamPlayer.


--------------------------------------------------------------------------------
6. HOW 'auto' vs 'synth' vs 'wav' MODES WORK
--------------------------------------------------------------------------------

  * mode: 'auto'  -> Plays "correct-response.wav" via Web Audio API for studio
                     fidelity (cached in memory after first load). If fetch is
                     unavailable (e.g. file:// offline mode), it automatically
                     uses the built-in 3.0s Web Audio synthesizer.
  * mode: 'synth' -> Zero external audio files required; synthesizes the 3.0s
                     chime directly in Web Audio API.
  * mode: 'wav'   -> Plays "correct-response.wav" strictly.


--------------------------------------------------------------------------------
7. TESTING LOCALLY
--------------------------------------------------------------------------------

Serve this folder with any static server:
  npx serve .
  (or: python3 -m http.server 8080)

Open http://localhost:8080/example.html and click "Play Correct Sound (3s)".
================================================================================
