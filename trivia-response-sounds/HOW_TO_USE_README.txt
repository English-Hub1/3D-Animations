================================================================================
TRIVIA RESPONSE SOUNDS (CORRECT & WRONG · ~3.0 SECONDS EACH) - HOW TO USE GUIDE
================================================================================

This folder contains TWO complete, studio-crafted ~3.0-second trivia response
sounds inside the same "trivia-response-sounds" package:

  1. correct-response/ -> Bright, celebratory 3.0s victory bell & shimmer chime
  2. wrong-response/   -> Warm, unmistakable 3.0s descending game-show tone

Each sound has its OWN self-contained subfolder with its .wav audio file, all
JavaScript/TypeScript/React code it works with, an example.html demo, and its
own HOW_TO_USE_README.txt so you can either:
  * Use BOTH sounds together via trivia-response-sounds.js, OR
  * Copy JUST ONE sound's subfolder (correct-response/ or wrong-response/) into
    any app or game!

--------------------------------------------------------------------------------
1. FOLDER STRUCTURE
--------------------------------------------------------------------------------

  trivia-response-sounds/
    HOW_TO_USE_README.txt             -> This master guide
    README.md                         -> Markdown quick reference
    trivia-response-sounds.js         -> Unified controller for both sounds
    trivia-response-sounds.d.ts       -> TypeScript declarations
    TriviaResponseSounds.tsx          -> Drop-in React hook & component
    example.html                      -> Interactive 4-option trivia sound demo

    correct-response/                 -> Self-contained Correct sound folder
      HOW_TO_USE_README.txt           -> Dedicated guide for Correct sound
      correct-response.wav            -> 3.0s 44.1kHz stereo WAV file
      correct-response-sound.js       -> Zero-dependency player + synth
      correct-response-sound.d.ts     -> TypeScript declarations
      CorrectResponseSound.tsx        -> React hook & component
      example.html                    -> Standalone Correct sound demo

    wrong-response/                   -> Self-contained Wrong sound folder
      HOW_TO_USE_README.txt           -> Dedicated guide for Wrong sound
      wrong-response.wav              -> 3.0s 44.1kHz stereo WAV file
      wrong-response-sound.js         -> Zero-dependency player + synth
      wrong-response-sound.d.ts       -> TypeScript declarations
      WrongResponseSound.tsx          -> React hook & component
      example.html                    -> Standalone Wrong sound demo


--------------------------------------------------------------------------------
2. OPTION A: USE BOTH SOUNDS IN ANY JAVASCRIPT / HTML5 APP OR GAME
--------------------------------------------------------------------------------

Step 1: Copy the "trivia-response-sounds" folder into your project.
Step 2: Import createTriviaResponseSounds and call playForAnswer(isCorrect):

  <script type="module">
    import { createTriviaResponseSounds } from './trivia-response-sounds/trivia-response-sounds.js';

    const sounds = createTriviaResponseSounds({
      masterVolume: 85,          // 0 to 100
      stopPreviousOnPlay: true,  // Prevents overlap on rapid clicks
    });

    function onUserAnswered(selectedOption, correctOption) {
      const isCorrect = selectedOption === correctOption;
      sounds.playForAnswer(isCorrect);
    }
  </script>

Or use the one-liner helper anywhere:

  import { playTriviaResponseSound } from './trivia-response-sounds/trivia-response-sounds.js';
  playTriviaResponseSound(true);  // Plays 3.0s Correct Response sound
  playTriviaResponseSound(false); // Plays 3.0s Wrong Response sound


--------------------------------------------------------------------------------
3. OPTION B: USE BOTH SOUNDS IN REACT / NEXT.JS / VITE
--------------------------------------------------------------------------------

  import { useTriviaResponseSounds } from './trivia-response-sounds/TriviaResponseSounds';

  export function TriviaGame() {
    const { playCorrect, playWrong, playForAnswer, stopAll } =
      useTriviaResponseSounds({ masterVolume: 85 });

    const handlePick = (option: string, correctAnswer: string) => {
      playForAnswer(option === correctAnswer);
    };

    return (
      <div>
        <button onClick={() => playCorrect()}>Test Correct</button>
        <button onClick={() => playWrong()}>Test Wrong</button>
        <button onClick={() => stopAll()}>Stop</button>
      </div>
    );
  }


--------------------------------------------------------------------------------
4. OPTION C: ADD ONLY ONE SOUND TO AN APP OR GAME
--------------------------------------------------------------------------------

Want only the Correct sound or only the Wrong sound?
Just copy either subfolder on its own:
  * Copy "correct-response/" -> See correct-response/HOW_TO_USE_README.txt
  * Copy "wrong-response/"   -> See wrong-response/HOW_TO_USE_README.txt

Each subfolder is 100% standalone with no external dependencies.


--------------------------------------------------------------------------------
5. OPTION D: GAME ENGINES & NATIVE APPS (PHASER, UNITY, GODOT, FLUTTER, ETC.)
--------------------------------------------------------------------------------

Use the two 44.1 kHz stereo PCM WAV files directly:
  * trivia-response-sounds/correct-response/correct-response.wav
  * trivia-response-sounds/wrong-response/wrong-response.wav

  - Phaser 3:
      this.load.audio('sfx-correct', 'assets/correct-response.wav');
      this.load.audio('sfx-wrong', 'assets/wrong-response.wav');
      this.sound.play(isCorrect ? 'sfx-correct' : 'sfx-wrong');

  - Unity / Godot / Unreal / React Native / Swift / Kotlin:
      Drag both .wav files into your project's Audio folder and trigger them
      from your answer evaluation handler.


--------------------------------------------------------------------------------
6. CONTROLLER API REFERENCE
--------------------------------------------------------------------------------

  sounds.playCorrect(opts?)            -> Plays 3.0s Correct Response sound
  sounds.playWrong(opts?)              -> Plays 3.0s Wrong Response sound
  sounds.playForAnswer(isCorrect)      -> Plays Correct (true) or Wrong (false)
  sounds.stopAll()                     -> Stops any currently playing response sound
  sounds.preloadAll()                  -> Pre-decodes both .wav files into memory
  sounds.setVolume(0.0 - 1.0)          -> Sets gain volume (0.0 to 1.0)
  sounds.setMasterVolume(0 - 100)      -> Sets gain volume (0% to 100%)
  sounds.setMuted(boolean)             -> Mute or unmute both sounds
  sounds.setMode('auto'|'synth'|'wav') -> Choose WAV+fallback, pure synth, or WAV
  sounds.destroy()                     -> Closes AudioContext and cleans up memory
================================================================================
