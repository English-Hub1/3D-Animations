import JSZip from 'jszip';

import volHowToUseTxtRaw from '../../volume-3d-widget/HOW_TO_USE_README.txt?raw';
import volReadmeRaw from '../../volume-3d-widget/README.md?raw';
import volControlJsRaw from '../../volume-3d-widget/volume-3d-control.js?raw';
import volControlDtsRaw from '../../volume-3d-widget/volume-3d-control.d.ts?raw';
import volReactWrapperRaw from '../../volume-3d-widget/Volume3DWidget.tsx?raw';
import volImageWidgetRaw from '../../volume-3d-widget/image-volume-widget.js?raw';
import volImageWidgetDtsRaw from '../../volume-3d-widget/image-volume-widget.d.ts?raw';
import volSizingJsRaw from '../../volume-3d-widget/volume-3d-sizing.js?raw';
import volSizingDtsRaw from '../../volume-3d-widget/volume-3d-sizing.d.ts?raw';
import volExampleHtmlRaw from '../../volume-3d-widget/example.html?raw';

import sgssHowToUseTxtRaw from '../../sgss-songs-3d-widget/HOW_TO_USE_README.txt?raw';
import sgssReadmeRaw from '../../sgss-songs-3d-widget/README.md?raw';
import sgss3dJsRaw from '../../sgss-songs-3d-widget/sgss-songs-3d.js?raw';
import sgss3dDtsRaw from '../../sgss-songs-3d-widget/sgss-songs-3d.d.ts?raw';
import sgssReactWrapperRaw from '../../sgss-songs-3d-widget/SgssSongs3DWidget.tsx?raw';
import sgssImageWidgetRaw from '../../sgss-songs-3d-widget/sgss-songs-image-widget.js?raw';
import sgssImageWidgetDtsRaw from '../../sgss-songs-3d-widget/sgss-songs-image-widget.d.ts?raw';
import sgssSizingJsRaw from '../../sgss-songs-3d-widget/sgss-songs-sizing.js?raw';
import sgssSizingDtsRaw from '../../sgss-songs-3d-widget/sgss-songs-sizing.d.ts?raw';
import sgssExampleHtmlRaw from '../../sgss-songs-3d-widget/example.html?raw';

import supHowToUseTxtRaw from '../../support-developer-3d-widget/HOW_TO_USE_README.txt?raw';
import supReadmeRaw from '../../support-developer-3d-widget/README.md?raw';
import sup3dJsRaw from '../../support-developer-3d-widget/support-developer-3d.js?raw';
import sup3dDtsRaw from '../../support-developer-3d-widget/support-developer-3d.d.ts?raw';
import supReactWrapperRaw from '../../support-developer-3d-widget/SupportDeveloper3DWidget.tsx?raw';
import supImageWidgetRaw from '../../support-developer-3d-widget/support-developer-image-widget.js?raw';
import supImageWidgetDtsRaw from '../../support-developer-3d-widget/support-developer-image-widget.d.ts?raw';
import supSizingJsRaw from '../../support-developer-3d-widget/support-developer-sizing.js?raw';
import supSizingDtsRaw from '../../support-developer-3d-widget/support-developer-sizing.d.ts?raw';
import supExampleHtmlRaw from '../../support-developer-3d-widget/example.html?raw';

import musHowToUseTxtRaw from '../../music-pulse-3d-widget/HOW_TO_USE_README.txt?raw';
import musReadmeRaw from '../../music-pulse-3d-widget/README.md?raw';
import mus3dJsRaw from '../../music-pulse-3d-widget/music-pulse-3d.js?raw';
import mus3dDtsRaw from '../../music-pulse-3d-widget/music-pulse-3d.d.ts?raw';
import musReactWrapperRaw from '../../music-pulse-3d-widget/MusicPulse3DWidget.tsx?raw';
import musImageWidgetRaw from '../../music-pulse-3d-widget/music-pulse-image-widget.js?raw';
import musImageWidgetDtsRaw from '../../music-pulse-3d-widget/music-pulse-image-widget.d.ts?raw';
import musSizingJsRaw from '../../music-pulse-3d-widget/music-pulse-sizing.js?raw';
import musSizingDtsRaw from '../../music-pulse-3d-widget/music-pulse-sizing.d.ts?raw';
import musExampleHtmlRaw from '../../music-pulse-3d-widget/example.html?raw';

import triHowToUseTxtRaw from '../../trivia-result-3d-widget/HOW_TO_USE_README.txt?raw';
import triReadmeRaw from '../../trivia-result-3d-widget/README.md?raw';
import tri3dJsRaw from '../../trivia-result-3d-widget/trivia-result-3d.js?raw';
import tri3dDtsRaw from '../../trivia-result-3d-widget/trivia-result-3d.d.ts?raw';
import triReactWrapperRaw from '../../trivia-result-3d-widget/TriviaResult3DWidget.tsx?raw';
import triImageWidgetRaw from '../../trivia-result-3d-widget/trivia-result-image-widget.js?raw';
import triImageWidgetDtsRaw from '../../trivia-result-3d-widget/trivia-result-image-widget.d.ts?raw';
import triSizingJsRaw from '../../trivia-result-3d-widget/trivia-result-sizing.js?raw';
import triSizingDtsRaw from '../../trivia-result-3d-widget/trivia-result-sizing.d.ts?raw';
import triExampleHtmlRaw from '../../trivia-result-3d-widget/example.html?raw';

import tcHowToUseTxtRaw from '../../trivia-challenge-3d-widget/HOW_TO_USE_README.txt?raw';
import tcReadmeRaw from '../../trivia-challenge-3d-widget/README.md?raw';
import tc3dJsRaw from '../../trivia-challenge-3d-widget/trivia-challenge-3d.js?raw';
import tc3dDtsRaw from '../../trivia-challenge-3d-widget/trivia-challenge-3d.d.ts?raw';
import tcReactWrapperRaw from '../../trivia-challenge-3d-widget/TriviaChallenge3DWidget.tsx?raw';
import tcImageWidgetRaw from '../../trivia-challenge-3d-widget/trivia-challenge-image-widget.js?raw';
import tcImageWidgetDtsRaw from '../../trivia-challenge-3d-widget/trivia-challenge-image-widget.d.ts?raw';
import tcSizingJsRaw from '../../trivia-challenge-3d-widget/trivia-challenge-sizing.js?raw';
import tcSizingDtsRaw from '../../trivia-challenge-3d-widget/trivia-challenge-sizing.d.ts?raw';
import tcExampleHtmlRaw from '../../trivia-challenge-3d-widget/example.html?raw';

import treHowToUseTxtRaw from '../../trivia-rumble-elite-3d-widget/HOW_TO_USE_README.txt?raw';
import treReadmeRaw from '../../trivia-rumble-elite-3d-widget/README.md?raw';
import tre3dJsRaw from '../../trivia-rumble-elite-3d-widget/trivia-rumble-elite-3d.js?raw';
import tre3dDtsRaw from '../../trivia-rumble-elite-3d-widget/trivia-rumble-elite-3d.d.ts?raw';
import treReactWrapperRaw from '../../trivia-rumble-elite-3d-widget/TriviaRumbleElite3DWidget.tsx?raw';
import treImageWidgetRaw from '../../trivia-rumble-elite-3d-widget/trivia-rumble-elite-image-widget.js?raw';
import treImageWidgetDtsRaw from '../../trivia-rumble-elite-3d-widget/trivia-rumble-elite-image-widget.d.ts?raw';
import treSizingJsRaw from '../../trivia-rumble-elite-3d-widget/trivia-rumble-elite-sizing.js?raw';
import treSizingDtsRaw from '../../trivia-rumble-elite-3d-widget/trivia-rumble-elite-sizing.d.ts?raw';
import treExampleHtmlRaw from '../../trivia-rumble-elite-3d-widget/example.html?raw';

import zcHowToUseTxtRaw from '../../zoom-controls-3d-widget/HOW_TO_USE_README.txt?raw';
import zcReadmeRaw from '../../zoom-controls-3d-widget/README.md?raw';
import zc3dJsRaw from '../../zoom-controls-3d-widget/zoom-controls-3d.js?raw';
import zc3dDtsRaw from '../../zoom-controls-3d-widget/zoom-controls-3d.d.ts?raw';
import zcReactWrapperRaw from '../../zoom-controls-3d-widget/ZoomControls3DWidget.tsx?raw';
import zcImageWidgetRaw from '../../zoom-controls-3d-widget/zoom-controls-image-widget.js?raw';
import zcImageWidgetDtsRaw from '../../zoom-controls-3d-widget/zoom-controls-image-widget.d.ts?raw';
import zcSizingJsRaw from '../../zoom-controls-3d-widget/zoom-controls-sizing.js?raw';
import zcSizingDtsRaw from '../../zoom-controls-3d-widget/zoom-controls-sizing.d.ts?raw';
import zcExampleHtmlRaw from '../../zoom-controls-3d-widget/example.html?raw';

export type WidgetPackageId =
  | 'zoomControls'
  | 'triviaRumble'
  | 'triviaChallenge'
  | 'trivia'
  | 'music'
  | 'support'
  | 'sgss'
  | 'volume';

export interface WidgetPackageFile {
  path: string;
  name: string;
  language: string;
  description: string;
  content?: string;
  assetUrl?: string;
}

export interface WidgetPackageBundle {
  id: WidgetPackageId;
  folderName: string;
  title: string;
  zipFilename: string;
  files: WidgetPackageFile[];
}

export const VOLUME_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_d323qud323qud323_f7b7cf43.jfif';

export const SGSS_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_3aah7f3aah7f3aah_e54e4ab7.jfif';

export const SUPPORT_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_ex09hfex09hfex09_9c53ad5e.jfif';

export const MUSIC_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_dt8jq3dt8jq3dt8j_0e4e3ff9.jfif';

export const TRIVIA_CHALLENGE_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_44u30p44u30p44u3_dcbafe17.jfif';

export const TRIVIA_RUMBLE_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_i7hte6i7hte6i7ht_2c1e32d3.jfif';

export const ZOOM_CONTROLS_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_k41di1k41di1k41d_e5a66603.jfif';

export const ZOOM_CONTROLS_PACKAGE: WidgetPackageBundle = {
  id: 'zoomControls',
  folderName: 'zoom-controls-3d-widget',
  title: 'Zoom Controls 3D Buttons',
  zipFilename: 'zoom-controls-3d-widget.zip',
  files: [
    {
      path: 'zoom-controls-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: zcHowToUseTxtRaw,
    },
    {
      path: 'zoom-controls-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the clickable 3D Zoom buttons.',
      content: zcReadmeRaw,
    },
    {
      path: 'zoom-controls-3d-widget/zoom-controls-3d.js',
      name: 'zoom-controls-3d.js',
      language: 'javascript',
      description:
        'Living Three.js clickable (i+ Zoom In & (i- Zoom Out magnifying glasses with brushed metal & glass.',
      content: zc3dJsRaw,
    },
    {
      path: 'zoom-controls-3d-widget/zoom-controls-3d.d.ts',
      name: 'zoom-controls-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createZoomControls3DWidget.',
      content: zc3dDtsRaw,
    },
    {
      path: 'zoom-controls-3d-widget/ZoomControls3DWidget.tsx',
      name: 'ZoomControls3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting motionMode, step, and zoom callbacks.',
      content: zcReactWrapperRaw,
    },
    {
      path: 'zoom-controls-3d-widget/zoom-controls-image-widget.js',
      name: 'zoom-controls-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated image widget with clickable (i+ and (i- hit zones.',
      content: zcImageWidgetRaw,
    },
    {
      path: 'zoom-controls-3d-widget/zoom-controls-image-widget.d.ts',
      name: 'zoom-controls-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createZoomControlsImageWidget.',
      content: zcImageWidgetDtsRaw,
    },
    {
      path: 'zoom-controls-3d-widget/zoom-controls-sizing.js',
      name: 'zoom-controls-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: zcSizingJsRaw,
    },
    {
      path: 'zoom-controls-3d-widget/zoom-controls-sizing.d.ts',
      name: 'zoom-controls-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for zoom-controls-sizing.js.',
      content: zcSizingDtsRaw,
    },
    {
      path: 'zoom-controls-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with clickable (i+ / (i- and sizing buttons.',
      content: zcExampleHtmlRaw,
    },
    {
      path: 'zoom-controls-3d-widget/assets/zoom-controls-badge.jfif',
      name: 'assets/zoom-controls-badge.jfif',
      language: 'image',
      description: 'Original 3D Zoom In (i+ & Zoom Out (i- image asset.',
      assetUrl: ZOOM_CONTROLS_BADGE_IMAGE_URL,
    },
  ],
};

export const TRIVIA_RUMBLE_PACKAGE: WidgetPackageBundle = {
  id: 'triviaRumble',
  folderName: 'trivia-rumble-elite-3d-widget',
  title: 'TRIVIA RUMBLE ELITE 3D Emblem',
  zipFilename: 'trivia-rumble-elite-3d-widget.zip',
  files: [
    {
      path: 'trivia-rumble-elite-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: treHowToUseTxtRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for TRIVIA RUMBLE ELITE 3D.',
      content: treReadmeRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/trivia-rumble-elite-3d.js',
      name: 'trivia-rumble-elite-3d.js',
      language: 'javascript',
      description:
        'Living Three.js 3D title with forged gold letters, blue-violet flame shaders & embers.',
      content: tre3dJsRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/trivia-rumble-elite-3d.d.ts',
      name: 'trivia-rumble-elite-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createTriviaRumbleElite3DWidget.',
      content: tre3dDtsRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/TriviaRumbleElite3DWidget.tsx',
      name: 'TriviaRumbleElite3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React component wrapper with motion, speed & intensity props.',
      content: treReactWrapperRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/trivia-rumble-elite-image-widget.js',
      name: 'trivia-rumble-elite-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated image widget with live embers using trivia-rumble-elite-badge.jfif.',
      content: treImageWidgetRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/trivia-rumble-elite-image-widget.d.ts',
      name: 'trivia-rumble-elite-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createTriviaRumbleEliteImageWidget.',
      content: treImageWidgetDtsRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/trivia-rumble-elite-sizing.js',
      name: 'trivia-rumble-elite-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: treSizingJsRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/trivia-rumble-elite-sizing.d.ts',
      name: 'trivia-rumble-elite-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for trivia-rumble-elite-sizing.js.',
      content: treSizingDtsRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion presets & sizing buttons.',
      content: treExampleHtmlRaw,
    },
    {
      path: 'trivia-rumble-elite-3d-widget/assets/trivia-rumble-elite-badge.jfif',
      name: 'assets/trivia-rumble-elite-badge.jfif',
      language: 'image',
      description: 'Original 3D TRIVIA RUMBLE ELITE image asset.',
      assetUrl: TRIVIA_RUMBLE_BADGE_IMAGE_URL,
    },
  ],
};

export const TRIVIA_CHALLENGE_PACKAGE: WidgetPackageBundle = {
  id: 'triviaChallenge',
  folderName: 'trivia-challenge-3d-widget',
  title: 'SGSS Trivia Challenge 3D Monitor',
  zipFilename: 'trivia-challenge-3d-widget.zip',
  files: [
    {
      path: 'trivia-challenge-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for apps, quizzes, and games.',
      content: tcHowToUseTxtRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the 3D Trivia Monitor.',
      content: tcReadmeRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/trivia-challenge-3d.js',
      name: 'trivia-challenge-3d.js',
      language: 'javascript',
      description: 'Living Three.js 3D monitor with SGSS crest, clickable A/B/C/D options & timer.',
      content: tc3dJsRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/trivia-challenge-3d.d.ts',
      name: 'trivia-challenge-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createTriviaChallenge3DWidget.',
      content: tc3dDtsRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/TriviaChallenge3DWidget.tsx',
      name: 'TriviaChallenge3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting question, options, motionMode, and callbacks.',
      content: tcReactWrapperRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/trivia-challenge-image-widget.js',
      name: 'trivia-challenge-image-widget.js',
      language: 'javascript',
      description: 'Zero-dependency 2.5D animated image widget using trivia-challenge-badge.jfif.',
      content: tcImageWidgetRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/trivia-challenge-image-widget.d.ts',
      name: 'trivia-challenge-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createTriviaChallengeImageWidget.',
      content: tcImageWidgetDtsRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/trivia-challenge-sizing.js',
      name: 'trivia-challenge-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing helper for presets and resizing smaller or bigger.',
      content: tcSizingJsRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/trivia-challenge-sizing.d.ts',
      name: 'trivia-challenge-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for trivia-challenge-sizing.js.',
      content: tcSizingDtsRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion modes and sizing buttons.',
      content: tcExampleHtmlRaw,
    },
    {
      path: 'trivia-challenge-3d-widget/assets/trivia-challenge-badge.jfif',
      name: 'assets/trivia-challenge-badge.jfif',
      language: 'image',
      description: 'Original 3D rendered SGSS Trivia Challenge monitor image asset.',
      assetUrl: TRIVIA_CHALLENGE_BADGE_IMAGE_URL,
    },
  ],
};

export const TRIVIA_PACKAGE: WidgetPackageBundle = {
  id: 'trivia',
  folderName: 'trivia-result-3d-widget',
  title: 'Trivia Result 3D Plaque',
  zipFilename: 'trivia-result-3d-widget.zip',
  files: [
    {
      path: 'trivia-result-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text guide for integrating Correct/Incorrect 3D results in trivia apps.',
      content: triHowToUseTxtRaw,
    },
    {
      path: 'trivia-result-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for trivia & quiz apps.',
      content: triReadmeRaw,
    },
    {
      path: 'trivia-result-3d-widget/trivia-result-3d.js',
      name: 'trivia-result-3d.js',
      language: 'javascript',
      description: 'Living Three.js 3D result plaque with pop-out/zoom-out motion and dynamic text.',
      content: tri3dJsRaw,
    },
    {
      path: 'trivia-result-3d-widget/trivia-result-3d.d.ts',
      name: 'trivia-result-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createTriviaResult3DWidget.',
      content: tri3dDtsRaw,
    },
    {
      path: 'trivia-result-3d-widget/TriviaResult3DWidget.tsx',
      name: 'TriviaResult3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting isCorrect, points, and correctAnswer props.',
      content: triReactWrapperRaw,
    },
    {
      path: 'trivia-result-3d-widget/trivia-result-image-widget.js',
      name: 'trivia-result-image-widget.js',
      language: 'javascript',
      description: 'Zero-dependency 2.5D animated trivia result card (no Three.js required).',
      content: triImageWidgetRaw,
    },
    {
      path: 'trivia-result-3d-widget/trivia-result-image-widget.d.ts',
      name: 'trivia-result-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createTriviaResultImageWidget.',
      content: triImageWidgetDtsRaw,
    },
    {
      path: 'trivia-result-3d-widget/trivia-result-sizing.js',
      name: 'trivia-result-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing helper for card/button presets and resizing smaller or bigger.',
      content: triSizingJsRaw,
    },
    {
      path: 'trivia-result-3d-widget/trivia-result-sizing.d.ts',
      name: 'trivia-result-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for trivia-result-sizing.js.',
      content: triSizingDtsRaw,
    },
    {
      path: 'trivia-result-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Working 4-option trivia demo showing Correct/Incorrect 3D pop-outs.',
      content: triExampleHtmlRaw,
    },
  ],
};

export const MUSIC_PACKAGE: WidgetPackageBundle = {
  id: 'music',
  folderName: 'music-pulse-3d-widget',
  title: 'Music Pulse 3D Visualizer',
  zipFilename: 'music-pulse-3d-widget.zip',
  files: [
    {
      path: 'music-pulse-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text guide for connecting songs, loudness speed scaling, and games.',
      content: musHowToUseTxtRaw,
    },
    {
      path: 'music-pulse-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for songs apps.',
      content: musReadmeRaw,
    },
    {
      path: 'music-pulse-3d-widget/music-pulse-3d.js',
      name: 'music-pulse-3d.js',
      language: 'javascript',
      description: 'Audio-reactive Three.js glass tile with loudness-driven motion speed.',
      content: mus3dJsRaw,
    },
    {
      path: 'music-pulse-3d-widget/music-pulse-3d.d.ts',
      name: 'music-pulse-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createMusicPulse3DWidget.',
      content: mus3dDtsRaw,
    },
    {
      path: 'music-pulse-3d-widget/MusicPulse3DWidget.tsx',
      name: 'MusicPulse3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting audioElement or manualLoudness.',
      content: musReactWrapperRaw,
    },
    {
      path: 'music-pulse-3d-widget/music-pulse-image-widget.js',
      name: 'music-pulse-image-widget.js',
      language: 'javascript',
      description: 'Zero-dependency 2.5D loudness-reactive image widget using music-pulse-badge.jfif.',
      content: musImageWidgetRaw,
    },
    {
      path: 'music-pulse-3d-widget/music-pulse-image-widget.d.ts',
      name: 'music-pulse-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createMusicPulseImageWidget.',
      content: musImageWidgetDtsRaw,
    },
    {
      path: 'music-pulse-3d-widget/music-pulse-sizing.js',
      name: 'music-pulse-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing helper for mini player buttons, cards, and resizing.',
      content: musSizingJsRaw,
    },
    {
      path: 'music-pulse-3d-widget/music-pulse-sizing.d.ts',
      name: 'music-pulse-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for music-pulse-sizing.js.',
      content: musSizingDtsRaw,
    },
    {
      path: 'music-pulse-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone HTML demo with Demo Song and .mp3/.wav song upload.',
      content: musExampleHtmlRaw,
    },
    {
      path: 'music-pulse-3d-widget/assets/music-pulse-badge.jfif',
      name: 'assets/music-pulse-badge.jfif',
      language: 'image',
      description: 'Original 3D rendered Music Pulse tile image asset.',
      assetUrl: MUSIC_BADGE_IMAGE_URL,
    },
  ],
};

export const SUPPORT_PACKAGE: WidgetPackageBundle = {
  id: 'support',
  folderName: 'support-developer-3d-widget',
  title: 'Support Developer 3D',
  zipFilename: 'support-developer-3d-widget.zip',
  files: [
    {
      path: 'support-developer-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Complete plain-text guide for all 8 motions, speed, intensity, and app/game setup.',
      content: supHowToUseTxtRaw,
    },
    {
      path: 'support-developer-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide and motion presets overview.',
      content: supReadmeRaw,
    },
    {
      path: 'support-developer-3d-widget/support-developer-3d.js',
      name: 'support-developer-3d.js',
      language: 'javascript',
      description: 'Multi-motion Three.js SUPPORT DEVELOPER 3D plaque (7 motions + Auto Cycle).',
      content: sup3dJsRaw,
    },
    {
      path: 'support-developer-3d-widget/support-developer-3d.d.ts',
      name: 'support-developer-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createSupportDeveloper3DWidget.',
      content: sup3dDtsRaw,
    },
    {
      path: 'support-developer-3d-widget/SupportDeveloper3DWidget.tsx',
      name: 'SupportDeveloper3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React component wrapper with motion, speed & intensity props.',
      content: supReactWrapperRaw,
    },
    {
      path: 'support-developer-3d-widget/support-developer-image-widget.js',
      name: 'support-developer-image-widget.js',
      language: 'javascript',
      description: 'Zero-dependency 2.5D multi-motion image widget using support-developer-badge.jfif.',
      content: supImageWidgetRaw,
    },
    {
      path: 'support-developer-3d-widget/support-developer-image-widget.d.ts',
      name: 'support-developer-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createSupportDeveloperImageWidget.',
      content: supImageWidgetDtsRaw,
    },
    {
      path: 'support-developer-3d-widget/support-developer-sizing.js',
      name: 'support-developer-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing helper for button/card presets and resizing smaller or bigger.',
      content: supSizingJsRaw,
    },
    {
      path: 'support-developer-3d-widget/support-developer-sizing.d.ts',
      name: 'support-developer-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for support-developer-sizing.js.',
      content: supSizingDtsRaw,
    },
    {
      path: 'support-developer-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with all 8 motion buttons, speed & intensity.',
      content: supExampleHtmlRaw,
    },
    {
      path: 'support-developer-3d-widget/assets/support-developer-badge.jfif',
      name: 'assets/support-developer-badge.jfif',
      language: 'image',
      description: 'Original 3D rendered SUPPORT DEVELOPER badge image asset.',
      assetUrl: SUPPORT_BADGE_IMAGE_URL,
    },
  ],
};

export const SGSS_PACKAGE: WidgetPackageBundle = {
  id: 'sgss',
  folderName: 'sgss-songs-3d-widget',
  title: 'SGSS SONGS 3D Emblem',
  zipFilename: 'sgss-songs-3d-widget.zip',
  files: [
    {
      path: 'sgss-songs-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Complete plain-text guide for integrating SGSS SONGS into any app or game.',
      content: sgssHowToUseTxtRaw,
    },
    {
      path: 'sgss-songs-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for web apps and games.',
      content: sgssReadmeRaw,
    },
    {
      path: 'sgss-songs-3d-widget/sgss-songs-3d.js',
      name: 'sgss-songs-3d.js',
      language: 'javascript',
      description: 'Living animated Three.js SGSS SONGS 3D badge with wave/pulse/orbit motion.',
      content: sgss3dJsRaw,
    },
    {
      path: 'sgss-songs-3d-widget/sgss-songs-3d.d.ts',
      name: 'sgss-songs-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createSgssSongs3DWidget.',
      content: sgss3dDtsRaw,
    },
    {
      path: 'sgss-songs-3d-widget/SgssSongs3DWidget.tsx',
      name: 'SgssSongs3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React component wrapper for the animated SGSS SONGS emblem.',
      content: sgssReactWrapperRaw,
    },
    {
      path: 'sgss-songs-3d-widget/sgss-songs-image-widget.js',
      name: 'sgss-songs-image-widget.js',
      language: 'javascript',
      description: 'Zero-dependency 2.5D animated image widget using sgss-songs-badge.jfif.',
      content: sgssImageWidgetRaw,
    },
    {
      path: 'sgss-songs-3d-widget/sgss-songs-image-widget.d.ts',
      name: 'sgss-songs-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createSgssSongsImageWidget.',
      content: sgssImageWidgetDtsRaw,
    },
    {
      path: 'sgss-songs-3d-widget/sgss-songs-sizing.js',
      name: 'sgss-songs-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing helper for button/banner presets and resizing smaller or bigger.',
      content: sgssSizingJsRaw,
    },
    {
      path: 'sgss-songs-3d-widget/sgss-songs-sizing.d.ts',
      name: 'sgss-songs-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for sgss-songs-sizing.js.',
      content: sgssSizingDtsRaw,
    },
    {
      path: 'sgss-songs-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion and groove controls.',
      content: sgssExampleHtmlRaw,
    },
    {
      path: 'sgss-songs-3d-widget/assets/sgss-songs-badge.jfif',
      name: 'assets/sgss-songs-badge.jfif',
      language: 'image',
      description: 'Original 3D rendered SGSS SONGS badge image asset.',
      assetUrl: SGSS_BADGE_IMAGE_URL,
    },
  ],
};

export const VOLUME_PACKAGE: WidgetPackageBundle = {
  id: 'volume',
  folderName: 'volume-3d-widget',
  title: 'Volume 3D Control',
  zipFilename: 'volume-3d-widget.zip',
  files: [
    {
      path: 'volume-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Complete plain-text guide for integrating into any app or game.',
      content: volHowToUseTxtRaw,
    },
    {
      path: 'volume-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Integration guide for Vanilla JS, HTML5 games, and React apps.',
      content: volReadmeRaw,
    },
    {
      path: 'volume-3d-widget/volume-3d-control.js',
      name: 'volume-3d-control.js',
      language: 'javascript',
      description: 'Standalone Three.js interactive 3D hardware volume badge module.',
      content: volControlJsRaw,
    },
    {
      path: 'volume-3d-widget/volume-3d-control.d.ts',
      name: 'volume-3d-control.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createVolume3DWidget.',
      content: volControlDtsRaw,
    },
    {
      path: 'volume-3d-widget/Volume3DWidget.tsx',
      name: 'Volume3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React component wrapper with controlled value & onChange.',
      content: volReactWrapperRaw,
    },
    {
      path: 'volume-3d-widget/image-volume-widget.js',
      name: 'image-volume-widget.js',
      language: 'javascript',
      description: 'Zero-dependency 2.5D interactive image overlay using volume-badge.jfif.',
      content: volImageWidgetRaw,
    },
    {
      path: 'volume-3d-widget/image-volume-widget.d.ts',
      name: 'image-volume-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript type definitions for createImageVolumeWidget.',
      content: volImageWidgetDtsRaw,
    },
    {
      path: 'volume-3d-widget/volume-3d-sizing.js',
      name: 'volume-3d-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing helper for button/HUD presets and resizing smaller or bigger.',
      content: volSizingJsRaw,
    },
    {
      path: 'volume-3d-widget/volume-3d-sizing.d.ts',
      name: 'volume-3d-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for volume-3d-sizing.js.',
      content: volSizingDtsRaw,
    },
    {
      path: 'volume-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with ES module import map.',
      content: volExampleHtmlRaw,
    },
    {
      path: 'volume-3d-widget/assets/volume-badge.jfif',
      name: 'assets/volume-badge.jfif',
      language: 'image',
      description: 'Original 3D rendered volume badge image asset.',
      assetUrl: VOLUME_BADGE_IMAGE_URL,
    },
  ],
};

export const WIDGET_PACKAGES: Record<WidgetPackageId, WidgetPackageBundle> = {
  zoomControls: ZOOM_CONTROLS_PACKAGE,
  triviaRumble: TRIVIA_RUMBLE_PACKAGE,
  triviaChallenge: TRIVIA_CHALLENGE_PACKAGE,
  trivia: TRIVIA_PACKAGE,
  music: MUSIC_PACKAGE,
  support: SUPPORT_PACKAGE,
  sgss: SGSS_PACKAGE,
  volume: VOLUME_PACKAGE,
};

export async function downloadWidgetFolderZip(
  packageId: WidgetPackageId = 'zoomControls',
): Promise<void> {
  const pkg = WIDGET_PACKAGES[packageId];
  const zip = new JSZip();
  const folder = zip.folder(pkg.folderName);
  if (!folder) {
    throw new Error('Failed to initialize zip folder.');
  }

  for (const file of pkg.files) {
    const relativePath = file.path.replace(new RegExp(`^${pkg.folderName}/`), '');
    if (file.content !== undefined) {
      folder.file(relativePath, file.content);
    } else if (file.assetUrl) {
      const response = await fetch(file.assetUrl);
      if (response.ok) {
        const blob = await response.blob();
        folder.file(relativePath, blob);
      }
    }
  }

  const archiveBlob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(archiveBlob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = pkg.zipFilename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
