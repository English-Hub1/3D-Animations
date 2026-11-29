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

import alHowToUseTxtRaw from '../../arena-loading-3d-widget/HOW_TO_USE_README.txt?raw';
import alReadmeRaw from '../../arena-loading-3d-widget/README.md?raw';
import al3dJsRaw from '../../arena-loading-3d-widget/arena-loading-3d.js?raw';
import al3dDtsRaw from '../../arena-loading-3d-widget/arena-loading-3d.d.ts?raw';
import alReactWrapperRaw from '../../arena-loading-3d-widget/ArenaLoading3DWidget.tsx?raw';
import alImageWidgetRaw from '../../arena-loading-3d-widget/arena-loading-image-widget.js?raw';
import alImageWidgetDtsRaw from '../../arena-loading-3d-widget/arena-loading-image-widget.d.ts?raw';
import alSizingJsRaw from '../../arena-loading-3d-widget/arena-loading-sizing.js?raw';
import alSizingDtsRaw from '../../arena-loading-3d-widget/arena-loading-sizing.d.ts?raw';
import alExampleHtmlRaw from '../../arena-loading-3d-widget/example.html?raw';

import qnHowToUseTxtRaw from '../../question-number-3d-widget/HOW_TO_USE_README.txt?raw';
import qnReadmeRaw from '../../question-number-3d-widget/README.md?raw';
import qn3dJsRaw from '../../question-number-3d-widget/question-number-3d.js?raw';
import qn3dDtsRaw from '../../question-number-3d-widget/question-number-3d.d.ts?raw';
import qnReactWrapperRaw from '../../question-number-3d-widget/QuestionNumber3DWidget.tsx?raw';
import qnImageWidgetRaw from '../../question-number-3d-widget/question-number-image-widget.js?raw';
import qnImageWidgetDtsRaw from '../../question-number-3d-widget/question-number-image-widget.d.ts?raw';
import qnSizingJsRaw from '../../question-number-3d-widget/question-number-sizing.js?raw';
import qnSizingDtsRaw from '../../question-number-3d-widget/question-number-sizing.d.ts?raw';
import qnExampleHtmlRaw from '../../question-number-3d-widget/example.html?raw';

import llHowToUseTxtRaw from '../../leaderboard-loading-3d-widget/HOW_TO_USE_README.txt?raw';
import llReadmeRaw from '../../leaderboard-loading-3d-widget/README.md?raw';
import ll3dJsRaw from '../../leaderboard-loading-3d-widget/leaderboard-loading-3d.js?raw';
import ll3dDtsRaw from '../../leaderboard-loading-3d-widget/leaderboard-loading-3d.d.ts?raw';
import llReactWrapperRaw from '../../leaderboard-loading-3d-widget/LeaderboardLoading3DWidget.tsx?raw';
import llImageWidgetRaw from '../../leaderboard-loading-3d-widget/leaderboard-loading-image-widget.js?raw';
import llImageWidgetDtsRaw from '../../leaderboard-loading-3d-widget/leaderboard-loading-image-widget.d.ts?raw';
import llSizingJsRaw from '../../leaderboard-loading-3d-widget/leaderboard-loading-sizing.js?raw';
import llSizingDtsRaw from '../../leaderboard-loading-3d-widget/leaderboard-loading-sizing.d.ts?raw';
import llExampleHtmlRaw from '../../leaderboard-loading-3d-widget/example.html?raw';

import awHowToUseTxtRaw from '../../0-1-answered-word-3d-widget/HOW_TO_USE_README.txt?raw';
import awReadmeRaw from '../../0-1-answered-word-3d-widget/README.md?raw';
import aw3dJsRaw from '../../0-1-answered-word-3d-widget/0-1-answered-word-3d.js?raw';
import aw3dDtsRaw from '../../0-1-answered-word-3d-widget/0-1-answered-word-3d.d.ts?raw';
import awReactWrapperRaw from '../../0-1-answered-word-3d-widget/AnsweredWord3DWidget.tsx?raw';
import awImageWidgetRaw from '../../0-1-answered-word-3d-widget/0-1-answered-word-image-widget.js?raw';
import awImageWidgetDtsRaw from '../../0-1-answered-word-3d-widget/0-1-answered-word-image-widget.d.ts?raw';
import awSizingJsRaw from '../../0-1-answered-word-3d-widget/0-1-answered-word-sizing.js?raw';
import awSizingDtsRaw from '../../0-1-answered-word-3d-widget/0-1-answered-word-sizing.d.ts?raw';
import awExampleHtmlRaw from '../../0-1-answered-word-3d-widget/example.html?raw';

import hwHowToUseTxtRaw from '../../history-word-3d-widget/HOW_TO_USE_README.txt?raw';
import hwReadmeRaw from '../../history-word-3d-widget/README.md?raw';
import hw3dJsRaw from '../../history-word-3d-widget/history-word-3d.js?raw';
import hw3dDtsRaw from '../../history-word-3d-widget/history-word-3d.d.ts?raw';
import hwReactWrapperRaw from '../../history-word-3d-widget/HistoryWord3DWidget.tsx?raw';
import hwImageWidgetRaw from '../../history-word-3d-widget/history-word-image-widget.js?raw';
import hwImageWidgetDtsRaw from '../../history-word-3d-widget/history-word-image-widget.d.ts?raw';
import hwSizingJsRaw from '../../history-word-3d-widget/history-word-sizing.js?raw';
import hwSizingDtsRaw from '../../history-word-3d-widget/history-word-sizing.d.ts?raw';
import hwExampleHtmlRaw from '../../history-word-3d-widget/example.html?raw';

import trsHowToUseTxtRaw from '../../trivia-response-sounds/HOW_TO_USE_README.txt?raw';
import trsReadmeRaw from '../../trivia-response-sounds/README.md?raw';
import trsJsRaw from '../../trivia-response-sounds/trivia-response-sounds.js?raw';
import trsDtsRaw from '../../trivia-response-sounds/trivia-response-sounds.d.ts?raw';
import trsTsxRaw from '../../trivia-response-sounds/TriviaResponseSounds.tsx?raw';
import trsExampleHtmlRaw from '../../trivia-response-sounds/example.html?raw';

import corHowToUseTxtRaw from '../../trivia-response-sounds/correct-response/HOW_TO_USE_README.txt?raw';
import corJsRaw from '../../trivia-response-sounds/correct-response/correct-response-sound.js?raw';
import corDtsRaw from '../../trivia-response-sounds/correct-response/correct-response-sound.d.ts?raw';
import corTsxRaw from '../../trivia-response-sounds/correct-response/CorrectResponseSound.tsx?raw';
import corExampleHtmlRaw from '../../trivia-response-sounds/correct-response/example.html?raw';
import corWavUrl from '../../trivia-response-sounds/correct-response/correct-response.wav?url';

import wrgHowToUseTxtRaw from '../../trivia-response-sounds/wrong-response/HOW_TO_USE_README.txt?raw';
import wrgJsRaw from '../../trivia-response-sounds/wrong-response/wrong-response-sound.js?raw';
import wrgDtsRaw from '../../trivia-response-sounds/wrong-response/wrong-response-sound.d.ts?raw';
import wrgTsxRaw from '../../trivia-response-sounds/wrong-response/WrongResponseSound.tsx?raw';
import wrgExampleHtmlRaw from '../../trivia-response-sounds/wrong-response/example.html?raw';
import wrgWavUrl from '../../trivia-response-sounds/wrong-response/wrong-response.wav?url';

import sgssIntroHowToUseTxtRaw from '../../sgss-intro-video/HOW_TO_USE_README.txt?raw';
import sgssIntroReadmeRaw from '../../sgss-intro-video/README.md?raw';
import sgssIntroJsRaw from '../../sgss-intro-video/sgss-intro-video.js?raw';
import sgssIntroDtsRaw from '../../sgss-intro-video/sgss-intro-video.d.ts?raw';
import sgssIntroTsxRaw from '../../sgss-intro-video/SgssIntroVideo.tsx?raw';
import sgssIntroSizingJsRaw from '../../sgss-intro-video/sgss-intro-sizing.js?raw';
import sgssIntroSizingDtsRaw from '../../sgss-intro-video/sgss-intro-sizing.d.ts?raw';
import sgssIntroExampleHtmlRaw from '../../sgss-intro-video/example.html?raw';
import sgssIntroMp4Url from '../../sgss-intro-video/assets/sgss-intro.mp4?url';
import sgssIntroWebmUrl from '../../sgss-intro-video/assets/sgss-intro.webm?url';
import sgssIntroPosterUrl from '../../sgss-intro-video/assets/sgss-intro-poster.jpg?url';

import arenaIntroHowToUseTxtRaw from '../../arena-intro-video/HOW_TO_USE_README.txt?raw';
import arenaIntroReadmeRaw from '../../arena-intro-video/README.md?raw';
import arenaIntroJsRaw from '../../arena-intro-video/arena-intro-video.js?raw';
import arenaIntroDtsRaw from '../../arena-intro-video/arena-intro-video.d.ts?raw';
import arenaIntroTsxRaw from '../../arena-intro-video/ArenaIntroVideo.tsx?raw';
import arenaIntroSizingJsRaw from '../../arena-intro-video/arena-intro-sizing.js?raw';
import arenaIntroSizingDtsRaw from '../../arena-intro-video/arena-intro-sizing.d.ts?raw';
import arenaIntroExampleHtmlRaw from '../../arena-intro-video/example.html?raw';
import arenaIntroMp4Url from '../../arena-intro-video/assets/trivia-rumble-arena-intro.mp4?url';
import arenaIntroWebmUrl from '../../arena-intro-video/assets/trivia-rumble-arena-intro.webm?url';
import arenaIntroPosterUrl from '../../arena-intro-video/assets/trivia-rumble-arena-poster.jpg?url';

import arenaSyncHowToUseTxtRaw from '../../arena-sync-overlay/HOW_TO_USE_README.txt?raw';
import arenaSyncReadmeRaw from '../../arena-sync-overlay/README.md?raw';
import arenaSyncJsRaw from '../../arena-sync-overlay/arena-sync-overlay.js?raw';
import arenaSyncDtsRaw from '../../arena-sync-overlay/arena-sync-overlay.d.ts?raw';
import arenaSyncTsxRaw from '../../arena-sync-overlay/ArenaSyncOverlay.tsx?raw';
import arenaSyncExampleHtmlRaw from '../../arena-sync-overlay/example.html?raw';

import pingHowToUseTxtRaw from '../../ping-meter-widget/HOW_TO_USE_README.txt?raw';
import pingReadmeRaw from '../../ping-meter-widget/README.md?raw';
import pingJsRaw from '../../ping-meter-widget/ping-meter.js?raw';
import pingDtsRaw from '../../ping-meter-widget/ping-meter.d.ts?raw';
import pingTsxRaw from '../../ping-meter-widget/PingMeterWidget.tsx?raw';
import pingSizingJsRaw from '../../ping-meter-widget/ping-meter-sizing.js?raw';
import pingSizingDtsRaw from '../../ping-meter-widget/ping-meter-sizing.d.ts?raw';
import pingExampleHtmlRaw from '../../ping-meter-widget/example.html?raw';

import lostConnHowToUseTxtRaw from '../../lost-connection-overlay/HOW_TO_USE_README.txt?raw';
import lostConnReadmeRaw from '../../lost-connection-overlay/README.md?raw';
import lostConnJsRaw from '../../lost-connection-overlay/lost-connection-overlay.js?raw';
import lostConnDtsRaw from '../../lost-connection-overlay/lost-connection-overlay.d.ts?raw';
import lostConnTsxRaw from '../../lost-connection-overlay/LostConnectionOverlay.tsx?raw';
import lostConnSizingJsRaw from '../../lost-connection-overlay/lost-connection-sizing.js?raw';
import lostConnSizingDtsRaw from '../../lost-connection-overlay/lost-connection-sizing.d.ts?raw';
import lostConnExampleHtmlRaw from '../../lost-connection-overlay/example.html?raw';
import lostConnMp4Url from '../../lost-connection-overlay/assets/trivia-rumble-arena-intro.mp4?url';
import lostConnWebmUrl from '../../lost-connection-overlay/assets/trivia-rumble-arena-intro.webm?url';
import lostConnPosterUrl from '../../lost-connection-overlay/assets/trivia-rumble-arena-poster.jpg?url';

export type WidgetPackageId =
  | 'lostConnection'
  | 'pingMeter'
  | 'arenaSyncOverlay'
  | 'leaderboardLoading'
  | 'answeredWord'
  | 'historyWord'
  | 'questionNumber'
  | 'arenaIntro'
  | 'sgssIntro'
  | 'triviaSounds'
  | 'correctSound'
  | 'wrongSound'
  | 'arenaLoading'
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

export const ARENA_LOADING_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_x6zfxnx6zfxnx6zf_ee8ab551.jfif';

export const QUESTION_NUMBER_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_uojin6uojin6uoji_40622321.jfif';

export const HISTORY_WORD_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_uojin6uojin6uoji_40622321.jfif';

export const ANSWERED_WORD_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_uojin6uojin6uoji_40622321.jfif';

export const LEADERBOARD_LOADING_BADGE_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_vegmqevegmqevegm_b7b3690b.jfif';

export const CORRECT_SOUND_WAV_URL = corWavUrl;
export const WRONG_SOUND_WAV_URL = wrgWavUrl;

export const SGSS_INTRO_MP4_URL = sgssIntroMp4Url;
export const SGSS_INTRO_WEBM_URL = sgssIntroWebmUrl;
export const SGSS_INTRO_POSTER_URL = sgssIntroPosterUrl;

export const ARENA_INTRO_MP4_URL = arenaIntroMp4Url;
export const ARENA_INTRO_WEBM_URL = arenaIntroWebmUrl;
export const ARENA_INTRO_POSTER_URL = arenaIntroPosterUrl;

export const LOST_CONNECTION_MP4_URL = lostConnMp4Url;
export const LOST_CONNECTION_WEBM_URL = lostConnWebmUrl;
export const LOST_CONNECTION_POSTER_URL = lostConnPosterUrl;

export const LOST_CONNECTION_PACKAGE: WidgetPackageBundle = {
  id: 'lostConnection',
  folderName: 'lost-connection-overlay',
  title: 'Lost Connection Overlay & Monitor',
  zipFilename: 'lost-connection-overlay.zip',
  files: [
    {
      path: 'lost-connection-overlay/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration guide for any app or game, including ping/connection probe setup and lost-connection-sizing.js documentation.',
      content: lostConnHowToUseTxtRaw,
    },
    {
      path: 'lost-connection-overlay/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start Markdown overview for the lost-connection-overlay folder.',
      content: lostConnReadmeRaw,
    },
    {
      path: 'lost-connection-overlay/lost-connection-overlay.js',
      name: 'lost-connection-overlay.js',
      language: 'javascript',
      description: 'Zero-dependency ES module for instant (zero-transition), silent Fullscreen Lost Connection & Poor Internet detection with transparent background support and offline blob video caching.',
      content: lostConnJsRaw,
    },
    {
      path: 'lost-connection-overlay/lost-connection-overlay.d.ts',
      name: 'lost-connection-overlay.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for lost-connection-overlay.js.',
      content: lostConnDtsRaw,
    },
    {
      path: 'lost-connection-overlay/lost-connection-sizing.js',
      name: 'lost-connection-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing module for scaling the Fullscreen Lost Connection overlay content smaller or bigger, or setting custom dimensions.',
      content: lostConnSizingJsRaw,
    },
    {
      path: 'lost-connection-overlay/lost-connection-sizing.d.ts',
      name: 'lost-connection-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for lost-connection-sizing.js.',
      content: lostConnSizingDtsRaw,
    },
    {
      path: 'lost-connection-overlay/LostConnectionOverlay.tsx',
      name: 'LostConnectionOverlay.tsx',
      language: 'tsx',
      description: 'Drop-in React component for instant, silent, transparent-capable Fullscreen Lost Connection and Weak Internet display.',
      content: lostConnTsxRaw,
    },
    {
      path: 'lost-connection-overlay/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML demo with Transparent toggle, offline/poor simulation, and Smaller/Bigger sizing controls.',
      content: lostConnExampleHtmlRaw,
    },
    {
      path: 'lost-connection-overlay/assets/trivia-rumble-arena-intro.mp4',
      name: 'assets/trivia-rumble-arena-intro.mp4',
      language: 'video',
      description: 'Pre-cached MP4 video loop for offline Lost Connection display.',
      assetUrl: LOST_CONNECTION_MP4_URL,
    },
    {
      path: 'lost-connection-overlay/assets/trivia-rumble-arena-intro.webm',
      name: 'assets/trivia-rumble-arena-intro.webm',
      language: 'video',
      description: 'Pre-cached WebM video loop alternative.',
      assetUrl: LOST_CONNECTION_WEBM_URL,
    },
    {
      path: 'lost-connection-overlay/assets/trivia-rumble-arena-poster.jpg',
      name: 'assets/trivia-rumble-arena-poster.jpg',
      language: 'image',
      description: 'High-res poster fallback image.',
      assetUrl: LOST_CONNECTION_POSTER_URL,
    },
  ],
};

export const PING_METER_PACKAGE: WidgetPackageBundle = {
  id: 'pingMeter',
  folderName: 'ping-meter-widget',
  title: 'Real-Time Ping HUD Badge',
  zipFilename: 'ping-meter-widget.zip',
  files: [
    {
      path: 'ping-meter-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Step-by-step plain-text integration guide for any app or game, including transparency, placement, and sizing instructions.',
      content: pingHowToUseTxtRaw,
    },
    {
      path: 'ping-meter-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start Markdown reference for the real-time Ping HUD Badge folder.',
      content: pingReadmeRaw,
    },
    {
      path: 'ping-meter-widget/ping-meter.js',
      name: 'ping-meter.js',
      language: 'javascript',
      description: 'Zero-dependency ES module measuring real-time HTTP RTT ping with transparent HUD Badge display.',
      content: pingJsRaw,
    },
    {
      path: 'ping-meter-widget/ping-meter.d.ts',
      name: 'ping-meter.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for ping-meter.js.',
      content: pingDtsRaw,
    },
    {
      path: 'ping-meter-widget/ping-meter-sizing.js',
      name: 'ping-meter-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing & placement module for resizing smaller/bigger, custom dimensions, and placing anywhere in any section.',
      content: pingSizingJsRaw,
    },
    {
      path: 'ping-meter-widget/ping-meter-sizing.d.ts',
      name: 'ping-meter-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for ping-meter-sizing.js.',
      content: pingSizingDtsRaw,
    },
    {
      path: 'ping-meter-widget/PingMeterWidget.tsx',
      name: 'PingMeterWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper component exposing real-time ping, transparency, placement, and sizing props.',
      content: pingTsxRaw,
    },
    {
      path: 'ping-meter-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML demo with sizing, transparency, and corner placement controls.',
      content: pingExampleHtmlRaw,
    },
  ],
};

export const ARENA_SYNC_OVERLAY_PACKAGE: WidgetPackageBundle = {
  id: 'arenaSyncOverlay',
  folderName: 'arena-sync-overlay',
  title: 'Arena Sync & Connection Overlay',
  zipFilename: 'arena-sync-overlay.zip',
  files: [
    {
      path: 'arena-sync-overlay/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration guide for boot loading, background sync, and offline/poor-connection popups.',
      content: arenaSyncHowToUseTxtRaw,
    },
    {
      path: 'arena-sync-overlay/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start Markdown reference for the arena-sync-overlay folder.',
      content: arenaSyncReadmeRaw,
    },
    {
      path: 'arena-sync-overlay/arena-sync-overlay.js',
      name: 'arena-sync-overlay.js',
      language: 'javascript',
      description: 'Zero-dependency ES module with offline blob pre-caching, background sync tracker, and real-time connection health probing.',
      content: arenaSyncJsRaw,
    },
    {
      path: 'arena-sync-overlay/arena-sync-overlay.d.ts',
      name: 'arena-sync-overlay.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for arena-sync-overlay.js.',
      content: arenaSyncDtsRaw,
    },
    {
      path: 'arena-sync-overlay/ArenaSyncOverlay.tsx',
      name: 'ArenaSyncOverlay.tsx',
      language: 'tsx',
      description: 'Drop-in React overlay/widget component supporting boot loading, background sync, offline & poor connection states.',
      content: arenaSyncTsxRaw,
    },
    {
      path: 'arena-sync-overlay/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML demo testing boot loading, background sync, offline, and weak connection states.',
      content: arenaSyncExampleHtmlRaw,
    },
    {
      path: 'arena-sync-overlay/assets/trivia-rumble-arena-intro.mp4',
      name: 'assets/trivia-rumble-arena-intro.mp4',
      language: 'video',
      description: 'Pre-cached arena-intro-video MP4 looped seamlessly during sync or connection loss.',
      assetUrl: ARENA_INTRO_MP4_URL,
    },
    {
      path: 'arena-sync-overlay/assets/trivia-rumble-arena-intro.webm',
      name: 'assets/trivia-rumble-arena-intro.webm',
      language: 'video',
      description: 'Pre-cached arena-intro-video WebM alternative.',
      assetUrl: ARENA_INTRO_WEBM_URL,
    },
    {
      path: 'arena-sync-overlay/assets/trivia-rumble-arena-poster.jpg',
      name: 'assets/trivia-rumble-arena-poster.jpg',
      language: 'image',
      description: 'High-res poster fallback frame.',
      assetUrl: ARENA_INTRO_POSTER_URL,
    },
  ],
};

export const ARENA_INTRO_PACKAGE: WidgetPackageBundle = {
  id: 'arenaIntro',
  folderName: 'arena-intro-video',
  title: 'Arena Intro Video (TRIVIA RUMBLE + Connecting)',
  zipFilename: 'arena-intro-video.zip',
  files: [
    {
      path: 'arena-intro-video/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for adding the intro video to any app or game.',
      content: arenaIntroHowToUseTxtRaw,
    },
    {
      path: 'arena-intro-video/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start Markdown reference for the arena-intro-video folder.',
      content: arenaIntroReadmeRaw,
    },
    {
      path: 'arena-intro-video/arena-intro-video.js',
      name: 'arena-intro-video.js',
      language: 'javascript',
      description: 'Zero-dependency ES module player with mobile-safe inline autoplay, skip & fade-out.',
      content: arenaIntroJsRaw,
    },
    {
      path: 'arena-intro-video/arena-intro-video.d.ts',
      name: 'arena-intro-video.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for arena-intro-video.js.',
      content: arenaIntroDtsRaw,
    },
    {
      path: 'arena-intro-video/ArenaIntroVideo.tsx',
      name: 'ArenaIntroVideo.tsx',
      language: 'tsx',
      description: 'Drop-in React intro video component with format, fitMode & onEnded props.',
      content: arenaIntroTsxRaw,
    },
    {
      path: 'arena-intro-video/arena-intro-sizing.js',
      name: 'arena-intro-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for Portrait Phone (9:16), Landscape Desktop (16:9), & focal tracking.',
      content: arenaIntroSizingJsRaw,
    },
    {
      path: 'arena-intro-video/arena-intro-sizing.d.ts',
      name: 'arena-intro-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for arena-intro-sizing.js.',
      content: arenaIntroSizingDtsRaw,
    },
    {
      path: 'arena-intro-video/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML demo with Portrait Phone & Landscape Desktop toggles.',
      content: arenaIntroExampleHtmlRaw,
    },
    {
      path: 'arena-intro-video/assets/trivia-rumble-arena-intro.mp4',
      name: 'assets/trivia-rumble-arena-intro.mp4',
      language: 'video',
      description: '6.5s 1280x720 H.264 MP4 video (TRIVIA RUMBLE ELITE pops up first on top -> Connecting to the Arena enters below).',
      assetUrl: ARENA_INTRO_MP4_URL,
    },
    {
      path: 'arena-intro-video/assets/trivia-rumble-arena-intro.webm',
      name: 'assets/trivia-rumble-arena-intro.webm',
      language: 'video',
      description: '6.5s 1280x720 VP9 WebM video alternative with Opus stereo audio.',
      assetUrl: ARENA_INTRO_WEBM_URL,
    },
    {
      path: 'arena-intro-video/assets/trivia-rumble-arena-poster.jpg',
      name: 'assets/trivia-rumble-arena-poster.jpg',
      language: 'image',
      description: 'High-res poster frame for instant display before playback begins.',
      assetUrl: ARENA_INTRO_POSTER_URL,
    },
  ],
};

export const SGSS_INTRO_PACKAGE: WidgetPackageBundle = {
  id: 'sgssIntro',
  folderName: 'sgss-intro-video',
  title: 'SGSS Intro Video (Studio-to-Monitor)',
  zipFilename: 'sgss-intro-video.zip',
  files: [
    {
      path: 'sgss-intro-video/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for adding the intro video to any app or game.',
      content: sgssIntroHowToUseTxtRaw,
    },
    {
      path: 'sgss-intro-video/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start Markdown reference for the sgss-intro-video folder.',
      content: sgssIntroReadmeRaw,
    },
    {
      path: 'sgss-intro-video/sgss-intro-video.js',
      name: 'sgss-intro-video.js',
      language: 'javascript',
      description: 'Zero-dependency ES module player with mobile-safe inline autoplay, skip & fade-out.',
      content: sgssIntroJsRaw,
    },
    {
      path: 'sgss-intro-video/sgss-intro-video.d.ts',
      name: 'sgss-intro-video.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for sgss-intro-video.js.',
      content: sgssIntroDtsRaw,
    },
    {
      path: 'sgss-intro-video/SgssIntroVideo.tsx',
      name: 'SgssIntroVideo.tsx',
      language: 'tsx',
      description: 'Drop-in React intro video component with format, fitMode & onEnded props.',
      content: sgssIntroTsxRaw,
    },
    {
      path: 'sgss-intro-video/sgss-intro-sizing.js',
      name: 'sgss-intro-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for Portrait Phone (9:16), Landscape Desktop (16:9), & focal tracking.',
      content: sgssIntroSizingJsRaw,
    },
    {
      path: 'sgss-intro-video/sgss-intro-sizing.d.ts',
      name: 'sgss-intro-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for sgss-intro-sizing.js.',
      content: sgssIntroSizingDtsRaw,
    },
    {
      path: 'sgss-intro-video/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML demo with Portrait Phone & Landscape Desktop toggles.',
      content: sgssIntroExampleHtmlRaw,
    },
    {
      path: 'sgss-intro-video/assets/sgss-intro.mp4',
      name: 'assets/sgss-intro.mp4',
      language: 'video',
      description: '6.0s 1280x720 H.264 MP4 video (living studio -> camera push-in to monitor at 3.0s -> wavy screen clear -> SGSS reveal).',
      assetUrl: SGSS_INTRO_MP4_URL,
    },
    {
      path: 'sgss-intro-video/assets/sgss-intro.webm',
      name: 'assets/sgss-intro.webm',
      language: 'video',
      description: '6.0s 1280x720 VP9 WebM video alternative with Opus stereo audio.',
      assetUrl: SGSS_INTRO_WEBM_URL,
    },
    {
      path: 'sgss-intro-video/assets/sgss-intro-poster.jpg',
      name: 'assets/sgss-intro-poster.jpg',
      language: 'image',
      description: 'First-frame poster image for instant display before playback begins.',
      assetUrl: SGSS_INTRO_POSTER_URL,
    },
  ],
};

export const CORRECT_SOUND_PACKAGE: WidgetPackageBundle = {
  id: 'correctSound',
  folderName: 'correct-response',
  title: 'Correct Response Sound (3.0s)',
  zipFilename: 'correct-response.zip',
  files: [
    {
      path: 'correct-response/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration guide for adding the Correct sound to any app or game.',
      content: corHowToUseTxtRaw,
    },
    {
      path: 'correct-response/correct-response.wav',
      name: 'correct-response.wav',
      language: 'audio',
      description: '3.00-second 44.1 kHz stereo PCM WAV celebratory victory chime.',
      assetUrl: CORRECT_SOUND_WAV_URL,
    },
    {
      path: 'correct-response/correct-response-sound.js',
      name: 'correct-response-sound.js',
      language: 'javascript',
      description: 'Zero-dependency ES module playing correct-response.wav or Web Audio synth.',
      content: corJsRaw,
    },
    {
      path: 'correct-response/correct-response-sound.d.ts',
      name: 'correct-response-sound.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for correct-response-sound.js.',
      content: corDtsRaw,
    },
    {
      path: 'correct-response/CorrectResponseSound.tsx',
      name: 'CorrectResponseSound.tsx',
      language: 'tsx',
      description: 'Drop-in React hook (useCorrectResponseSound) and component.',
      content: corTsxRaw,
    },
    {
      path: 'correct-response/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML test page for the Correct Response sound.',
      content: corExampleHtmlRaw,
    },
  ],
};

export const WRONG_SOUND_PACKAGE: WidgetPackageBundle = {
  id: 'wrongSound',
  folderName: 'wrong-response',
  title: 'Wrong Response Sound (3.0s)',
  zipFilename: 'wrong-response.zip',
  files: [
    {
      path: 'wrong-response/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration guide for adding the Wrong sound to any app or game.',
      content: wrgHowToUseTxtRaw,
    },
    {
      path: 'wrong-response/wrong-response.wav',
      name: 'wrong-response.wav',
      language: 'audio',
      description: '3.00-second 44.1 kHz stereo PCM WAV descending wrong-answer tone.',
      assetUrl: WRONG_SOUND_WAV_URL,
    },
    {
      path: 'wrong-response/wrong-response-sound.js',
      name: 'wrong-response-sound.js',
      language: 'javascript',
      description: 'Zero-dependency ES module playing wrong-response.wav or Web Audio synth.',
      content: wrgJsRaw,
    },
    {
      path: 'wrong-response/wrong-response-sound.d.ts',
      name: 'wrong-response-sound.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for wrong-response-sound.js.',
      content: wrgDtsRaw,
    },
    {
      path: 'wrong-response/WrongResponseSound.tsx',
      name: 'WrongResponseSound.tsx',
      language: 'tsx',
      description: 'Drop-in React hook (useWrongResponseSound) and component.',
      content: wrgTsxRaw,
    },
    {
      path: 'wrong-response/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Standalone runnable HTML test page for the Wrong Response sound.',
      content: wrgExampleHtmlRaw,
    },
  ],
};

export const TRIVIA_SOUNDS_PACKAGE: WidgetPackageBundle = {
  id: 'triviaSounds',
  folderName: 'trivia-response-sounds',
  title: 'Trivia Response Sounds (Correct & Wrong)',
  zipFilename: 'trivia-response-sounds.zip',
  files: [
    {
      path: 'trivia-response-sounds/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Master plain-text integration guide for both trivia response sounds.',
      content: trsHowToUseTxtRaw,
    },
    {
      path: 'trivia-response-sounds/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Markdown quick-start reference for the trivia-response-sounds folder.',
      content: trsReadmeRaw,
    },
    {
      path: 'trivia-response-sounds/trivia-response-sounds.js',
      name: 'trivia-response-sounds.js',
      language: 'javascript',
      description: 'Unified controller combining both Correct and Wrong 3s response sounds.',
      content: trsJsRaw,
    },
    {
      path: 'trivia-response-sounds/trivia-response-sounds.d.ts',
      name: 'trivia-response-sounds.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for trivia-response-sounds.js.',
      content: trsDtsRaw,
    },
    {
      path: 'trivia-response-sounds/TriviaResponseSounds.tsx',
      name: 'TriviaResponseSounds.tsx',
      language: 'tsx',
      description: 'Drop-in React hook (useTriviaResponseSounds) and component.',
      content: trsTsxRaw,
    },
    {
      path: 'trivia-response-sounds/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Interactive 4-option trivia quiz demo testing both 3-second sounds.',
      content: trsExampleHtmlRaw,
    },
    ...CORRECT_SOUND_PACKAGE.files.map((f) => ({
      ...f,
      path: `trivia-response-sounds/${f.path}`,
      name: f.path,
    })),
    ...WRONG_SOUND_PACKAGE.files.map((f) => ({
      ...f,
      path: `trivia-response-sounds/${f.path}`,
      name: f.path,
    })),
  ],
};

export const LEADERBOARD_LOADING_PACKAGE: WidgetPackageBundle = {
  id: 'leaderboardLoading',
  folderName: 'leaderboard-loading-3d-widget',
  title: 'Leaderboard Loading 3D Screen',
  zipFilename: 'leaderboard-loading-3d-widget.zip',
  files: [
    {
      path: 'leaderboard-loading-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: llHowToUseTxtRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the 3D Leaderboard Loading widget.',
      content: llReadmeRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/leaderboard-loading-3d.js',
      name: 'leaderboard-loading-3d.js',
      language: 'javascript',
      description:
        'Living Three.js holographic 3D Leaderboard loading panel with live streaming rows, scan beam & glowing bezel.',
      content: ll3dJsRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/leaderboard-loading-3d.d.ts',
      name: 'leaderboard-loading-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createLeaderboardLoading3DWidget.',
      content: ll3dDtsRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/LeaderboardLoading3DWidget.tsx',
      name: 'LeaderboardLoading3DWidget.tsx',
      language: 'tsx',
      description:
        'Drop-in React wrapper accepting loadingText, progress, players, motionMode & speed props.',
      content: llReactWrapperRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/leaderboard-loading-image-widget.js',
      name: 'leaderboard-loading-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated loading widget using leaderboard-loading-badge.jfif.',
      content: llImageWidgetRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/leaderboard-loading-image-widget.d.ts',
      name: 'leaderboard-loading-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createLeaderboardLoadingImageWidget.',
      content: llImageWidgetDtsRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/leaderboard-loading-sizing.js',
      name: 'leaderboard-loading-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: llSizingJsRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/leaderboard-loading-sizing.d.ts',
      name: 'leaderboard-loading-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for leaderboard-loading-sizing.js.',
      content: llSizingDtsRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion presets, progress & sizing buttons.',
      content: llExampleHtmlRaw,
    },
    {
      path: 'leaderboard-loading-3d-widget/assets/leaderboard-loading-badge.jfif',
      name: 'assets/leaderboard-loading-badge.jfif',
      language: 'image',
      description: 'Original 3D Leaderboard holographic badge image asset.',
      assetUrl: LEADERBOARD_LOADING_BADGE_IMAGE_URL,
    },
  ],
};

export const ANSWERED_WORD_PACKAGE: WidgetPackageBundle = {
  id: 'answeredWord',
  folderName: '0-1-answered-word-3d-widget',
  title: '0/1 Answered 3D Word Emblem',
  zipFilename: '0-1-answered-word-3d-widget.zip',
  files: [
    {
      path: '0-1-answered-word-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: awHowToUseTxtRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the 3D 0/1 Answered widget.',
      content: awReadmeRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/0-1-answered-word-3d.js',
      name: '0-1-answered-word-3d.js',
      language: 'javascript',
      description:
        'Living Three.js 3D "0/1 Answered" typography with glowing cyan neon circuits, cosmic nebula & HUD rings.',
      content: aw3dJsRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/0-1-answered-word-3d.d.ts',
      name: '0-1-answered-word-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createAnsweredWord3DWidget.',
      content: aw3dDtsRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/AnsweredWord3DWidget.tsx',
      name: 'AnsweredWord3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting word, motionMode, speed & intensity props.',
      content: awReactWrapperRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/0-1-answered-word-image-widget.js',
      name: '0-1-answered-word-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated image widget using 0-1-answered-word-badge.jfif.',
      content: awImageWidgetRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/0-1-answered-word-image-widget.d.ts',
      name: '0-1-answered-word-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createAnsweredWordImageWidget.',
      content: awImageWidgetDtsRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/0-1-answered-word-sizing.js',
      name: '0-1-answered-word-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: awSizingJsRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/0-1-answered-word-sizing.d.ts',
      name: '0-1-answered-word-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for 0-1-answered-word-sizing.js.',
      content: awSizingDtsRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion presets & sizing buttons.',
      content: awExampleHtmlRaw,
    },
    {
      path: '0-1-answered-word-3d-widget/assets/0-1-answered-word-badge.jfif',
      name: 'assets/0-1-answered-word-badge.jfif',
      language: 'image',
      description: 'Reference 3D metallic badge image asset.',
      assetUrl: ANSWERED_WORD_BADGE_IMAGE_URL,
    },
  ],
};

export const HISTORY_WORD_PACKAGE: WidgetPackageBundle = {
  id: 'historyWord',
  folderName: 'history-word-3d-widget',
  title: 'History 3D Word Emblem',
  zipFilename: 'history-word-3d-widget.zip',
  files: [
    {
      path: 'history-word-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: hwHowToUseTxtRaw,
    },
    {
      path: 'history-word-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the 3D History widget.',
      content: hwReadmeRaw,
    },
    {
      path: 'history-word-3d-widget/history-word-3d.js',
      name: 'history-word-3d.js',
      language: 'javascript',
      description:
        'Living Three.js 3D "History" typography with glowing cyan neon circuits, cosmic nebula & HUD rings.',
      content: hw3dJsRaw,
    },
    {
      path: 'history-word-3d-widget/history-word-3d.d.ts',
      name: 'history-word-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createHistoryWord3DWidget.',
      content: hw3dDtsRaw,
    },
    {
      path: 'history-word-3d-widget/HistoryWord3DWidget.tsx',
      name: 'HistoryWord3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting word, motionMode, speed & intensity props.',
      content: hwReactWrapperRaw,
    },
    {
      path: 'history-word-3d-widget/history-word-image-widget.js',
      name: 'history-word-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated image widget using history-word-badge.jfif.',
      content: hwImageWidgetRaw,
    },
    {
      path: 'history-word-3d-widget/history-word-image-widget.d.ts',
      name: 'history-word-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createHistoryWordImageWidget.',
      content: hwImageWidgetDtsRaw,
    },
    {
      path: 'history-word-3d-widget/history-word-sizing.js',
      name: 'history-word-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: hwSizingJsRaw,
    },
    {
      path: 'history-word-3d-widget/history-word-sizing.d.ts',
      name: 'history-word-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for history-word-sizing.js.',
      content: hwSizingDtsRaw,
    },
    {
      path: 'history-word-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion presets & sizing buttons.',
      content: hwExampleHtmlRaw,
    },
    {
      path: 'history-word-3d-widget/assets/history-word-badge.jfif',
      name: 'assets/history-word-badge.jfif',
      language: 'image',
      description: 'Reference 3D metallic badge image asset.',
      assetUrl: HISTORY_WORD_BADGE_IMAGE_URL,
    },
  ],
};

export const QUESTION_NUMBER_PACKAGE: WidgetPackageBundle = {
  id: 'questionNumber',
  folderName: 'question-number-3d-widget',
  title: 'Question 94054 3D Emblem',
  zipFilename: 'question-number-3d-widget.zip',
  files: [
    {
      path: 'question-number-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: qnHowToUseTxtRaw,
    },
    {
      path: 'question-number-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the 3D Question 94054 widget.',
      content: qnReadmeRaw,
    },
    {
      path: 'question-number-3d-widget/question-number-3d.js',
      name: 'question-number-3d.js',
      language: 'javascript',
      description:
        'Living Three.js 3D typography with glowing cyan neon circuits, cosmic nebula & HUD rings.',
      content: qn3dJsRaw,
    },
    {
      path: 'question-number-3d-widget/question-number-3d.d.ts',
      name: 'question-number-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createQuestionNumber3DWidget.',
      content: qn3dDtsRaw,
    },
    {
      path: 'question-number-3d-widget/QuestionNumber3DWidget.tsx',
      name: 'QuestionNumber3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting title, number, motionMode & speed props.',
      content: qnReactWrapperRaw,
    },
    {
      path: 'question-number-3d-widget/question-number-image-widget.js',
      name: 'question-number-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated image widget using question-number-badge.jfif.',
      content: qnImageWidgetRaw,
    },
    {
      path: 'question-number-3d-widget/question-number-image-widget.d.ts',
      name: 'question-number-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createQuestionNumberImageWidget.',
      content: qnImageWidgetDtsRaw,
    },
    {
      path: 'question-number-3d-widget/question-number-sizing.js',
      name: 'question-number-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: qnSizingJsRaw,
    },
    {
      path: 'question-number-3d-widget/question-number-sizing.d.ts',
      name: 'question-number-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for question-number-sizing.js.',
      content: qnSizingDtsRaw,
    },
    {
      path: 'question-number-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion presets & sizing buttons.',
      content: qnExampleHtmlRaw,
    },
    {
      path: 'question-number-3d-widget/assets/question-number-badge.jfif',
      name: 'assets/question-number-badge.jfif',
      language: 'image',
      description: 'Original 3D Question 94054 image asset.',
      assetUrl: QUESTION_NUMBER_BADGE_IMAGE_URL,
    },
  ],
};

export const ARENA_LOADING_PACKAGE: WidgetPackageBundle = {
  id: 'arenaLoading',
  folderName: 'arena-loading-3d-widget',
  title: 'Arena Loading 3D Emblem',
  zipFilename: 'arena-loading-3d-widget.zip',
  files: [
    {
      path: 'arena-loading-3d-widget/HOW_TO_USE_README.txt',
      name: 'HOW_TO_USE_README.txt',
      language: 'text',
      description: 'Plain-text integration & sizing guide for any app or game.',
      content: alHowToUseTxtRaw,
    },
    {
      path: 'arena-loading-3d-widget/README.md',
      name: 'README.md',
      language: 'markdown',
      description: 'Quick-start integration guide for the 3D Arena Loading widget.',
      content: alReadmeRaw,
    },
    {
      path: 'arena-loading-3d-widget/arena-loading-3d.js',
      name: 'arena-loading-3d.js',
      language: 'javascript',
      description:
        'Living Three.js gyroscopic gold & silver rings with cyan plasma aura & 3D text.',
      content: al3dJsRaw,
    },
    {
      path: 'arena-loading-3d-widget/arena-loading-3d.d.ts',
      name: 'arena-loading-3d.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createArenaLoading3DWidget.',
      content: al3dDtsRaw,
    },
    {
      path: 'arena-loading-3d-widget/ArenaLoading3DWidget.tsx',
      name: 'ArenaLoading3DWidget.tsx',
      language: 'tsx',
      description: 'Drop-in React wrapper accepting text, progress, motionMode & speed props.',
      content: alReactWrapperRaw,
    },
    {
      path: 'arena-loading-3d-widget/arena-loading-image-widget.js',
      name: 'arena-loading-image-widget.js',
      language: 'javascript',
      description:
        'Zero-dependency 2.5D animated loading widget using arena-loading-badge.jfif.',
      content: alImageWidgetRaw,
    },
    {
      path: 'arena-loading-3d-widget/arena-loading-image-widget.d.ts',
      name: 'arena-loading-image-widget.d.ts',
      language: 'typescript',
      description: 'TypeScript declarations for createArenaLoadingImageWidget.',
      content: alImageWidgetDtsRaw,
    },
    {
      path: 'arena-loading-3d-widget/arena-loading-sizing.js',
      name: 'arena-loading-sizing.js',
      language: 'javascript',
      description: 'Dedicated sizing code file for making this 3D smaller or bigger.',
      content: alSizingJsRaw,
    },
    {
      path: 'arena-loading-3d-widget/arena-loading-sizing.d.ts',
      name: 'arena-loading-sizing.d.ts',
      language: 'typescript',
      description: 'TypeScript types for arena-loading-sizing.js.',
      content: alSizingDtsRaw,
    },
    {
      path: 'arena-loading-3d-widget/example.html',
      name: 'example.html',
      language: 'html',
      description: 'Runnable standalone HTML demo with motion presets & sizing buttons.',
      content: alExampleHtmlRaw,
    },
    {
      path: 'arena-loading-3d-widget/assets/arena-loading-badge.jfif',
      name: 'assets/arena-loading-badge.jfif',
      language: 'image',
      description: 'Original 3D Connecting to the Arena image asset.',
      assetUrl: ARENA_LOADING_BADGE_IMAGE_URL,
    },
  ],
};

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
  lostConnection: LOST_CONNECTION_PACKAGE,
  pingMeter: PING_METER_PACKAGE,
  arenaSyncOverlay: ARENA_SYNC_OVERLAY_PACKAGE,
  leaderboardLoading: LEADERBOARD_LOADING_PACKAGE,
  answeredWord: ANSWERED_WORD_PACKAGE,
  historyWord: HISTORY_WORD_PACKAGE,
  questionNumber: QUESTION_NUMBER_PACKAGE,
  arenaIntro: ARENA_INTRO_PACKAGE,
  sgssIntro: SGSS_INTRO_PACKAGE,
  triviaSounds: TRIVIA_SOUNDS_PACKAGE,
  correctSound: CORRECT_SOUND_PACKAGE,
  wrongSound: WRONG_SOUND_PACKAGE,
  arenaLoading: ARENA_LOADING_PACKAGE,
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
  packageId: WidgetPackageId = 'arenaLoading',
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
