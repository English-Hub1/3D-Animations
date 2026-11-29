import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Download,
  Minus,
  Monitor,
  Music2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Smartphone,
  Sparkles,
  Square,
  Upload,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  createVolume3DWidget,
  type Volume3DController,
  type VolumeClickMode,
} from '../volume-3d-widget/volume-3d-control.js';
import {
  createImageVolumeWidget,
  type ImageVolumeController,
} from '../volume-3d-widget/image-volume-widget.js';
import {
  createSgssSongs3DWidget,
  type SgssMotionMode,
  type SgssSongs3DController,
} from '../sgss-songs-3d-widget/sgss-songs-3d.js';
import {
  createSgssSongsImageWidget,
  type SgssImageController,
} from '../sgss-songs-3d-widget/sgss-songs-image-widget.js';
import {
  createSupportDeveloper3DWidget,
  type SupportDeveloper3DController,
  type SupportMotionMode,
} from '../support-developer-3d-widget/support-developer-3d.js';
import {
  createSupportDeveloperImageWidget,
  type SupportImageController,
} from '../support-developer-3d-widget/support-developer-image-widget.js';
import {
  createMusicPulse3DWidget,
  type MusicPulse3DController,
} from '../music-pulse-3d-widget/music-pulse-3d.js';
import {
  createMusicPulseImageWidget,
  type MusicPulseImageController,
} from '../music-pulse-3d-widget/music-pulse-image-widget.js';
import {
  createTriviaResult3DWidget,
  formatTriviaPointsText,
  type TriviaEntranceMotion,
  type TriviaResult3DController,
} from '../trivia-result-3d-widget/trivia-result-3d.js';
import {
  createTriviaResultImageWidget,
  type TriviaResultImageController,
} from '../trivia-result-3d-widget/trivia-result-image-widget.js';
import {
  createTriviaChallenge3DWidget,
  type TriviaChallenge3DController,
  type TriviaChallengeMotionMode,
  type TriviaChallengeSelectEvent,
} from '../trivia-challenge-3d-widget/trivia-challenge-3d.js';
import {
  createTriviaChallengeImageWidget,
  type TriviaChallengeImageController,
} from '../trivia-challenge-3d-widget/trivia-challenge-image-widget.js';
import {
  createTriviaRumbleElite3DWidget,
  type TriviaRumbleElite3DController,
  type TriviaRumbleMotionMode,
} from '../trivia-rumble-elite-3d-widget/trivia-rumble-elite-3d.js';
import {
  createTriviaRumbleEliteImageWidget,
  type TriviaRumbleEliteImageController,
} from '../trivia-rumble-elite-3d-widget/trivia-rumble-elite-image-widget.js';
import {
  createZoomControls3DWidget,
  type ZoomButtonId,
  type ZoomControls3DController,
  type ZoomControlsMotionMode,
} from '../zoom-controls-3d-widget/zoom-controls-3d.js';
import {
  createZoomControlsImageWidget,
  type ZoomControlsImageController,
} from '../zoom-controls-3d-widget/zoom-controls-image-widget.js';
import {
  createArenaLoading3DWidget,
  type ArenaLoading3DController,
  type ArenaLoadingMotionMode,
} from '../arena-loading-3d-widget/arena-loading-3d.js';
import {
  createArenaLoadingImageWidget,
  type ArenaLoadingImageController,
} from '../arena-loading-3d-widget/arena-loading-image-widget.js';
import {
  createQuestionNumber3DWidget,
  type QuestionNumber3DController,
  type QuestionNumberMotionMode,
} from '../question-number-3d-widget/question-number-3d.js';
import {
  createQuestionNumberImageWidget,
  type QuestionNumberImageController,
} from '../question-number-3d-widget/question-number-image-widget.js';
import {
  createHistoryWord3DWidget,
  type HistoryWord3DController,
  type HistoryWordMotionMode,
} from '../history-word-3d-widget/history-word-3d.js';
import {
  createHistoryWordImageWidget,
  type HistoryWordImageController,
} from '../history-word-3d-widget/history-word-image-widget.js';
import {
  createAnsweredWord3DWidget,
  type AnsweredWord3DController,
  type AnsweredWordMotionMode,
} from '../0-1-answered-word-3d-widget/0-1-answered-word-3d.js';
import {
  createAnsweredWordImageWidget,
  type AnsweredWordImageController,
} from '../0-1-answered-word-3d-widget/0-1-answered-word-image-widget.js';
import {
  createLeaderboardLoading3DWidget,
  type LeaderboardLoading3DController,
  type LeaderboardLoadingMotionMode,
} from '../leaderboard-loading-3d-widget/leaderboard-loading-3d.js';
import {
  createLeaderboardLoadingImageWidget,
  type LeaderboardLoadingImageController,
} from '../leaderboard-loading-3d-widget/leaderboard-loading-image-widget.js';
import { PackageDrawer } from './components/PackageDrawer';
import { TriviaSoundsStudio } from './components/TriviaSoundsStudio';
import { SgssIntroVideoStudio } from './components/SgssIntroVideoStudio';
import { ArenaIntroVideoStudio } from './components/ArenaIntroVideoStudio';
import { ArenaSyncOverlayStudio } from './components/ArenaSyncOverlayStudio';
import { LostConnectionOverlayStudio } from './components/LostConnectionOverlayStudio';
import { PingMeterStudio } from './components/PingMeterStudio';
import { ArenaSyncOverlay } from '../arena-sync-overlay/ArenaSyncOverlay';
import type {
  ArenaSyncOverlayMode,
  ArenaSyncOverlayState,
  ArenaSyncReason,
} from '../arena-sync-overlay/arena-sync-overlay.js';
import type {
  LostConnectionOverlayState,
  LostConnectionReason,
} from '../lost-connection-overlay/lost-connection-overlay.js';
import type {
  PingMeterState,
  PingMeterTheme,
} from '../ping-meter-widget/ping-meter.js';
import type { PingMeterPlacement } from '../ping-meter-widget/ping-meter-sizing.js';
import type { SoundPlaybackMode } from '../trivia-response-sounds/trivia-response-sounds.js';
import type { SgssIntroPhase } from '../sgss-intro-video/sgss-intro-video.js';
import type {
  SgssIntroFitMode,
  SgssIntroVideoFormat,
} from '../sgss-intro-video/sgss-intro-sizing.js';
import type { ArenaIntroPhase } from '../arena-intro-video/arena-intro-video.js';
import type {
  ArenaIntroFitMode,
  ArenaIntroVideoFormat,
} from '../arena-intro-video/arena-intro-sizing.js';
import {
  ANSWERED_WORD_BADGE_IMAGE_URL,
  ARENA_INTRO_MP4_URL,
  ARENA_INTRO_POSTER_URL,
  ARENA_INTRO_WEBM_URL,
  ARENA_LOADING_BADGE_IMAGE_URL,
  downloadWidgetFolderZip,
  HISTORY_WORD_BADGE_IMAGE_URL,
  LEADERBOARD_LOADING_BADGE_IMAGE_URL,
  MUSIC_BADGE_IMAGE_URL,
  QUESTION_NUMBER_BADGE_IMAGE_URL,
  SGSS_BADGE_IMAGE_URL,
  SUPPORT_BADGE_IMAGE_URL,
  TRIVIA_CHALLENGE_BADGE_IMAGE_URL,
  TRIVIA_RUMBLE_BADGE_IMAGE_URL,
  VOLUME_BADGE_IMAGE_URL,
  ZOOM_CONTROLS_BADGE_IMAGE_URL,
  type WidgetPackageId,
} from './utils/exportWidgetZip';

type ViewMode = '3d' | 'image';

const ZONE_LABELS: Record<string, string> = {
  'speaker-up': 'Main Speaker · Click to increase (+10%)',
  'speaker-down': 'Small Speaker · Click to reduce (-10%)',
  'arc-1': 'Inner Wave Arc · Click for 35%',
  'arc-2': 'Middle Wave Arc · Click for 70%',
  'arc-3': 'Outer Wave Arc · Click for 100%',
  plate: 'Base Plate · Left reduces (-10%) · Right increases (+10%)',
  bezel: 'Metallic Bezel · Left reduces (-10%) · Right increases (+10%)',
};

const SUPPORT_MOTIONS: { id: SupportMotionMode; label: string }[] = [
  { id: 'wave', label: 'Wave' },
  { id: 'heartbeat', label: 'Heartbeat' },
  { id: 'hover', label: 'Hover' },
  { id: 'ripple', label: 'Ripple' },
  { id: 'bounce', label: 'Bounce' },
  { id: 'shimmer', label: 'Shimmer' },
  { id: 'tilt', label: 'Tilt' },
  { id: 'auto', label: 'Auto Cycle' },
];

const TRIVIA_MOTIONS: { id: TriviaEntranceMotion; label: string }[] = [
  { id: 'popOut', label: 'Pop Out' },
  { id: 'zoomOut', label: 'Zoom Out' },
  { id: 'flipIn', label: 'Flip In' },
  { id: 'dropBounce', label: 'Drop Bounce' },
];

const CHALLENGE_MOTIONS: { id: TriviaChallengeMotionMode; label: string }[] = [
  { id: 'float', label: 'Float' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'tilt', label: 'Tilt' },
];

const RUMBLE_MOTIONS: { id: TriviaRumbleMotionMode; label: string }[] = [
  { id: 'blaze', label: 'Blaze' },
  { id: 'rumble', label: 'Rumble' },
  { id: 'wave', label: 'Wave' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'tilt', label: 'Tilt' },
];

const ZOOM_MOTIONS: { id: ZoomControlsMotionMode; label: string }[] = [
  { id: 'float', label: 'Float' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'tilt', label: 'Tilt' },
];

const ARENA_LOADING_MOTIONS: { id: ArenaLoadingMotionMode; label: string }[] = [
  { id: 'gyro', label: 'Gyro' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'warp', label: 'Warp' },
  { id: 'tilt', label: 'Tilt' },
];

const QUESTION_MOTIONS: { id: QuestionNumberMotionMode; label: string }[] = [
  { id: 'nebula', label: 'Nebula' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'wave', label: 'Wave' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'tilt', label: 'Tilt' },
];

const HISTORY_MOTIONS: { id: HistoryWordMotionMode; label: string }[] = [
  { id: 'nebula', label: 'Nebula' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'wave', label: 'Wave' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'tilt', label: 'Tilt' },
];

const ANSWERED_MOTIONS: { id: AnsweredWordMotionMode; label: string }[] = [
  { id: 'nebula', label: 'Nebula' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'wave', label: 'Wave' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'tilt', label: 'Tilt' },
];

const LEADERBOARD_MOTIONS: { id: LeaderboardLoadingMotionMode; label: string }[] = [
  { id: 'stream', label: 'Stream' },
  { id: 'scan', label: 'Scan' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'tilt', label: 'Tilt' },
];

export default function App() {
  const [activeWidget, setActiveWidget] = useState<WidgetPackageId>('pingMeter');
  const [viewMode, setViewMode] = useState<ViewMode>('3d');

  // Live root app boot & sync state (powers root ArenaSyncOverlay)
  const [rootAppReady, setRootAppReady] = useState<boolean>(false);

  // Ping HUD Badge Widget state
  const [pingScale, setPingScale] = useState<number>(1.0);
  const [pingTheme, setPingTheme] = useState<PingMeterTheme>('dark');
  const [pingTransparent, setPingTransparent] = useState<boolean>(false);
  const [pingBgOpacity, setPingBgOpacity] = useState<number>(0.94);
  const [pingPlacement, setPingPlacement] = useState<PingMeterPlacement>('inline');
  const [pingLabel, setPingLabel] = useState<string>('Arena Server');
  const [pingSimulatedMs, setPingSimulatedMs] = useState<number | 'offline' | null>(null);
  const [pingLiveState, setPingLiveState] = useState<PingMeterState | null>(null);

  // Lost Connection Overlay Studio state (Fullscreen-only, silent, transparent-capable)
  const [lostConnDevice, setLostConnDevice] = useState<'desktop' | 'phone'>('desktop');
  const [lostConnScale, setLostConnScale] = useState<number>(1.0);
  const [lostConnTransparent, setLostConnTransparent] = useState<boolean>(true);
  const [lostConnBgOpacity, setLostConnBgOpacity] = useState<number>(0.94);
  const [lostConnSimulatedState, setLostConnSimulatedState] = useState<
    LostConnectionReason | 'online' | null
  >('offline');
  const [lostConnLiveState, setLostConnLiveState] =
    useState<LostConnectionOverlayState | null>(null);

  // Arena Sync & Connection Overlay Studio state
  const [syncOverlayMode, setSyncOverlayMode] = useState<ArenaSyncOverlayMode>('overlay');
  const [syncOverlayDevice, setSyncOverlayDevice] = useState<'desktop' | 'phone'>('desktop');
  const [syncOverlayMuted, setSyncOverlayMuted] = useState<boolean>(true);
  const [syncSimulatedState, setSyncSimulatedState] = useState<
    ArenaSyncReason | 'online' | null
  >('syncing');
  const [syncCustomTitle, setSyncCustomTitle] = useState<string>('Background Sync in Progress');
  const [syncCustomMessage, setSyncCustomMessage] = useState<string>(
    'Synchronizing arena questions and player rankings...',
  );
  const [syncLiveState, setSyncLiveState] = useState<ArenaSyncOverlayState | null>(null);

  // Merged Arena Intro Video state
  const [arenaIntroFormat, setArenaIntroFormat] =
    useState<ArenaIntroVideoFormat>('desktop-compact');
  const [arenaIntroFitMode, setArenaIntroFitMode] = useState<ArenaIntroFitMode>('cover');
  const [arenaIntroScale, setArenaIntroScale] = useState<number>(1.0);
  const [arenaIntroMuted, setArenaIntroMuted] = useState<boolean>(true);
  const [arenaIntroLoop, setArenaIntroLoop] = useState<boolean>(true);
  const [arenaIntroSpeed, setArenaIntroSpeed] = useState<number>(1.0);
  const [arenaIntroPaused, setArenaIntroPaused] = useState<boolean>(false);
  const [arenaIntroTime, setArenaIntroTime] = useState<number>(0);
  const [arenaIntroDuration, setArenaIntroDuration] = useState<number>(6.5);
  const [arenaIntroPhase, setArenaIntroPhase] = useState<ArenaIntroPhase>('rumble-popup');
  const [arenaIntroPlayToken, setArenaIntroPlayToken] = useState<number>(0);
  const [arenaIntroPauseToken, setArenaIntroPauseToken] = useState<number>(0);
  const [arenaIntroRestartToken, setArenaIntroRestartToken] = useState<number>(0);
  const [arenaIntroSeekSec, setArenaIntroSeekSec] = useState<number | null>(null);

  // SGSS Intro Video state
  const [introFormat, setIntroFormat] = useState<SgssIntroVideoFormat>('desktop-compact');
  const [introFitMode, setIntroFitMode] = useState<SgssIntroFitMode>('cover');
  const [introScale, setIntroScale] = useState<number>(1.0);
  const [introMuted, setIntroMuted] = useState<boolean>(true);
  const [introLoop, setIntroLoop] = useState<boolean>(true);
  const [introSpeed, setIntroSpeed] = useState<number>(1.0);
  const [introPaused, setIntroPaused] = useState<boolean>(false);
  const [introTime, setIntroTime] = useState<number>(0);
  const [introDuration, setIntroDuration] = useState<number>(6.0);
  const [introPhase, setIntroPhase] = useState<SgssIntroPhase>('studio-wide');
  const [introPlayToken, setIntroPlayToken] = useState<number>(0);
  const [introPauseToken, setIntroPauseToken] = useState<number>(0);
  const [introRestartToken, setIntroRestartToken] = useState<number>(0);
  const [introSeekSec, setIntroSeekSec] = useState<number | null>(null);

  // Trivia Response Sounds state
  const [soundPlaybackMode, setSoundPlaybackMode] = useState<SoundPlaybackMode>('auto');
  const [activeSoundKind, setActiveSoundKind] = useState<'correct' | 'wrong' | null>(null);
  const [soundPlayToken, setSoundPlayToken] = useState<number>(0);
  const [soundPlayKindReq, setSoundPlayKindReq] = useState<'correct' | 'wrong' | null>(null);
  const [soundStopToken, setSoundStopToken] = useState<number>(0);

  // Volume 3D state
  const [volume, setVolume] = useState<number>(75);
  const [clickMode, setClickMode] = useState<VolumeClickMode>('smart');
  const [testAudioPlaying, setTestAudioPlaying] = useState<boolean>(false);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  // SGSS SONGS 3D state
  const [sgssMotionMode, setSgssMotionMode] = useState<SgssMotionMode>('wave');
  const [sgssSpeed, setSgssSpeed] = useState<number>(1.0);
  const [groovePlaying, setGroovePlaying] = useState<boolean>(false);
  const [lastSgssLetter, setLastSgssLetter] = useState<string | null>(null);

  // Support Developer 3D state
  const [supportMotion, setSupportMotion] = useState<SupportMotionMode>('wave');
  const [supportAutoSubMode, setSupportAutoSubMode] = useState<SupportMotionMode>('wave');
  const [supportSpeed, setSupportSpeed] = useState<number>(1.0);
  const [supportIntensity, setSupportIntensity] = useState<number>(1.0);
  const [lastSupportLetter, setLastSupportLetter] = useState<string | null>(null);

  // Music Pulse 3D state
  const [musicDemoPlaying, setMusicDemoPlaying] = useState<boolean>(false);
  const [musicBaseSpeed, setMusicBaseSpeed] = useState<number>(1.0);
  const [musicSensitivity, setMusicSensitivity] = useState<number>(1.2);
  const [manualLoudness, setManualLoudness] = useState<number | null>(null);
  const [liveLoudness, setLiveLoudness] = useState<number>(0);
  const [liveSpeedMult, setLiveSpeedMult] = useState<number>(0.28);
  const [uploadedSongUrl, setUploadedSongUrl] = useState<string | null>(null);
  const [uploadedSongName, setUploadedSongName] = useState<string | null>(null);

  // Trivia Result 3D state
  const [triviaIsCorrect, setTriviaIsCorrect] = useState<boolean>(true);
  const [triviaPoints, setTriviaPoints] = useState<string>('150');
  const [triviaRightAnswer, setTriviaRightAnswer] = useState<string>('Jupiter');
  const [triviaMotion, setTriviaMotion] = useState<TriviaEntranceMotion>('popOut');
  const [triviaSpeed, setTriviaSpeed] = useState<number>(1.0);

  // Trivia Challenge 3D Monitor state
  const [challengeMotion, setChallengeMotion] = useState<TriviaChallengeMotionMode>('float');
  const [challengeSpeed, setChallengeSpeed] = useState<number>(1.0);
  const [challengeIntensity, setChallengeIntensity] = useState<number>(1.0);
  const [challengeScale, setChallengeScale] = useState<number>(1.0);
  const [lastChallengePick, setLastChallengePick] = useState<TriviaChallengeSelectEvent | null>(
    null,
  );

  // TRIVIA RUMBLE ELITE 3D state
  const [rumbleMotion, setRumbleMotion] = useState<TriviaRumbleMotionMode>('blaze');
  const [rumbleSpeed, setRumbleSpeed] = useState<number>(1.0);
  const [rumbleIntensity, setRumbleIntensity] = useState<number>(1.0);
  const [rumbleScale, setRumbleScale] = useState<number>(1.0);
  const [lastRumbleChar, setLastRumbleChar] = useState<string | null>(null);

  // Zoom Controls 3D state
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [zoomMotion, setZoomMotion] = useState<ZoomControlsMotionMode>('float');
  const [zoomSpeed, setZoomSpeed] = useState<number>(1.0);
  const [zoomIntensity, setZoomIntensity] = useState<number>(1.0);
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [hoveredZoomBtn, setHoveredZoomBtn] = useState<ZoomButtonId | null>(null);

  // Arena Loading 3D state
  const [arenaText, setArenaText] = useState<string>('Connecting to the Arena');
  const [arenaMotion, setArenaMotion] = useState<ArenaLoadingMotionMode>('gyro');
  const [arenaSpeed, setArenaSpeed] = useState<number>(1.0);
  const [arenaIntensity, setArenaIntensity] = useState<number>(1.0);
  const [arenaScale, setArenaScale] = useState<number>(1.0);
  const [arenaShowProgress, setArenaShowProgress] = useState<boolean>(false);
  const [arenaProgress, setArenaProgress] = useState<number>(64);

  // Question 94054 3D state
  const [questionTitle, setQuestionTitle] = useState<string>('Question');
  const [questionNumberText, setQuestionNumberText] = useState<string>('94054');
  const [questionMotion, setQuestionMotion] = useState<QuestionNumberMotionMode>('nebula');
  const [questionSpeed, setQuestionSpeed] = useState<number>(1.0);
  const [questionIntensity, setQuestionIntensity] = useState<number>(1.0);
  const [questionScale, setQuestionScale] = useState<number>(1.0);
  const [lastQuestionChar, setLastQuestionChar] = useState<string | null>(null);

  // History Word 3D state
  const [historyWordText, setHistoryWordText] = useState<string>('History');
  const [historyMotion, setHistoryMotion] = useState<HistoryWordMotionMode>('nebula');
  const [historySpeed, setHistorySpeed] = useState<number>(1.0);
  const [historyIntensity, setHistoryIntensity] = useState<number>(1.0);
  const [historyScale, setHistoryScale] = useState<number>(1.0);
  const [lastHistoryChar, setLastHistoryChar] = useState<string | null>(null);

  // 0/1 Answered 3D state
  const [answeredWordText, setAnsweredWordText] = useState<string>('0/1 Answered');
  const [answeredMotion, setAnsweredMotion] = useState<AnsweredWordMotionMode>('nebula');
  const [answeredSpeed, setAnsweredSpeed] = useState<number>(1.0);
  const [answeredIntensity, setAnsweredIntensity] = useState<number>(1.0);
  const [answeredScale, setAnsweredScale] = useState<number>(1.0);
  const [lastAnsweredChar, setLastAnsweredChar] = useState<string | null>(null);

  // Leaderboard Loading 3D state
  const [leaderboardLiveLabel, setLeaderboardLiveLabel] = useState<string>('1 live');
  const [leaderboardScrollRatio, setLeaderboardScrollRatio] = useState<number>(0.42);
  const [leaderboardShowProgress, setLeaderboardShowProgress] = useState<boolean>(false);
  const [leaderboardProgress, setLeaderboardProgress] = useState<number>(64);
  const [leaderboardMotion, setLeaderboardMotion] =
    useState<LeaderboardLoadingMotionMode>('stream');
  const [leaderboardSpeed, setLeaderboardSpeed] = useState<number>(1.0);
  const [leaderboardIntensity, setLeaderboardIntensity] = useState<number>(1.0);
  const [leaderboardScale, setLeaderboardScale] = useState<number>(1.0);
  const [leaderboardDevice, setLeaderboardDevice] = useState<'desktop-full' | 'phone-portrait'>(
    'desktop-full',
  );

  // Shared UI state
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [packageOpen, setPackageOpen] = useState<boolean>(false);
  const [packageDrawerTarget, setPackageDrawerTarget] =
    useState<WidgetPackageId>('leaderboardLoading');
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const imageMountRef = useRef<HTMLDivElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const leaderboardWidgetRef = useRef<LeaderboardLoading3DController | null>(null);
  const leaderboardImageRef = useRef<LeaderboardLoadingImageController | null>(null);
  const answeredWidgetRef = useRef<AnsweredWord3DController | null>(null);
  const answeredImageRef = useRef<AnsweredWordImageController | null>(null);
  const historyWidgetRef = useRef<HistoryWord3DController | null>(null);
  const historyImageRef = useRef<HistoryWordImageController | null>(null);
  const questionWidgetRef = useRef<QuestionNumber3DController | null>(null);
  const questionImageRef = useRef<QuestionNumberImageController | null>(null);
  const volumeWidgetRef = useRef<Volume3DController | null>(null);
  const volumeImageRef = useRef<ImageVolumeController | null>(null);
  const sgssWidgetRef = useRef<SgssSongs3DController | null>(null);
  const sgssImageRef = useRef<SgssImageController | null>(null);
  const supportWidgetRef = useRef<SupportDeveloper3DController | null>(null);
  const supportImageRef = useRef<SupportImageController | null>(null);
  const musicWidgetRef = useRef<MusicPulse3DController | null>(null);
  const musicImageRef = useRef<MusicPulseImageController | null>(null);
  const triviaWidgetRef = useRef<TriviaResult3DController | null>(null);
  const triviaImageRef = useRef<TriviaResultImageController | null>(null);
  const challengeWidgetRef = useRef<TriviaChallenge3DController | null>(null);
  const challengeImageRef = useRef<TriviaChallengeImageController | null>(null);
  const rumbleWidgetRef = useRef<TriviaRumbleElite3DController | null>(null);
  const rumbleImageRef = useRef<TriviaRumbleEliteImageController | null>(null);
  const zoomWidgetRef = useRef<ZoomControls3DController | null>(null);
  const zoomImageRef = useRef<ZoomControlsImageController | null>(null);
  const arenaWidgetRef = useRef<ArenaLoading3DController | null>(null);
  const arenaImageRef = useRef<ArenaLoadingImageController | null>(null);

  const volumeRef = useRef(volume);
  volumeRef.current = volume;
  const zoomLevelRef = useRef(zoomLevel);
  zoomLevelRef.current = zoomLevel;

  const isDarkTheme =
    (activeWidget === 'pingMeter' && pingTheme === 'dark') ||
    activeWidget === 'lostConnection' ||
    activeWidget === 'arenaSyncOverlay' ||
    activeWidget === 'leaderboardLoading' ||
    activeWidget === 'answeredWord' ||
    activeWidget === 'historyWord' ||
    activeWidget === 'questionNumber' ||
    activeWidget === 'arenaIntro' ||
    activeWidget === 'sgssIntro' ||
    activeWidget === 'triviaSounds' ||
    activeWidget === 'correctSound' ||
    activeWidget === 'wrongSound' ||
    activeWidget === 'arenaLoading' ||
    activeWidget === 'triviaRumble' ||
    activeWidget === 'triviaChallenge' ||
    activeWidget === 'music' ||
    activeWidget === 'trivia';

  // Mark root app ready once fonts & initial startup settle
  useEffect(() => {
    let cancelled = false;
    const readyPromise =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();
    readyPromise.finally(() => {
      if (!cancelled) {
        setRootAppReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Mount Three.js 3D Widget for the active subject
  useEffect(() => {
    if (
      viewMode !== '3d' ||
      activeWidget === 'lostConnection' ||
      activeWidget === 'pingMeter' ||
      activeWidget === 'arenaSyncOverlay' ||
      activeWidget === 'triviaSounds' ||
      activeWidget === 'sgssIntro' ||
      activeWidget === 'arenaIntro'
    )
      return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    setContextLost(false);

    if (activeWidget === 'leaderboardLoading') {
      const llController = createLeaderboardLoading3DWidget(mount, {
        liveLabel: leaderboardLiveLabel,
        progress: leaderboardShowProgress ? leaderboardProgress : null,
        motionMode: leaderboardMotion,
        speed: leaderboardSpeed,
        intensity: leaderboardIntensity,
        background: '#050812',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onScrollChange: ({ ratio }) => setLeaderboardScrollRatio(ratio),
        onContextLost: (lost) => setContextLost(lost),
      });
      leaderboardWidgetRef.current = llController;

      return () => {
        llController.destroy();
        leaderboardWidgetRef.current = null;
      };
    }

    if (activeWidget === 'answeredWord') {
      const awController = createAnsweredWord3DWidget(mount, {
        word: answeredWordText,
        motionMode: answeredMotion,
        speed: answeredSpeed,
        intensity: answeredIntensity,
        background: '#050812',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onCharClick: (ch) => setLastAnsweredChar(ch),
        onContextLost: (lost) => setContextLost(lost),
      });
      answeredWidgetRef.current = awController;

      return () => {
        awController.destroy();
        answeredWidgetRef.current = null;
        setLastAnsweredChar(null);
      };
    }

    if (activeWidget === 'historyWord') {
      const hController = createHistoryWord3DWidget(mount, {
        word: historyWordText,
        motionMode: historyMotion,
        speed: historySpeed,
        intensity: historyIntensity,
        background: '#050812',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onCharClick: (ch) => setLastHistoryChar(ch),
        onContextLost: (lost) => setContextLost(lost),
      });
      historyWidgetRef.current = hController;

      return () => {
        hController.destroy();
        historyWidgetRef.current = null;
        setLastHistoryChar(null);
      };
    }

    if (activeWidget === 'questionNumber') {
      const qController = createQuestionNumber3DWidget(mount, {
        title: questionTitle,
        number: questionNumberText,
        motionMode: questionMotion,
        speed: questionSpeed,
        intensity: questionIntensity,
        background: '#050812',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onCharClick: (ch) => setLastQuestionChar(ch),
        onContextLost: (lost) => setContextLost(lost),
      });
      questionWidgetRef.current = qController;

      return () => {
        qController.destroy();
        questionWidgetRef.current = null;
        setLastQuestionChar(null);
      };
    }

    if (activeWidget === 'arenaLoading') {
      const aController = createArenaLoading3DWidget(mount, {
        text: arenaText,
        progress: arenaShowProgress ? arenaProgress : null,
        motionMode: arenaMotion,
        speed: arenaSpeed,
        intensity: arenaIntensity,
        background: '#060911',
        showStudioFloor: true,
        showText: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onContextLost: (lost) => setContextLost(lost),
      });
      arenaWidgetRef.current = aController;

      return () => {
        aController.destroy();
        arenaWidgetRef.current = null;
      };
    }

    if (activeWidget === 'zoomControls') {
      const zController = createZoomControls3DWidget(mount, {
        initialZoom: zoomLevelRef.current,
        minZoom: 50,
        maxZoom: 200,
        step: 15,
        motionMode: zoomMotion,
        speed: zoomSpeed,
        intensity: zoomIntensity,
        background: '#dde1e8',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onChange: (pct) => setZoomLevel(pct),
        onHoverButton: (btn) => setHoveredZoomBtn(btn),
        onContextLost: (lost) => setContextLost(lost),
      });
      zoomWidgetRef.current = zController;

      return () => {
        zController.destroy();
        zoomWidgetRef.current = null;
        setHoveredZoomBtn(null);
      };
    }

    if (activeWidget === 'volume') {
      const controller = createVolume3DWidget(mount, {
        initialVolume: volumeRef.current,
        step: 10,
        clickMode,
        background: '#d7dce3',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        onChange: (pct) => setVolume(pct),
        onHoverZone: (zone) => setHoveredZone(zone),
        onContextLost: (lost) => setContextLost(lost),
      });
      volumeWidgetRef.current = controller;

      return () => {
        controller.destroy();
        volumeWidgetRef.current = null;
        setHoveredZone(null);
      };
    }

    if (activeWidget === 'sgss') {
      const sgssController = createSgssSongs3DWidget(mount, {
        motionMode: sgssMotionMode,
        speed: sgssSpeed,
        background: '#d7dce3',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onLetterClick: (ch) => setLastSgssLetter(ch),
        onContextLost: (lost) => setContextLost(lost),
      });
      sgssWidgetRef.current = sgssController;

      return () => {
        sgssController.destroy();
        sgssWidgetRef.current = null;
        setLastSgssLetter(null);
      };
    }

    if (activeWidget === 'support') {
      const supController = createSupportDeveloper3DWidget(mount, {
        motionMode: supportMotion,
        speed: supportSpeed,
        intensity: supportIntensity,
        background: '#d7dce3',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onLetterClick: (ch) => setLastSupportLetter(ch),
        onMotionChange: (sub) => setSupportAutoSubMode(sub),
        onContextLost: (lost) => setContextLost(lost),
      });
      supportWidgetRef.current = supController;

      return () => {
        supController.destroy();
        supportWidgetRef.current = null;
        setLastSupportLetter(null);
      };
    }

    if (activeWidget === 'triviaRumble') {
      const rumbleController = createTriviaRumbleElite3DWidget(mount, {
        motionMode: rumbleMotion,
        speed: rumbleSpeed,
        intensity: rumbleIntensity,
        background: '#05070e',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onLetterClick: (ch) => setLastRumbleChar(ch),
        onContextLost: (lost) => setContextLost(lost),
      });
      rumbleWidgetRef.current = rumbleController;

      return () => {
        rumbleController.destroy();
        rumbleWidgetRef.current = null;
        setLastRumbleChar(null);
      };
    }

    if (activeWidget === 'triviaChallenge') {
      const challengeController = createTriviaChallenge3DWidget(mount, {
        motionMode: challengeMotion,
        speed: challengeSpeed,
        intensity: challengeIntensity,
        background: '#0b0e14',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onSelectOption: (ev) => setLastChallengePick(ev),
        onContextLost: (lost) => setContextLost(lost),
      });
      challengeWidgetRef.current = challengeController;

      return () => {
        challengeController.destroy();
        challengeWidgetRef.current = null;
        setLastChallengePick(null);
      };
    }

    if (activeWidget === 'trivia') {
      const triviaController = createTriviaResult3DWidget(mount, {
        isCorrect: triviaIsCorrect,
        points: triviaPoints,
        pointsLabel: 'Points',
        correctAnswer: triviaRightAnswer,
        entranceMotion: triviaMotion,
        speed: triviaSpeed,
        background: '#0d111a',
        showStudioFloor: true,
        enableOrbit: true,
        enableSoundFeedback: true,
        masterVolume: volumeRef.current,
        onContextLost: (lost) => setContextLost(lost),
      });
      triviaWidgetRef.current = triviaController;

      return () => {
        triviaController.destroy();
        triviaWidgetRef.current = null;
      };
    }

    // Music Pulse 3D
    const musicController = createMusicPulse3DWidget(mount, {
      baseSpeed: musicBaseSpeed,
      loudnessSensitivity: musicSensitivity,
      background: '#0b0e14',
      showStudioFloor: true,
      enableOrbit: true,
      enableSoundFeedback: true,
      masterVolume: volumeRef.current,
      onLoudness: (loudness, speedMult) => {
        setLiveLoudness(loudness);
        setLiveSpeedMult(speedMult);
      },
      onContextLost: (lost) => setContextLost(lost),
    });
    musicWidgetRef.current = musicController;
    if (manualLoudness !== null) {
      musicController.setLoudness(manualLoudness);
    }

    return () => {
      musicController.destroy();
      musicWidgetRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWidget, viewMode]);

  // Mount 2.5D Interactive Image Widget for the active subject
  useEffect(() => {
    if (
      viewMode !== 'image' ||
      activeWidget === 'lostConnection' ||
      activeWidget === 'pingMeter' ||
      activeWidget === 'arenaSyncOverlay' ||
      activeWidget === 'triviaSounds' ||
      activeWidget === 'sgssIntro' ||
      activeWidget === 'arenaIntro'
    )
      return;
    const mount = imageMountRef.current;
    if (!mount) return;

    if (activeWidget === 'leaderboardLoading') {
      const llImgCtrl = createLeaderboardLoadingImageWidget(mount, {
        imageSrc: LEADERBOARD_LOADING_BADGE_IMAGE_URL,
        loadingText: '',
        progress: leaderboardShowProgress ? leaderboardProgress : null,
        motionMode: leaderboardMotion,
        speed: leaderboardSpeed,
        intensity: leaderboardIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      leaderboardImageRef.current = llImgCtrl;
      return () => {
        llImgCtrl.destroy();
        leaderboardImageRef.current = null;
      };
    }

    if (activeWidget === 'answeredWord') {
      const awImgCtrl = createAnsweredWordImageWidget(mount, {
        imageSrc: ANSWERED_WORD_BADGE_IMAGE_URL,
        motionMode: answeredMotion,
        speed: answeredSpeed,
        intensity: answeredIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      answeredImageRef.current = awImgCtrl;
      return () => {
        awImgCtrl.destroy();
        answeredImageRef.current = null;
      };
    }

    if (activeWidget === 'historyWord') {
      const hImgCtrl = createHistoryWordImageWidget(mount, {
        imageSrc: HISTORY_WORD_BADGE_IMAGE_URL,
        motionMode: historyMotion,
        speed: historySpeed,
        intensity: historyIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      historyImageRef.current = hImgCtrl;
      return () => {
        hImgCtrl.destroy();
        historyImageRef.current = null;
      };
    }

    if (activeWidget === 'questionNumber') {
      const qImgCtrl = createQuestionNumberImageWidget(mount, {
        imageSrc: QUESTION_NUMBER_BADGE_IMAGE_URL,
        motionMode: questionMotion,
        speed: questionSpeed,
        intensity: questionIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      questionImageRef.current = qImgCtrl;
      return () => {
        qImgCtrl.destroy();
        questionImageRef.current = null;
      };
    }

    if (activeWidget === 'arenaLoading') {
      const aImgCtrl = createArenaLoadingImageWidget(mount, {
        imageSrc: ARENA_LOADING_BADGE_IMAGE_URL,
        text: arenaText,
        progress: arenaShowProgress ? arenaProgress : null,
        motionMode: arenaMotion,
        speed: arenaSpeed,
        intensity: arenaIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      arenaImageRef.current = aImgCtrl;
      return () => {
        aImgCtrl.destroy();
        arenaImageRef.current = null;
      };
    }

    if (activeWidget === 'zoomControls') {
      const zImgCtrl = createZoomControlsImageWidget(mount, {
        imageSrc: ZOOM_CONTROLS_BADGE_IMAGE_URL,
        initialZoom: zoomLevelRef.current,
        minZoom: 50,
        maxZoom: 200,
        step: 15,
        motionMode: zoomMotion,
        speed: zoomSpeed,
        intensity: zoomIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
        onChange: (pct) => setZoomLevel(pct),
      });
      zoomImageRef.current = zImgCtrl;
      return () => {
        zImgCtrl.destroy();
        zoomImageRef.current = null;
      };
    }

    if (activeWidget === 'volume') {
      const ctrl = createImageVolumeWidget(mount, {
        imageSrc: VOLUME_BADGE_IMAGE_URL,
        initialVolume: volumeRef.current,
        step: 10,
        enableSoundFeedback: true,
        onChange: (pct) => setVolume(pct),
      });
      volumeImageRef.current = ctrl;
      return () => {
        ctrl.destroy();
        volumeImageRef.current = null;
      };
    }

    if (activeWidget === 'sgss') {
      const sgssImgCtrl = createSgssSongsImageWidget(mount, {
        imageSrc: SGSS_BADGE_IMAGE_URL,
        speed: sgssSpeed,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      sgssImageRef.current = sgssImgCtrl;
      return () => {
        sgssImgCtrl.destroy();
        sgssImageRef.current = null;
      };
    }

    if (activeWidget === 'support') {
      const supImgCtrl = createSupportDeveloperImageWidget(mount, {
        imageSrc: SUPPORT_BADGE_IMAGE_URL,
        motionMode: supportMotion,
        speed: supportSpeed,
        intensity: supportIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      supportImageRef.current = supImgCtrl;
      return () => {
        supImgCtrl.destroy();
        supportImageRef.current = null;
      };
    }

    if (activeWidget === 'triviaRumble') {
      const rImgCtrl = createTriviaRumbleEliteImageWidget(mount, {
        imageSrc: TRIVIA_RUMBLE_BADGE_IMAGE_URL,
        motionMode: rumbleMotion,
        speed: rumbleSpeed,
        intensity: rumbleIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      rumbleImageRef.current = rImgCtrl;
      return () => {
        rImgCtrl.destroy();
        rumbleImageRef.current = null;
      };
    }

    if (activeWidget === 'triviaChallenge') {
      const chImgCtrl = createTriviaChallengeImageWidget(mount, {
        imageSrc: TRIVIA_CHALLENGE_BADGE_IMAGE_URL,
        motionMode: challengeMotion,
        speed: challengeSpeed,
        intensity: challengeIntensity,
        masterVolume: volumeRef.current,
        enableSoundFeedback: true,
      });
      challengeImageRef.current = chImgCtrl;
      return () => {
        chImgCtrl.destroy();
        challengeImageRef.current = null;
      };
    }

    if (activeWidget === 'trivia') {
      const triImgCtrl = createTriviaResultImageWidget(mount, {
        isCorrect: triviaIsCorrect,
        points: triviaPoints,
        pointsLabel: 'Points',
        correctAnswer: triviaRightAnswer,
        entranceMotion: triviaMotion,
        speed: triviaSpeed,
      });
      triviaImageRef.current = triImgCtrl;
      return () => {
        triImgCtrl.destroy();
        triviaImageRef.current = null;
      };
    }

    const musImgCtrl = createMusicPulseImageWidget(mount, {
      imageSrc: MUSIC_BADGE_IMAGE_URL,
      baseSpeed: musicBaseSpeed,
      loudnessSensitivity: musicSensitivity,
      onLoudness: (loudness, speedMult) => {
        setLiveLoudness(loudness);
        setLiveSpeedMult(speedMult);
      },
    });
    musicImageRef.current = musImgCtrl;
    if (manualLoudness !== null) {
      musImgCtrl.setLoudness(manualLoudness);
    }
    return () => {
      musImgCtrl.destroy();
      musicImageRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWidget, viewMode]);

  // Sync live parameters
  useEffect(() => {
    volumeWidgetRef.current?.setClickMode(clickMode);
  }, [clickMode]);

  useEffect(() => {
    volumeWidgetRef.current?.setTestLoopPlaying(testAudioPlaying);
  }, [testAudioPlaying]);

  useEffect(() => {
    sgssWidgetRef.current?.setMotionMode(sgssMotionMode);
  }, [sgssMotionMode]);

  useEffect(() => {
    sgssWidgetRef.current?.setSpeed(sgssSpeed);
    sgssImageRef.current?.setSpeed(sgssSpeed);
  }, [sgssSpeed]);

  useEffect(() => {
    sgssWidgetRef.current?.setGroovePlaying(groovePlaying);
  }, [groovePlaying]);

  useEffect(() => {
    supportWidgetRef.current?.setMotionMode(supportMotion);
    supportImageRef.current?.setMotionMode(supportMotion);
  }, [supportMotion]);

  useEffect(() => {
    supportWidgetRef.current?.setSpeed(supportSpeed);
    supportImageRef.current?.setSpeed(supportSpeed);
  }, [supportSpeed]);

  useEffect(() => {
    supportWidgetRef.current?.setIntensity(supportIntensity);
    supportImageRef.current?.setIntensity(supportIntensity);
  }, [supportIntensity]);

  useEffect(() => {
    musicWidgetRef.current?.setDemoSongPlaying(musicDemoPlaying);
  }, [musicDemoPlaying]);

  useEffect(() => {
    musicWidgetRef.current?.setBaseSpeed(musicBaseSpeed);
    musicImageRef.current?.setBaseSpeed(musicBaseSpeed);
  }, [musicBaseSpeed]);

  useEffect(() => {
    musicWidgetRef.current?.setSensitivity(musicSensitivity);
    musicImageRef.current?.setSensitivity(musicSensitivity);
  }, [musicSensitivity]);

  useEffect(() => {
    musicWidgetRef.current?.setLoudness(manualLoudness);
    musicImageRef.current?.setLoudness(manualLoudness);
  }, [manualLoudness]);

  useEffect(() => {
    triviaWidgetRef.current?.setSpeed(triviaSpeed);
    triviaImageRef.current?.setSpeed(triviaSpeed);
  }, [triviaSpeed]);

  useEffect(() => {
    challengeWidgetRef.current?.setMotionMode(challengeMotion);
    challengeImageRef.current?.setMotionMode(challengeMotion);
  }, [challengeMotion]);

  useEffect(() => {
    challengeWidgetRef.current?.setSpeed(challengeSpeed);
    challengeImageRef.current?.setSpeed(challengeSpeed);
  }, [challengeSpeed]);

  useEffect(() => {
    challengeWidgetRef.current?.setIntensity(challengeIntensity);
    challengeImageRef.current?.setIntensity(challengeIntensity);
  }, [challengeIntensity]);

  useEffect(() => {
    rumbleWidgetRef.current?.setMotionMode(rumbleMotion);
    rumbleImageRef.current?.setMotionMode(rumbleMotion);
  }, [rumbleMotion]);

  useEffect(() => {
    rumbleWidgetRef.current?.setSpeed(rumbleSpeed);
    rumbleImageRef.current?.setSpeed(rumbleSpeed);
  }, [rumbleSpeed]);

  useEffect(() => {
    rumbleWidgetRef.current?.setIntensity(rumbleIntensity);
    rumbleImageRef.current?.setIntensity(rumbleIntensity);
  }, [rumbleIntensity]);

  useEffect(() => {
    zoomWidgetRef.current?.setMotionMode(zoomMotion);
    zoomImageRef.current?.setMotionMode(zoomMotion);
  }, [zoomMotion]);

  useEffect(() => {
    zoomWidgetRef.current?.setSpeed(zoomSpeed);
    zoomImageRef.current?.setSpeed(zoomSpeed);
  }, [zoomSpeed]);

  useEffect(() => {
    zoomWidgetRef.current?.setIntensity(zoomIntensity);
    zoomImageRef.current?.setIntensity(zoomIntensity);
  }, [zoomIntensity]);

  useEffect(() => {
    arenaWidgetRef.current?.setMotionMode(arenaMotion);
    arenaImageRef.current?.setMotionMode(arenaMotion);
  }, [arenaMotion]);

  useEffect(() => {
    arenaWidgetRef.current?.setSpeed(arenaSpeed);
    arenaImageRef.current?.setSpeed(arenaSpeed);
  }, [arenaSpeed]);

  useEffect(() => {
    arenaWidgetRef.current?.setIntensity(arenaIntensity);
    arenaImageRef.current?.setIntensity(arenaIntensity);
  }, [arenaIntensity]);

  useEffect(() => {
    arenaWidgetRef.current?.setText(arenaText);
    arenaImageRef.current?.setText(arenaText);
  }, [arenaText]);

  useEffect(() => {
    const nextProg = arenaShowProgress ? arenaProgress : null;
    arenaWidgetRef.current?.setProgress(nextProg);
    arenaImageRef.current?.setProgress(nextProg);
  }, [arenaShowProgress, arenaProgress]);

  useEffect(() => {
    questionWidgetRef.current?.setMotionMode(questionMotion);
    questionImageRef.current?.setMotionMode(questionMotion);
  }, [questionMotion]);

  useEffect(() => {
    questionWidgetRef.current?.setSpeed(questionSpeed);
    questionImageRef.current?.setSpeed(questionSpeed);
  }, [questionSpeed]);

  useEffect(() => {
    questionWidgetRef.current?.setIntensity(questionIntensity);
    questionImageRef.current?.setIntensity(questionIntensity);
  }, [questionIntensity]);

  useEffect(() => {
    questionWidgetRef.current?.setTitle(questionTitle);
  }, [questionTitle]);

  useEffect(() => {
    questionWidgetRef.current?.setNumber(questionNumberText);
  }, [questionNumberText]);

  useEffect(() => {
    historyWidgetRef.current?.setMotionMode(historyMotion);
    historyImageRef.current?.setMotionMode(historyMotion);
  }, [historyMotion]);

  useEffect(() => {
    historyWidgetRef.current?.setSpeed(historySpeed);
    historyImageRef.current?.setSpeed(historySpeed);
  }, [historySpeed]);

  useEffect(() => {
    historyWidgetRef.current?.setIntensity(historyIntensity);
    historyImageRef.current?.setIntensity(historyIntensity);
  }, [historyIntensity]);

  useEffect(() => {
    historyWidgetRef.current?.setWord(historyWordText);
  }, [historyWordText]);

  useEffect(() => {
    answeredWidgetRef.current?.setMotionMode(answeredMotion);
    answeredImageRef.current?.setMotionMode(answeredMotion);
  }, [answeredMotion]);

  useEffect(() => {
    answeredWidgetRef.current?.setSpeed(answeredSpeed);
    answeredImageRef.current?.setSpeed(answeredSpeed);
  }, [answeredSpeed]);

  useEffect(() => {
    answeredWidgetRef.current?.setIntensity(answeredIntensity);
    answeredImageRef.current?.setIntensity(answeredIntensity);
  }, [answeredIntensity]);

  useEffect(() => {
    answeredWidgetRef.current?.setWord(answeredWordText);
  }, [answeredWordText]);

  useEffect(() => {
    leaderboardWidgetRef.current?.setMotionMode(leaderboardMotion);
    leaderboardImageRef.current?.setMotionMode(leaderboardMotion);
  }, [leaderboardMotion]);

  useEffect(() => {
    leaderboardWidgetRef.current?.setSpeed(leaderboardSpeed);
    leaderboardImageRef.current?.setSpeed(leaderboardSpeed);
  }, [leaderboardSpeed]);

  useEffect(() => {
    leaderboardWidgetRef.current?.setIntensity(leaderboardIntensity);
    leaderboardImageRef.current?.setIntensity(leaderboardIntensity);
  }, [leaderboardIntensity]);

  useEffect(() => {
    leaderboardWidgetRef.current?.setLiveLabel(leaderboardLiveLabel);
  }, [leaderboardLiveLabel]);

  useEffect(() => {
    const nextProg = leaderboardShowProgress ? leaderboardProgress : null;
    leaderboardWidgetRef.current?.setProgress(nextProg);
    leaderboardImageRef.current?.setProgress(nextProg);
  }, [leaderboardShowProgress, leaderboardProgress]);

  useEffect(() => {
    leaderboardWidgetRef.current?.setMasterVolume(volume);
    leaderboardImageRef.current?.setMasterVolume(volume);
    answeredWidgetRef.current?.setMasterVolume(volume);
    answeredImageRef.current?.setMasterVolume(volume);
    historyWidgetRef.current?.setMasterVolume(volume);
    historyImageRef.current?.setMasterVolume(volume);
    questionWidgetRef.current?.setMasterVolume(volume);
    questionImageRef.current?.setMasterVolume(volume);
    sgssWidgetRef.current?.setMasterVolume(volume);
    sgssImageRef.current?.setMasterVolume(volume);
    supportWidgetRef.current?.setMasterVolume(volume);
    supportImageRef.current?.setMasterVolume(volume);
    musicWidgetRef.current?.setMasterVolume(volume);
    triviaWidgetRef.current?.setMasterVolume(volume);
    challengeWidgetRef.current?.setMasterVolume(volume);
    challengeImageRef.current?.setMasterVolume(volume);
    rumbleWidgetRef.current?.setMasterVolume(volume);
    rumbleImageRef.current?.setMasterVolume(volume);
    zoomWidgetRef.current?.setMasterVolume(volume);
    zoomImageRef.current?.setMasterVolume(volume);
    arenaWidgetRef.current?.setMasterVolume(volume);
    arenaImageRef.current?.setMasterVolume(volume);
  }, [volume]);

  // Stop active audio loops when switching away
  useEffect(() => {
    if (activeWidget !== 'volume') setTestAudioPlaying(false);
    if (activeWidget !== 'sgss') setGroovePlaying(false);
    if (activeWidget !== 'music') {
      setMusicDemoPlaying(false);
      audioElRef.current?.pause();
    }
  }, [activeWidget]);

  // Keyboard shortcut 'H' to toggle bottom dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        !packageOpen &&
        document.activeElement?.tagName !== 'INPUT'
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [packageOpen]);

  // Clean up object URL on unmount/change
  useEffect(() => {
    return () => {
      if (uploadedSongUrl) URL.revokeObjectURL(uploadedSongUrl);
    };
  }, [uploadedSongUrl]);

  const handleSongFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMusicDemoPlaying(false);
    setManualLoudness(null);
    if (uploadedSongUrl) URL.revokeObjectURL(uploadedSongUrl);
    const url = URL.createObjectURL(file);
    setUploadedSongUrl(url);
    setUploadedSongName(file.name);
    window.setTimeout(() => {
      const el = audioElRef.current;
      if (el) {
        musicWidgetRef.current?.connectAudioElement(el);
        musicImageRef.current?.connectAudioElement(el);
        el.play().catch(() => {});
      }
    }, 60);
  };

  const handleSetVolume = useCallback((next: number, playFeedback = false) => {
    const clamped = Math.max(0, Math.min(100, Math.round(next)));
    setVolume(clamped);
    volumeWidgetRef.current?.setVolume(clamped, playFeedback);
    volumeImageRef.current?.setVolume(clamped);
  }, []);

  const handleDecrease = useCallback(() => {
    if (volumeWidgetRef.current) {
      volumeWidgetRef.current.decrease(10);
    } else {
      handleSetVolume(volume - 10, true);
    }
  }, [handleSetVolume, volume]);

  const handleIncrease = useCallback(() => {
    if (volumeWidgetRef.current) {
      volumeWidgetRef.current.increase(10);
    } else {
      handleSetVolume(volume + 10, true);
    }
  }, [handleSetVolume, volume]);

  const handleToggleMute = useCallback(() => {
    if (volumeWidgetRef.current) {
      volumeWidgetRef.current.toggleMute();
    } else {
      handleSetVolume(volume === 0 ? 75 : 0, true);
    }
  }, [handleSetVolume, volume]);

  const triggerTriviaOutcome = useCallback(
    (nextCorrect: boolean, nextMotion: TriviaEntranceMotion = triviaMotion, playSound = true) => {
      setTriviaIsCorrect(nextCorrect);
      setTriviaMotion(nextMotion);
      const payload = {
        isCorrect: nextCorrect,
        points: triviaPoints,
        pointsLabel: 'Points',
        correctAnswer: triviaRightAnswer,
        entranceMotion: nextMotion,
        playSound,
      };
      triviaWidgetRef.current?.showResult(payload);
      triviaImageRef.current?.showResult(payload);
    },
    [triviaMotion, triviaPoints, triviaRightAnswer],
  );

  const handleResetCamera = useCallback(() => {
    leaderboardWidgetRef.current?.resetCamera();
    answeredWidgetRef.current?.resetCamera();
    historyWidgetRef.current?.resetCamera();
    questionWidgetRef.current?.resetCamera();
    volumeWidgetRef.current?.resetCamera();
    sgssWidgetRef.current?.resetCamera();
    supportWidgetRef.current?.resetCamera();
    musicWidgetRef.current?.resetCamera();
    triviaWidgetRef.current?.resetCamera();
    challengeWidgetRef.current?.resetCamera();
    rumbleWidgetRef.current?.resetCamera();
    zoomWidgetRef.current?.resetCamera();
    arenaWidgetRef.current?.resetCamera();
  }, []);

  const handleDownloadZip = useCallback(
    async (packageId: WidgetPackageId = activeWidget) => {
      setDownloadError(null);
      setIsDownloading(true);
      try {
        await downloadWidgetFolderZip(packageId);
      } catch {
        setDownloadError('Could not package the folder. Please try again.');
      } finally {
        setIsDownloading(false);
      }
    },
    [activeWidget],
  );

  const activeFolderZipLabel =
    activeWidget === 'lostConnection'
      ? 'Download Lost Connection (.zip)'
      : activeWidget === 'pingMeter'
      ? 'Download Ping Meter (.zip)'
      : activeWidget === 'arenaSyncOverlay'
      ? 'Download Sync Overlay (.zip)'
      : activeWidget === 'leaderboardLoading'
      ? 'Download Leaderboard 3D (.zip)'
      : activeWidget === 'answeredWord'
      ? 'Download 0/1 Answered (.zip)'
      : activeWidget === 'historyWord'
        ? 'Download History 3D (.zip)'
        : activeWidget === 'questionNumber'
        ? 'Download Question 3D (.zip)'
      : activeWidget === 'arenaIntro'
        ? 'Download Arena Intro (.zip)'
        : activeWidget === 'sgssIntro'
          ? 'Download Intro Video (.zip)'
          : activeWidget === 'triviaSounds'
            ? 'Download Trivia Sounds (.zip)'
            : activeWidget === 'arenaLoading'
              ? 'Download Arena Loading (.zip)'
              : activeWidget === 'zoomControls'
                ? 'Download Zoom 3D (.zip)'
                : activeWidget === 'triviaRumble'
                  ? 'Download Rumble 3D (.zip)'
                  : activeWidget === 'triviaChallenge'
                    ? 'Download Trivia Monitor (.zip)'
                    : activeWidget === 'trivia'
                      ? 'Download Trivia Folder (.zip)'
                      : activeWidget === 'music'
                        ? 'Download Music Folder (.zip)'
                        : activeWidget === 'support'
                          ? 'Download Support Folder (.zip)'
                          : activeWidget === 'sgss'
                            ? 'Download SGSS Folder (.zip)'
                            : 'Download Volume Folder (.zip)';

  const fallbackImage =
    activeWidget === 'leaderboardLoading'
      ? LEADERBOARD_LOADING_BADGE_IMAGE_URL
      : activeWidget === 'answeredWord'
      ? ANSWERED_WORD_BADGE_IMAGE_URL
      : activeWidget === 'historyWord'
        ? HISTORY_WORD_BADGE_IMAGE_URL
        : activeWidget === 'questionNumber'
        ? QUESTION_NUMBER_BADGE_IMAGE_URL
      : activeWidget === 'arenaLoading'
        ? ARENA_LOADING_BADGE_IMAGE_URL
        : activeWidget === 'zoomControls'
          ? ZOOM_CONTROLS_BADGE_IMAGE_URL
          : activeWidget === 'triviaRumble'
            ? TRIVIA_RUMBLE_BADGE_IMAGE_URL
            : activeWidget === 'triviaChallenge'
              ? TRIVIA_CHALLENGE_BADGE_IMAGE_URL
              : activeWidget === 'music'
                ? MUSIC_BADGE_IMAGE_URL
                : activeWidget === 'support'
                  ? SUPPORT_BADGE_IMAGE_URL
                  : activeWidget === 'sgss'
                    ? SGSS_BADGE_IMAGE_URL
                    : VOLUME_BADGE_IMAGE_URL;

  const hoverInstruction =
    activeWidget === 'lostConnection'
      ? 'Standalone instant Lost Connection & Weak Internet overlay (zero transitions) · Resize Smaller/Bigger or test states below'
      : activeWidget === 'pingMeter'
      ? 'Real-time Ping HUD Badge (1s live) · Toggle Transparent, place anywhere in a section, or resize to any scale below'
      : activeWidget === 'arenaSyncOverlay'
      ? 'Auto-pops up on initial app load, background sync, lost internet, or weak connection · Simulate any state below'
      : activeWidget === 'leaderboardLoading'
      ? 'Scroll manually with mouse wheel or drag the 3D violet scrollbar · Drag frame to orbit · Click for sync pulse'
      : activeWidget === 'answeredWord'
      ? lastAnsweredChar
        ? `Charged "${lastAnsweredChar}" cyan circuit surge · Click any character or drag to orbit`
        : 'Click any 3D character for cyan circuit surge · Drag to orbit · Edit text & size below'
      : activeWidget === 'historyWord'
        ? lastHistoryChar
          ? `Charged "${lastHistoryChar}" cyan circuit surge · Click any letter or drag to orbit`
          : 'Click any 3D letter for cyan circuit surge · Drag to orbit · Edit word & size below'
      : activeWidget === 'questionNumber'
        ? lastQuestionChar
          ? `Charged "${lastQuestionChar}" cyan circuit surge · Click any letter/digit or drag to orbit`
          : 'Click any 3D letter or digit for cyan circuit surge · Drag to orbit · Edit title, number & size below'
      : activeWidget === 'arenaIntro'
        ? '6.5s Merged Intro Video: TRIVIA RUMBLE ELITE Pops Up First (Top) -> Connecting to the Arena Enters After (Bottom) · Test Phone & Desktop sizing below'
      : activeWidget === 'sgssIntro'
        ? '6.0s Intro Video: Living Studio -> Push-In (3.0s) -> Wavy Clear -> SGSS Reveal · Test Portrait Phone & Landscape Desktop sizing below'
      : activeWidget === 'triviaSounds'
      ? 'Audition both 3.0s Trivia Response Sounds · Download the full folder or either individual sound folder (.zip)'
      : activeWidget === 'arenaLoading'
      ? 'Click the 3D gyroscopic rings for a cyan energy surge · Drag to orbit · Resize or edit text below'
      : activeWidget === 'zoomControls'
        ? hoveredZoomBtn === 'zoom-in'
          ? 'Zoom In (i+ Button · Click to zoom in (+15%)'
          : hoveredZoomBtn === 'zoom-out'
            ? 'Zoom Out (i- Button · Click to zoom out (-15%)'
            : 'Click (i+ to Zoom In or (i- to Zoom Out · Drag to orbit · Resize below'
        : activeWidget === 'triviaRumble'
          ? lastRumbleChar
            ? `Ignited "${lastRumbleChar}" blue-flame flare · Click any letter or drag to orbit`
            : 'Click any forged gold 3D letter for blue-flame flare & bass chime · Drag to orbit'
          : activeWidget === 'triviaChallenge'
            ? lastChallengePick?.letter
              ? `Selected ${lastChallengePick.letter}: ${lastChallengePick.text} (${lastChallengePick.isCorrect ? 'Correct!' : 'Incorrect'}) · Drag to orbit`
              : 'Click A, B, C, or D directly on the 3D monitor · Drag to orbit · Switch motion modes below'
            : activeWidget === 'trivia'
              ? 'Simulate a Correct or Incorrect trivia selection below · Click plaque for chime & sparkle burst'
              : activeWidget === 'volume'
                ? hoveredZone
                  ? ZONE_LABELS[hoveredZone] ?? 'Click to adjust volume'
                  : 'Click speaker, waves, or plate to adjust volume · Drag to orbit'
                : activeWidget === 'sgss'
                  ? lastSgssLetter
                    ? `Triggered "${lastSgssLetter}" harmonic ripple · Click any letter or drag to orbit`
                    : 'Click any 3D letter for ripple & chord · Drag to orbit'
                  : activeWidget === 'support'
                    ? lastSupportLetter
                      ? `Triggered "${lastSupportLetter}" ripple · Switch between 8 live motions below`
                      : 'Click plaque for ripple & chime · Move pointer for Tilt mode · Drag to orbit'
                    : 'Play Demo Song or load an MP3/WAV below · Motion speed scales live with song loudness';

  const formatTitleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div
      className={`flex h-screen w-screen flex-col overflow-hidden transition-colors duration-200 ${
        isDarkTheme ? 'bg-[#0b0e14] text-slate-100' : 'bg-[#d7dce3] text-slate-900'
      }`}
    >
      {/* 3-Zone Top Bar Contract */}
      <header
        className={`z-20 flex h-16 shrink-0 items-center justify-between gap-8 border-b px-6 transition-colors ${
          isDarkTheme
            ? 'border-white/10 bg-[#10141d] text-slate-100'
            : 'border-slate-900/10 bg-[#e2e6ec] text-slate-900'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setViewMode('3d');
          }}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
        >
          SonicTile 3D
        </a>

        <nav
          aria-label="Workspace navigation"
          className={`hidden lg:flex items-center gap-3 overflow-x-auto text-sm font-medium ${
            isDarkTheme ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {(
            [
              { id: 'lostConnection', label: 'Lost Connection' },
              { id: 'pingMeter', label: 'Ping Meter' },
              { id: 'arenaSyncOverlay', label: 'Sync Overlay' },
              { id: 'leaderboardLoading', label: 'Leaderboard 3D' },
              { id: 'answeredWord', label: '0/1 Answered' },
              { id: 'historyWord', label: 'History 3D' },
              { id: 'questionNumber', label: 'Question 3D' },
              { id: 'arenaIntro', label: 'Arena Intro' },
              { id: 'sgssIntro', label: 'Intro Video' },
              { id: 'triviaSounds', label: 'Trivia Sounds' },
              { id: 'arenaLoading', label: 'Arena Loading' },
              { id: 'zoomControls', label: 'Zoom 3D' },
              { id: 'triviaRumble', label: 'Rumble Elite' },
              { id: 'triviaChallenge', label: 'Challenge 3D' },
              { id: 'trivia', label: 'Trivia 3D' },
              { id: 'music', label: 'Music Pulse' },
              { id: 'support', label: 'Support Dev' },
              { id: 'sgss', label: 'SGSS SONGS' },
              { id: 'volume', label: 'Volume 3D' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveWidget(item.id)}
              className={`cursor-pointer border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeWidget === item.id
                  ? isDarkTheme
                    ? 'border-sky-400 text-white'
                    : 'border-sky-600 text-slate-950'
                  : isDarkTheme
                    ? 'border-transparent hover:text-white'
                    : 'border-transparent hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setPackageDrawerTarget(activeWidget);
              setPackageOpen(true);
            }}
            className={`cursor-pointer border-b-2 border-transparent py-1 transition-colors whitespace-nowrap shrink-0 ${
              isDarkTheme ? 'hover:text-white' : 'hover:text-slate-900'
            }`}
          >
            Package Files
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleDownloadZip(activeWidget)}
            disabled={isDownloading}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
              isDarkTheme
                ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {isDownloading ? 'Packaging...' : activeFolderZipLabel}
          </button>
        </div>
      </header>

      {/* Main Unobstructed 3D / Video Viewport */}
      <main className="relative min-h-0 flex-1 overflow-hidden">
        {activeWidget === 'lostConnection' ? (
          <LostConnectionOverlayStudio
            device={lostConnDevice}
            scale={lostConnScale}
            transparent={lostConnTransparent}
            backgroundOpacity={lostConnBgOpacity}
            simulatedState={lostConnSimulatedState}
            onOverlayStateChange={setLostConnLiveState}
          />
        ) : activeWidget === 'pingMeter' ? (
          <PingMeterStudio
            scale={pingScale}
            theme={pingTheme}
            transparent={pingTransparent}
            backgroundOpacity={pingBgOpacity}
            placement={pingPlacement}
            label={pingLabel}
            intervalMs={1000}
            simulatedPingMs={pingSimulatedMs}
            onPingState={setPingLiveState}
          />
        ) : activeWidget === 'arenaSyncOverlay' ? (
          <ArenaSyncOverlayStudio
            mode={syncOverlayMode}
            device={syncOverlayDevice}
            muted={syncOverlayMuted}
            simulatedState={syncSimulatedState}
            syncTitle={syncCustomTitle}
            syncMessage={syncCustomMessage}
            onOverlayStateChange={setSyncLiveState}
            onSelectSimulatedState={setSyncSimulatedState}
          />
        ) : activeWidget === 'arenaIntro' ? (
          <ArenaIntroVideoStudio
            format={arenaIntroFormat}
            fitMode={arenaIntroFitMode}
            focalPoint="stack"
            scale={arenaIntroScale}
            muted={arenaIntroMuted}
            loop={arenaIntroLoop}
            playbackRate={arenaIntroSpeed}
            masterVolume={volume}
            playToken={arenaIntroPlayToken}
            pauseToken={arenaIntroPauseToken}
            restartToken={arenaIntroRestartToken}
            seekSeconds={arenaIntroSeekSec}
            onProgress={(info) => {
              setArenaIntroTime(info.currentTime);
              setArenaIntroDuration(info.duration);
              setArenaIntroPhase(info.phase);
              setArenaIntroPaused(info.paused);
            }}
          />
        ) : activeWidget === 'sgssIntro' ? (
          <SgssIntroVideoStudio
            format={introFormat}
            fitMode={introFitMode}
            focalPoint="monitor"
            scale={introScale}
            muted={introMuted}
            loop={introLoop}
            playbackRate={introSpeed}
            masterVolume={volume}
            playToken={introPlayToken}
            pauseToken={introPauseToken}
            restartToken={introRestartToken}
            seekSeconds={introSeekSec}
            onProgress={(info) => {
              setIntroTime(info.currentTime);
              setIntroDuration(info.duration);
              setIntroPhase(info.phase);
              setIntroPaused(info.paused);
            }}
          />
        ) : activeWidget === 'triviaSounds' ? (
          <TriviaSoundsStudio
            masterVolume={volume}
            playbackMode={soundPlaybackMode}
            activeSound={activeSoundKind}
            playToken={soundPlayToken}
            playKindRequest={soundPlayKindReq}
            stopToken={soundStopToken}
            onActiveSoundChange={setActiveSoundKind}
            onDownloadZip={handleDownloadZip}
            onOpenPackage={(pkgId) => {
              setActiveWidget((prev) => prev);
              setPackageDrawerTarget(pkgId);
              setPackageOpen(true);
            }}
            isDownloading={isDownloading}
          />
        ) : viewMode === '3d' ? (
          contextLost ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
              {activeWidget === 'trivia' ? (
                <div className="rounded-2xl border border-emerald-400/40 bg-[#12161f] px-8 py-6 text-white shadow-xl">
                  <div className="text-lg font-bold">
                    {triviaIsCorrect
                      ? `Correct! ${formatTriviaPointsText(triviaPoints, 'Points')}`
                      : `Incorrect! The right answer was: ${triviaRightAnswer || '...'}`}
                  </div>
                </div>
              ) : (
                <img
                  src={fallbackImage}
                  alt="3D Badge Fallback"
                  referrerPolicy="no-referrer"
                  className="max-h-72 rounded-2xl shadow-lg"
                />
              )}
              <p className="text-sm opacity-80">
                WebGL context paused. Use the controls below or switch to 2.5D Mode.
              </p>
            </div>
          ) : (
            <div
              className="flex h-full w-full items-center justify-center transition-transform duration-200"
              style={
                activeWidget === 'leaderboardLoading'
                  ? { transform: `scale(${leaderboardScale.toFixed(2)})` }
                  : activeWidget === 'answeredWord'
                  ? { transform: `scale(${answeredScale.toFixed(2)})` }
                  : activeWidget === 'historyWord'
                    ? { transform: `scale(${historyScale.toFixed(2)})` }
                    : activeWidget === 'questionNumber'
                    ? { transform: `scale(${questionScale.toFixed(2)})` }
                    : activeWidget === 'arenaLoading'
                      ? { transform: `scale(${arenaScale.toFixed(2)})` }
                      : activeWidget === 'zoomControls'
                        ? { transform: `scale(${zoomScale.toFixed(2)})` }
                        : activeWidget === 'triviaRumble'
                          ? { transform: `scale(${rumbleScale.toFixed(2)})` }
                          : activeWidget === 'triviaChallenge'
                            ? { transform: `scale(${challengeScale.toFixed(2)})` }
                            : undefined
              }
            >
              <div
                ref={canvasMountRef}
                className={
                  activeWidget === 'leaderboardLoading' && leaderboardDevice === 'phone-portrait'
                    ? 'aspect-[9/16] h-[min(74vh,640px)] max-h-full w-auto max-w-[92vw] overflow-hidden rounded-[28px] border-2 border-sky-400/35 bg-[#050812] shadow-2xl'
                    : 'h-full w-full'
                }
                aria-label="Interactive 3D showcase canvas"
              />
            </div>
          )
        ) : (
          <div
            className={
              activeWidget === 'leaderboardLoading' && leaderboardDevice === 'desktop-full'
                ? 'flex h-full w-full items-center justify-center p-0'
                : 'flex h-full w-full items-center justify-center p-6 md:p-12'
            }
          >
            <div
              ref={imageMountRef}
              className={
                activeWidget === 'leaderboardLoading'
                  ? leaderboardDevice === 'phone-portrait'
                    ? 'aspect-[9/16] h-[min(74vh,640px)] max-h-full w-auto max-w-[92vw] overflow-hidden rounded-[28px] border-2 border-sky-400/35 bg-[#050812] shadow-2xl transition-transform duration-200'
                    : 'h-full w-full transition-transform duration-200'
                  : 'h-full w-full max-w-3xl transition-transform duration-200'
              }
              style={
                activeWidget === 'leaderboardLoading'
                  ? { transform: `scale(${leaderboardScale.toFixed(2)})` }
                  : activeWidget === 'answeredWord'
                  ? { transform: `scale(${answeredScale.toFixed(2)})` }
                  : activeWidget === 'historyWord'
                    ? { transform: `scale(${historyScale.toFixed(2)})` }
                    : activeWidget === 'questionNumber'
                    ? { transform: `scale(${questionScale.toFixed(2)})` }
                    : activeWidget === 'arenaLoading'
                      ? { transform: `scale(${arenaScale.toFixed(2)})` }
                      : activeWidget === 'zoomControls'
                        ? { transform: `scale(${zoomScale.toFixed(2)})` }
                        : activeWidget === 'triviaRumble'
                          ? { transform: `scale(${rumbleScale.toFixed(2)})` }
                          : activeWidget === 'triviaChallenge'
                            ? { transform: `scale(${challengeScale.toFixed(2)})` }
                            : undefined
              }
            />
          </div>
        )}

        {/* Mobile Mode Switch Strip */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 lg:hidden">
          <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#12161f]/95 p-1 text-xs text-slate-200 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveWidget('lostConnection')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'lostConnection' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Lost Connection
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('pingMeter')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'pingMeter' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Ping Meter
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('arenaSyncOverlay')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'arenaSyncOverlay' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Sync Overlay
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('leaderboardLoading')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'leaderboardLoading' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Leaderboard
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('answeredWord')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'answeredWord' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              0/1 Answered
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('historyWord')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'historyWord' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              History 3D
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('questionNumber')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'questionNumber' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Question 3D
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('arenaIntro')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'arenaIntro' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Arena Intro
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('sgssIntro')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'sgssIntro' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Intro Video
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('triviaSounds')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'triviaSounds' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Sounds
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('arenaLoading')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'arenaLoading' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Loading
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('zoomControls')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'zoomControls' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Zoom
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('triviaRumble')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'triviaRumble' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Rumble
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('triviaChallenge')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'triviaChallenge' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Challenge
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('trivia')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'trivia' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Trivia
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('music')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'music' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Music
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('support')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'support' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Support
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('sgss')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'sgss' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              SGSS
            </button>
            <button
              type="button"
              onClick={() => setActiveWidget('volume')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap ${
                activeWidget === 'volume' ? 'bg-sky-500 text-slate-950 font-semibold' : ''
              }`}
            >
              Volume
            </button>
            <button
              type="button"
              onClick={() => {
                setPackageDrawerTarget(activeWidget);
                setPackageOpen(true);
              }}
              className="rounded-md px-2.5 py-1 whitespace-nowrap"
            >
              Files
            </button>
          </div>
        </div>

        {/* Non-obstructive Top-Left Hint & Top-Right Readout */}
        <div className="pointer-events-none absolute top-4 left-6 right-6 z-10 hidden md:flex items-start justify-between gap-6">
          <div
            className={`rounded-lg border px-3.5 py-2 text-xs font-medium shadow-sm ${
              isDarkTheme
                ? 'border-white/10 bg-[#12161f]/90 text-slate-300'
                : 'border-slate-900/10 bg-[#eef1f5]/90 text-slate-700'
            }`}
          >
            {viewMode === '3d'
              ? hoverInstruction
              : activeWidget === 'leaderboardLoading'
                ? 'Move pointer for 3D parallax · Click holographic frame for sync pulse · Resize below'
                : activeWidget === 'answeredWord'
                ? 'Move pointer for 3D parallax · Click image for cyan circuit surge · Resize below'
                : activeWidget === 'historyWord'
                  ? 'Move pointer for 3D parallax · Click image for cyan circuit surge · Resize below'
                : activeWidget === 'questionNumber'
                  ? 'Move pointer for 3D parallax · Click image for cyan circuit surge · Resize below'
                  : activeWidget === 'arenaLoading'
                    ? 'Move pointer for 3D parallax · Click emblem for cyan energy surge · Resize below'
                    : activeWidget === 'zoomControls'
                      ? 'Click left (i+ to Zoom In or right (i- to Zoom Out · Move pointer for 3D parallax'
                      : activeWidget === 'triviaRumble'
                        ? 'Move pointer for 3D parallax · Click image for blue-flame flare · Resize below'
                        : activeWidget === 'triviaChallenge'
                          ? 'Move pointer for 3D parallax · Click monitor for chime & bounce · Resize below'
                          : activeWidget === 'trivia'
                            ? 'Switch Correct / Incorrect or entrance motion below to test the 2.5D card'
                            : activeWidget === 'volume'
                              ? 'Click main speaker (+10%), wave arcs (35/70/100%), or small speaker (-10%)'
                              : activeWidget === 'music'
                                ? 'Play Demo Song or load an audio track · Image speed & glow scale with loudness'
                                : 'Move pointer for 3D parallax · Click badge for harmonic bounce'}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#12161f]/95 px-4 py-2.5 text-right text-white shadow-md">
            {activeWidget === 'lostConnection' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Lost Connection · Fullscreen Overlay ·{' '}
                  {lostConnTransparent
                    ? 'Transparent'
                    : `${Math.round(lostConnBgOpacity * 100)}% BG`}{' '}
                  · {Math.round(lostConnScale * 100)}%
                </div>
                <div
                  className={`font-mono text-base font-semibold tracking-tight tabular-nums ${
                    lostConnLiveState?.reason === 'offline'
                      ? 'text-rose-400'
                      : lostConnLiveState?.reason === 'poor-connection'
                        ? 'text-amber-300'
                        : 'text-emerald-400'
                  }`}
                >
                  {lostConnLiveState?.visible
                    ? `Active · ${lostConnLiveState.reason}`
                    : 'Standby · Connected'}
                </div>
              </>
            ) : activeWidget === 'pingMeter' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  HUD Badge · {pingTransparent ? 'Transparent' : `${Math.round(pingBgOpacity * 100)}% BG`} · {Math.round(pingScale * 100)}%
                </div>
                <div
                  className={`font-mono text-base font-semibold tracking-tight tabular-nums ${
                    pingLiveState?.quality === 'offline' || pingLiveState?.quality === 'poor'
                      ? 'text-rose-400'
                      : pingLiveState?.quality === 'fair'
                        ? 'text-amber-300'
                        : 'text-emerald-400'
                  }`}
                >
                  {pingLiveState
                    ? pingLiveState.online && pingLiveState.pingMs !== null
                      ? `${pingLiveState.pingMs} ms · ${formatTitleCase(pingLiveState.quality)}`
                      : 'Offline'
                    : 'Measuring...'}
                </div>
              </>
            ) : activeWidget === 'arenaSyncOverlay' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Sync Overlay · {syncOverlayMode === 'widget' ? 'Corner Widget' : 'Full Overlay'} ·{' '}
                  {syncOverlayDevice === 'phone' ? 'Phone 9:16' : 'Desktop 16:9'}
                </div>
                <div
                  className={`font-mono text-base font-semibold tracking-tight tabular-nums ${
                    syncLiveState?.reason === 'offline'
                      ? 'text-rose-400'
                      : syncLiveState?.reason === 'poor-connection'
                        ? 'text-amber-300'
                        : syncLiveState?.visible
                          ? 'text-sky-400'
                          : 'text-emerald-400'
                  }`}
                >
                  {syncLiveState?.visible
                    ? `Active · ${syncLiveState.reason}`
                    : 'Standby · Connected'}
                </div>
              </>
            ) : activeWidget === 'leaderboardLoading' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Leaderboard 3D · {formatTitleCase(leaderboardMotion)} ·{' '}
                  {leaderboardDevice === 'phone-portrait' ? 'Phone 9:16' : 'Desktop Full'}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {leaderboardShowProgress
                    ? `${leaderboardProgress}% · Scroll ${Math.round(leaderboardScrollRatio * 100)}%`
                    : `Scroll ${Math.round(leaderboardScrollRatio * 100)}% · Size ${Math.round(leaderboardScale * 100)}%`}
                </div>
              </>
            ) : activeWidget === 'answeredWord' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  {answeredWordText || '0/1 Answered'} 3D · {formatTitleCase(answeredMotion)}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {lastAnsweredChar
                    ? `Charged "${lastAnsweredChar}" · Size ${Math.round(answeredScale * 100)}%`
                    : `Live · Size ${Math.round(answeredScale * 100)}%`}
                </div>
              </>
            ) : activeWidget === 'historyWord' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  {historyWordText || 'History'} 3D · {formatTitleCase(historyMotion)}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {lastHistoryChar
                    ? `Charged "${lastHistoryChar}" · Size ${Math.round(historyScale * 100)}%`
                    : `Live · Size ${Math.round(historyScale * 100)}%`}
                </div>
              </>
            ) : activeWidget === 'questionNumber' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  {questionTitle || 'Question'} 3D · {formatTitleCase(questionMotion)}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {lastQuestionChar
                    ? `Charged "${lastQuestionChar}" · Size ${Math.round(questionScale * 100)}%`
                    : `${questionNumberText || '94054'} · Size ${Math.round(questionScale * 100)}%`}
                </div>
              </>
            ) : activeWidget === 'arenaIntro' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Arena Intro Video ·{' '}
                  {arenaIntroPhase === 'rumble-popup'
                    ? 'TRIVIA RUMBLE Pop-Up (Top)'
                    : arenaIntroPhase === 'arena-connect-enter'
                      ? 'Arena Loading Enters (Bottom)'
                      : 'Unified Living Connection'}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {arenaIntroTime.toFixed(1)}s / {arenaIntroDuration.toFixed(1)}s ·{' '}
                  {Math.round(arenaIntroScale * 100)}%
                </div>
              </>
            ) : activeWidget === 'sgssIntro' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Intro Video ·{' '}
                  {introPhase === 'studio-wide'
                    ? 'Living Studio'
                    : introPhase === 'camera-push-in'
                      ? 'Camera Push-In'
                      : introPhase === 'monitor-lock'
                        ? 'Monitor Lock (100%)'
                        : introPhase === 'wave-clear'
                          ? 'Wavy Clear'
                          : 'SGSS Reveal'}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {introTime.toFixed(1)}s / {introDuration.toFixed(1)}s · {Math.round(introScale * 100)}%
                </div>
              </>
            ) : activeWidget === 'triviaSounds' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Trivia Response Sounds · {soundPlaybackMode.toUpperCase()}
                </div>
                <div
                  className={`font-mono text-base font-semibold tracking-tight tabular-nums ${
                    activeSoundKind === 'correct'
                      ? 'text-emerald-400'
                      : activeSoundKind === 'wrong'
                        ? 'text-rose-400'
                        : 'text-sky-400'
                  }`}
                >
                  {activeSoundKind === 'correct'
                    ? 'Playing Correct (3.0s)'
                    : activeSoundKind === 'wrong'
                      ? 'Playing Wrong (3.0s)'
                      : `2 Sounds · 3.0s · Vol ${volume}%`}
                </div>
              </>
            ) : activeWidget === 'arenaLoading' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Arena Loading 3D · {formatTitleCase(arenaMotion)}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-sky-400 tabular-nums">
                  {arenaShowProgress
                    ? `${arenaProgress}% · Size ${Math.round(arenaScale * 100)}%`
                    : `Live · Size ${Math.round(arenaScale * 100)}%`}
                </div>
              </>
            ) : activeWidget === 'zoomControls' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Zoom Controls 3D · {formatTitleCase(zoomMotion)}
                </div>
                <div className="font-mono text-base font-semibold tracking-tight text-amber-300 tabular-nums">
                  Zoom {zoomLevel}% · Size {Math.round(zoomScale * 100)}%
                </div>
              </>
            ) : activeWidget === 'triviaRumble' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  TRIVIA RUMBLE ELITE · {formatTitleCase(rumbleMotion)}
                </div>
                <div className="font-display text-base font-semibold tracking-tight text-amber-300">
                  {lastRumbleChar
                    ? `Ignited "${lastRumbleChar}" · Size ${Math.round(rumbleScale * 100)}%`
                    : `Size ${Math.round(rumbleScale * 100)}% · Live Blue Fire`}
                </div>
              </>
            ) : activeWidget === 'triviaChallenge' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  SGSS Trivia Monitor · {formatTitleCase(challengeMotion)}
                </div>
                <div className="font-display text-base font-semibold tracking-tight text-sky-400">
                  {lastChallengePick?.letter
                    ? `Picked ${lastChallengePick.letter} · ${lastChallengePick.isCorrect ? 'Correct!' : 'Try Again'}`
                    : `Size ${Math.round(challengeScale * 100)}% · Live`}
                </div>
              </>
            ) : activeWidget === 'trivia' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Trivia Overlay · {TRIVIA_MOTIONS.find((m) => m.id === triviaMotion)?.label}
                </div>
                <div
                  className={`font-display text-base font-semibold tracking-tight ${
                    triviaIsCorrect ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {triviaIsCorrect
                    ? `Correct! ${formatTriviaPointsText(triviaPoints, 'Points')}`
                    : `Incorrect! · ${triviaRightAnswer || '...'}`}
                </div>
              </>
            ) : activeWidget === 'music' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">
                  Loudness · Motion Speed
                </div>
                <div className="font-mono text-lg font-semibold tracking-tight text-sky-400 tabular-nums">
                  {Math.round(liveLoudness * 100)}% · {liveSpeedMult.toFixed(2)}x
                </div>
              </>
            ) : activeWidget === 'volume' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">Output Level</div>
                <div className="font-mono text-2xl font-semibold tracking-tight text-sky-400 tabular-nums">
                  {volume === 0 ? '0% · Muted' : `${volume}%`}
                </div>
              </>
            ) : activeWidget === 'sgss' ? (
              <>
                <div className="text-[11px] font-medium text-slate-400">Active Emblem</div>
                <div className="font-display text-lg font-semibold tracking-tight text-sky-400">
                  SGSS SONGS · {formatTitleCase(sgssMotionMode)}
                </div>
              </>
            ) : (
              <>
                <div className="text-[11px] font-medium text-slate-400">Active Motion</div>
                <div className="font-display text-lg font-semibold tracking-tight text-sky-400">
                  {supportMotion === 'auto'
                    ? `Auto · ${formatTitleCase(supportAutoSubMode)}`
                    : formatTitleCase(supportMotion)}
                </div>
              </>
            )}
          </div>
        </div>

        {downloadError && (
          <div className="absolute top-16 right-6 z-20 rounded-lg border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800 shadow-sm">
            {downloadError}
          </div>
        )}

        {/* Collapsible Bottom Control Dock (Solid/RGBA, zero backdrop-blur over WebGL) */}
        <div
          className={`absolute bottom-5 left-1/2 z-20 w-[min(980px,calc(100vw-24px))] -translate-x-1/2 transition-transform duration-200 ease-out ${
            dockCollapsed ? 'translate-y-[calc(100%-22px)]' : 'translate-y-0'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              aria-expanded={!dockCollapsed}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-t-lg border border-b-0 border-white/10 bg-[#12161f]/95 px-3.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Show Controls
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  Hide Controls
                </>
              )}
            </button>
          </div>

          {activeWidget === 'lostConnection' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div
                  role="group"
                  aria-label="Simulate lost connection state"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  {(
                    [
                      { id: 'offline', label: 'Lost Connection' },
                      { id: 'poor-connection', label: 'Weak Internet' },
                      { id: 'online', label: 'Connected (Hide)' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setLostConnSimulatedState(st.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        lostConnSimulatedState === st.id
                          ? st.id === 'offline'
                            ? 'bg-rose-500 text-white font-semibold'
                            : st.id === 'poor-connection'
                              ? 'bg-amber-400 text-slate-950 font-semibold'
                              : 'bg-emerald-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800/90 px-2 py-1">
                  <button
                    type="button"
                    onClick={() =>
                      setLostConnScale((s) => Math.max(0.45, Number((s - 0.15).toFixed(2))))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    Smaller
                  </button>
                  <span className="min-w-[44px] text-center font-mono text-xs font-semibold text-sky-400 tabular-nums">
                    {Math.round(lostConnScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLostConnScale((s) => Math.min(1.8, Number((s + 0.15).toFixed(2))))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Bigger
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Preview device"
                  className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setLostConnDevice('desktop')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      lostConnDevice === 'desktop'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setLostConnDevice('phone')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      lostConnDevice === 'phone'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    Phone 9:16
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLostConnTransparent((t) => !t)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      lostConnTransparent
                        ? 'border-sky-400 bg-sky-500 text-slate-950'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {lostConnTransparent ? 'Transparent: On' : 'Transparent: Off'}
                  </button>

                  {!lostConnTransparent && (
                    <label className="flex items-center gap-2 min-w-[160px]">
                      <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                        BG Opacity
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={lostConnBgOpacity}
                        onChange={(e) => setLostConnBgOpacity(Number(e.target.value))}
                        className="studio-slider w-24"
                        style={{
                          background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${lostConnBgOpacity * 100}%, #334155 ${lostConnBgOpacity * 100}%, #334155 100%)`,
                          height: '6px',
                          borderRadius: '9999px',
                        }}
                      />
                      <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                        {Math.round(lostConnBgOpacity * 100)}%
                      </span>
                    </label>
                  )}
                </div>

                <span className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                  Fullscreen Overlay · Silent
                </span>
              </div>
            </div>
          ) : activeWidget === 'pingMeter' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800/90 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setPingScale((s) => Math.max(0.4, Number((s - 0.15).toFixed(2))))}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    Smaller
                  </button>
                  <span className="min-w-[44px] text-center font-mono text-xs font-semibold text-sky-400 tabular-nums">
                    {Math.round(pingScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setPingScale((s) => Math.min(2.5, Number((s + 0.15).toFixed(2))))}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Bigger
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="HUD Badge section placement"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  {(
                    [
                      { id: 'inline', label: 'Center' },
                      { id: 'top-left', label: 'Top Left' },
                      { id: 'top-right', label: 'Top Right' },
                      { id: 'bottom-left', label: 'Bottom Left' },
                      { id: 'bottom-right', label: 'Bottom Right' },
                    ] as const
                  ).map((pos) => (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => setPingPlacement(pos.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        pingPlacement === pos.id
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {pos.label}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Ping simulation"
                  className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setPingSimulatedMs(null)}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      pingSimulatedMs === null
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Real-Time Live
                  </button>
                  <button
                    type="button"
                    onClick={() => setPingSimulatedMs(420)}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      pingSimulatedMs === 420
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Poor 420ms
                  </button>
                  <button
                    type="button"
                    onClick={() => setPingSimulatedMs('offline')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      pingSimulatedMs === 'offline'
                        ? 'bg-rose-500 text-white font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Offline
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2.5">
                <label className="flex flex-1 items-center gap-2 min-w-[180px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Label
                  </span>
                  <input
                    type="text"
                    value={pingLabel}
                    onChange={(e) => setPingLabel(e.target.value)}
                    placeholder="Arena Server"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setPingTransparent((t) => !t)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    pingTransparent
                      ? 'border-sky-400 bg-sky-500 text-slate-950'
                      : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {pingTransparent ? 'Transparent: On' : 'Transparent: Off'}
                </button>

                {!pingTransparent && (
                  <label className="flex items-center gap-2 min-w-[160px]">
                    <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                      BG Opacity
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={pingBgOpacity}
                      onChange={(e) => setPingBgOpacity(Number(e.target.value))}
                      className="studio-slider w-24"
                      style={{
                        background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${pingBgOpacity * 100}%, #334155 ${pingBgOpacity * 100}%, #334155 100%)`,
                        height: '6px',
                        borderRadius: '9999px',
                      }}
                    />
                    <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(pingBgOpacity * 100)}%
                    </span>
                  </label>
                )}

                <div
                  role="group"
                  aria-label="Ping HUD text theme"
                  className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setPingTheme('dark')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      pingTheme === 'dark'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Dark
                  </button>
                  <button
                    type="button"
                    onClick={() => setPingTheme('light')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      pingTheme === 'light'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Light
                  </button>
                </div>
              </div>
            </div>
          ) : activeWidget === 'arenaSyncOverlay' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Simulate connection and sync state"
                    className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {(
                      [
                        { id: 'loading', label: 'App Loading' },
                        { id: 'syncing', label: 'Background Sync' },
                        { id: 'offline', label: 'Lost Connection' },
                        { id: 'poor-connection', label: 'Weak Internet' },
                        { id: 'online', label: 'Connected (Hide)' },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setSyncSimulatedState(st.id)}
                        className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          syncSimulatedState === st.id
                            ? st.id === 'offline'
                              ? 'bg-rose-500 text-white font-semibold'
                              : st.id === 'poor-connection'
                                ? 'bg-amber-400 text-slate-950 font-semibold'
                                : st.id === 'online'
                                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                                  : 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Overlay layout mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setSyncOverlayMode('overlay')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        syncOverlayMode === 'overlay'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Full Overlay
                    </button>
                    <button
                      type="button"
                      onClick={() => setSyncOverlayMode('widget')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        syncOverlayMode === 'widget'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Corner Widget
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Preview device"
                    className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setSyncOverlayDevice('desktop')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        syncOverlayDevice === 'desktop'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setSyncOverlayDevice('phone')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        syncOverlayDevice === 'phone'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Phone 9:16
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSyncOverlayMuted((m) => !m)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      !syncOverlayMuted
                        ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {syncOverlayMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Muted
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                        Sound On
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-2.5">
                <label className="flex flex-1 items-center gap-2 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Sync Title
                  </span>
                  <input
                    type="text"
                    value={syncCustomTitle}
                    onChange={(e) => setSyncCustomTitle(e.target.value)}
                    placeholder="Background Sync in Progress"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <label className="flex flex-[1.5] items-center gap-2 min-w-[240px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Sync Subtitle
                  </span>
                  <input
                    type="text"
                    value={syncCustomMessage}
                    onChange={(e) => setSyncCustomMessage(e.target.value)}
                    placeholder="Synchronizing arena questions and player rankings..."
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <div className="flex items-center gap-2 text-xs text-slate-400 whitespace-nowrap shrink-0">
                  {syncLiveState?.online !== false ? (
                    <Wifi className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <WifiOff className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                  )}
                  <span>Auto-detects real offline &amp; weak internet</span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'leaderboardLoading' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Leaderboard Loading 3D motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {LEADERBOARD_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setLeaderboardMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          leaderboardMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setLeaderboardScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (leaderboard-loading-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(leaderboardScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLeaderboardScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (leaderboard-loading-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Preview device viewport"
                    className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setLeaderboardDevice('desktop-full')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        leaderboardDevice === 'desktop-full'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      Desktop Full
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeaderboardDevice('phone-portrait')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        leaderboardDevice === 'phone-portrait'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Phone 9:16
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      leaderboardWidgetRef.current?.pulse();
                      leaderboardImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Sync Pulse
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-2.5">
                <label className="flex items-center gap-2 min-w-[130px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Live
                  </span>
                  <input
                    type="text"
                    value={leaderboardLiveLabel}
                    onChange={(e) => setLeaderboardLiveLabel(e.target.value)}
                    placeholder="1 live"
                    className="h-8 w-24 rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                {viewMode === '3d' && (
                  <div className="flex flex-1 items-center gap-2.5 min-w-[165px]">
                    <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                      Scroll
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={Math.round(leaderboardScrollRatio * 100)}
                      aria-label="Manual leaderboard scroll position"
                      onChange={(e) => {
                        const r = Number(e.target.value) / 100;
                        setLeaderboardScrollRatio(r);
                        leaderboardWidgetRef.current?.setScrollRatio(r);
                      }}
                      className="studio-slider flex-1"
                      style={{
                        background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${Math.round(leaderboardScrollRatio * 100)}%, #334155 ${Math.round(leaderboardScrollRatio * 100)}%, #334155 100%)`,
                        height: '6px',
                        borderRadius: '9999px',
                      }}
                    />
                    <span className="w-9 text-right font-mono text-xs text-violet-300 tabular-nums">
                      {Math.round(leaderboardScrollRatio * 100)}%
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLeaderboardShowProgress((p) => !p)}
                    className={`h-8 cursor-pointer rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      leaderboardShowProgress
                        ? 'border-sky-400/60 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800/90 text-slate-300 hover:text-white'
                    }`}
                  >
                    {leaderboardShowProgress ? 'Progress % On' : 'Show Progress %'}
                  </button>
                  {leaderboardShowProgress && (
                    <div className="flex items-center gap-2 min-w-[125px]">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={leaderboardProgress}
                        aria-label="Leaderboard loading progress percentage"
                        onChange={(e) => setLeaderboardProgress(Number(e.target.value))}
                        className="studio-slider flex-1"
                        style={{
                          background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${leaderboardProgress}%, #334155 ${leaderboardProgress}%, #334155 100%)`,
                          height: '6px',
                          borderRadius: '9999px',
                        }}
                      />
                      <span className="w-8 text-right font-mono text-xs text-sky-400 tabular-nums">
                        {leaderboardProgress}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 items-center gap-2.5 min-w-[150px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.6}
                    step={0.1}
                    value={leaderboardSpeed}
                    aria-label="Leaderboard loading 3D motion speed"
                    onChange={(e) => setLeaderboardSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((leaderboardSpeed - 0.3) / 2.3) * 100}%, #334155 ${((leaderboardSpeed - 0.3) / 2.3) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {leaderboardSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-2.5 min-w-[150px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={leaderboardIntensity}
                    aria-label="Leaderboard loading 3D motion intensity"
                    onChange={(e) => setLeaderboardIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((leaderboardIntensity - 0.3) / 1.7) * 100}%, #334155 ${((leaderboardIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {leaderboardIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'answeredWord' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="0/1 Answered 3D motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {ANSWERED_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setAnsweredMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          answeredMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setAnsweredScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (0-1-answered-word-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(answeredScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setAnsweredScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (0-1-answered-word-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      answeredWidgetRef.current?.pulse();
                      answeredImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Cyan Surge
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-2.5">
                <label className="flex flex-[1.2] items-center gap-2 min-w-[170px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Text
                  </span>
                  <input
                    type="text"
                    value={answeredWordText}
                    onChange={(e) => setAnsweredWordText(e.target.value)}
                    placeholder="0/1 Answered"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.6}
                    step={0.1}
                    value={answeredSpeed}
                    aria-label="0/1 Answered 3D motion speed"
                    onChange={(e) => setAnsweredSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((answeredSpeed - 0.3) / 2.3) * 100}%, #334155 ${((answeredSpeed - 0.3) / 2.3) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {answeredSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={answeredIntensity}
                    aria-label="0/1 Answered 3D motion intensity"
                    onChange={(e) => setAnsweredIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((answeredIntensity - 0.3) / 1.7) * 100}%, #334155 ${((answeredIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {answeredIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'historyWord' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="History 3D motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {HISTORY_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setHistoryMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          historyMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setHistoryScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (history-word-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(historyScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setHistoryScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (history-word-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      historyWidgetRef.current?.pulse();
                      historyImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Cyan Surge
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-2.5">
                <label className="flex flex-[1.2] items-center gap-2 min-w-[170px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Word
                  </span>
                  <input
                    type="text"
                    value={historyWordText}
                    onChange={(e) => setHistoryWordText(e.target.value)}
                    placeholder="History"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.6}
                    step={0.1}
                    value={historySpeed}
                    aria-label="History 3D motion speed"
                    onChange={(e) => setHistorySpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((historySpeed - 0.3) / 2.3) * 100}%, #334155 ${((historySpeed - 0.3) / 2.3) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {historySpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={historyIntensity}
                    aria-label="History 3D motion intensity"
                    onChange={(e) => setHistoryIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((historyIntensity - 0.3) / 1.7) * 100}%, #334155 ${((historyIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {historyIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'questionNumber' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Question 3D motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {QUESTION_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setQuestionMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          questionMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setQuestionScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (question-number-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(questionScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuestionScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (question-number-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      questionWidgetRef.current?.pulse();
                      questionImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Cyan Surge
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-2.5">
                <label className="flex flex-[1.1] items-center gap-2 min-w-[150px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Title
                  </span>
                  <input
                    type="text"
                    value={questionTitle}
                    onChange={(e) => setQuestionTitle(e.target.value)}
                    placeholder="Question"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <label className="flex flex-1 items-center gap-2 min-w-[130px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Number
                  </span>
                  <input
                    type="text"
                    value={questionNumberText}
                    onChange={(e) => setQuestionNumberText(e.target.value)}
                    placeholder="94054"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 font-mono text-xs text-sky-300 focus:border-sky-400 focus:outline-none"
                  />
                </label>

                <div className="flex flex-1 items-center gap-2.5 min-w-[150px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.6}
                    step={0.1}
                    value={questionSpeed}
                    aria-label="Question 3D motion speed"
                    onChange={(e) => setQuestionSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((questionSpeed - 0.3) / 2.3) * 100}%, #334155 ${((questionSpeed - 0.3) / 2.3) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {questionSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-2.5 min-w-[150px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={questionIntensity}
                    aria-label="Question 3D motion intensity"
                    onChange={(e) => setQuestionIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((questionIntensity - 0.3) / 1.7) * 100}%, #334155 ${((questionIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {questionIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'arenaIntro' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (arenaIntroPaused) {
                        setArenaIntroPlayToken((t) => t + 1);
                      } else {
                        setArenaIntroPauseToken((t) => t + 1);
                      }
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
                  >
                    {arenaIntroPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Play
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Pause
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setArenaIntroRestartToken((t) => t + 1)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Replay
                  </button>

                  <button
                    type="button"
                    onClick={() => setArenaIntroMuted((m) => !m)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      !arenaIntroMuted
                        ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {arenaIntroMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Muted
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                        Sound On
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setArenaIntroLoop((l) => !l)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      arenaIntroLoop
                        ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {arenaIntroLoop ? 'Loop: On' : 'Intro Once'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Arena intro video device format"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setArenaIntroFormat('desktop-compact');
                        setArenaIntroFitMode('cover');
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        arenaIntroFormat === 'desktop-compact'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      Desktop 16:9
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArenaIntroFormat('phone-portrait');
                        setArenaIntroFitMode('contain');
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        arenaIntroFormat === 'phone-portrait'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Phone Fit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArenaIntroFormat('phone-portrait-fill');
                        setArenaIntroFitMode('cover');
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        arenaIntroFormat === 'phone-portrait-fill'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Phone Cover
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArenaIntroFormat('square');
                        setArenaIntroFitMode('cover');
                      }}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        arenaIntroFormat === 'square'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      1:1
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArenaIntroFormat('fullscreen');
                        setArenaIntroFitMode('contain');
                      }}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        arenaIntroFormat === 'fullscreen'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Full
                    </button>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setArenaIntroScale((s) => Math.max(0.5, Number((s - 0.1).toFixed(2))))
                      }
                      title="Make video smaller (arena-intro-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(arenaIntroScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setArenaIntroScale((s) => Math.min(1.4, Number((s + 0.1).toFixed(2))))
                      }
                      title="Make video bigger (arena-intro-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-2.5">
                <div className="flex flex-[2] items-center gap-3 min-w-[220px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Timeline
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={arenaIntroDuration || 6.5}
                    step={0.05}
                    value={arenaIntroTime}
                    aria-label="Arena intro video timeline scrubber"
                    onChange={(e) => setArenaIntroSeekSec(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((arenaIntroTime / (arenaIntroDuration || 6.5)) * 100).toFixed(1)}%, #334155 ${((arenaIntroTime / (arenaIntroDuration || 6.5)) * 100).toFixed(1)}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-20 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {arenaIntroTime.toFixed(1)}s / {arenaIntroDuration.toFixed(1)}s
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={arenaIntroSpeed}
                    aria-label="Arena intro video playback speed"
                    onChange={(e) => setArenaIntroSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((arenaIntroSpeed - 0.5) / 1.5) * 100}%, #334155 ${((arenaIntroSpeed - 0.5) / 1.5) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {arenaIntroSpeed.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'sgssIntro' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (introPaused) {
                        setIntroPlayToken((t) => t + 1);
                      } else {
                        setIntroPauseToken((t) => t + 1);
                      }
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
                  >
                    {introPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Play
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Pause
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIntroRestartToken((t) => t + 1)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Replay
                  </button>

                  <button
                    type="button"
                    onClick={() => setIntroMuted((m) => !m)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      !introMuted
                        ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {introMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Muted
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                        Sound On
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIntroLoop((l) => !l)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      introLoop
                        ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {introLoop ? 'Loop: On' : 'Intro Once'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Device video format"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIntroFormat('desktop-compact');
                        setIntroFitMode('cover');
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        introFormat === 'desktop-compact'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      Desktop 16:9
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroFormat('phone-portrait');
                        setIntroFitMode('contain');
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        introFormat === 'phone-portrait'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Phone Fit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroFormat('phone-portrait-fill');
                        setIntroFitMode('cover');
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        introFormat === 'phone-portrait-fill'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Phone Cover
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroFormat('square');
                        setIntroFitMode('cover');
                      }}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        introFormat === 'square'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      1:1
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIntroFormat('fullscreen');
                        setIntroFitMode('cover');
                      }}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        introFormat === 'fullscreen'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Full
                    </button>
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setIntroScale((s) => Math.max(0.5, Number((s - 0.1).toFixed(2))))
                      }
                      title="Make video smaller (sgss-intro-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(introScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setIntroScale((s) => Math.min(1.4, Number((s + 0.1).toFixed(2))))
                      }
                      title="Make video bigger (sgss-intro-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-2.5">
                <div className="flex flex-[2] items-center gap-3 min-w-[220px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Timeline
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={introDuration || 6}
                    step={0.05}
                    value={introTime}
                    aria-label="Intro video timeline scrubber"
                    onChange={(e) => setIntroSeekSec(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((introTime / (introDuration || 6)) * 100).toFixed(1)}%, #334155 ${((introTime / (introDuration || 6)) * 100).toFixed(1)}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-20 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {introTime.toFixed(1)}s / {introDuration.toFixed(1)}s
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={introSpeed}
                    aria-label="Intro video playback speed"
                    onChange={(e) => setIntroSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((introSpeed - 0.5) / 1.5) * 100}%, #334155 ${((introSpeed - 0.5) / 1.5) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {introSpeed.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'triviaSounds' ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSoundPlayKindReq('correct');
                    setSoundPlayToken((t) => t + 1);
                  }}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play Correct (3s)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSoundPlayKindReq('wrong');
                    setSoundPlayToken((t) => t + 1);
                  }}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-rose-500 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-rose-400 whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play Wrong (3s)
                </button>
                <button
                  type="button"
                  onClick={() => setSoundStopToken((t) => t + 1)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
                >
                  <Square className="h-3 w-3" aria-hidden="true" />
                  Stop
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Sound engine mode"
                  className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  {(
                    [
                      { id: 'auto', label: 'Auto (WAV)' },
                      { id: 'synth', label: 'Web Synth' },
                      { id: 'wav', label: 'WAV Only' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSoundPlaybackMode(m.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        soundPlaybackMode === m.id
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 min-w-[160px]">
                  <Volume2 className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={volume}
                    aria-label="Sound volume percentage"
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="studio-slider w-28"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${volume}%, #334155 ${volume}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {volume}%
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'arenaLoading' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Arena loading motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {ARENA_LOADING_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setArenaMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          arenaMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setArenaScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (arena-loading-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(arenaScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setArenaScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (arena-loading-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setArenaShowProgress((p) => !p)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      arenaShowProgress
                        ? 'border-sky-400/60 bg-sky-500/20 text-sky-300'
                        : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {arenaShowProgress ? `Progress: ${arenaProgress}%` : 'Show Progress %'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      arenaWidgetRef.current?.pulse(1.3);
                      arenaImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Energy Surge
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-2.5">
                <label className="flex flex-[1.3] items-center gap-2.5 min-w-[210px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Text
                  </span>
                  <input
                    type="text"
                    value={arenaText}
                    onChange={(e) => setArenaText(e.target.value)}
                    placeholder="Connecting to the Arena"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>

                {arenaShowProgress && (
                  <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                    <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                      Load %
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={arenaProgress}
                      aria-label="Simulated loading progress percentage"
                      onChange={(e) => setArenaProgress(Number(e.target.value))}
                      className="studio-slider flex-1"
                      style={{
                        background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${arenaProgress}%, #334155 ${arenaProgress}%, #334155 100%)`,
                        height: '6px',
                        borderRadius: '9999px',
                      }}
                    />
                    <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                      {arenaProgress}%
                    </span>
                  </div>
                )}

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.6}
                    step={0.1}
                    value={arenaSpeed}
                    aria-label="Arena loading motion speed"
                    onChange={(e) => setArenaSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((arenaSpeed - 0.3) / 2.3) * 100}%, #334155 ${((arenaSpeed - 0.3) / 2.3) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {arenaSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={arenaIntensity}
                    aria-label="Arena loading motion intensity"
                    onChange={(e) => setArenaIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((arenaIntensity - 0.3) / 1.7) * 100}%, #334155 ${((arenaIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {arenaIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'zoomControls' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Zoom controls motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {ZOOM_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setZoomMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          zoomMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (zoom-controls-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setZoomScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (zoom-controls-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      zoomWidgetRef.current?.triggerZoomIn();
                      zoomImageRef.current?.triggerZoomIn();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    Zoom In
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      zoomWidgetRef.current?.triggerZoomOut();
                      zoomImageRef.current?.triggerZoomOut();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Minus className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Zoom Out
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-2.5">
                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.4}
                    step={0.1}
                    value={zoomSpeed}
                    aria-label="Zoom button motion speed"
                    onChange={(e) => setZoomSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((zoomSpeed - 0.3) / 2.1) * 100}%, #334155 ${((zoomSpeed - 0.3) / 2.1) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {zoomSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={zoomIntensity}
                    aria-label="Zoom button motion intensity"
                    onChange={(e) => setZoomIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((zoomIntensity - 0.3) / 1.7) * 100}%, #334155 ${((zoomIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {zoomIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'triviaRumble' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Trivia Rumble Elite motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {RUMBLE_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setRumbleMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          rumbleMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setRumbleScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))
                      }
                      title="Make smaller (trivia-rumble-elite-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(rumbleScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRumbleScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))
                      }
                      title="Make bigger (trivia-rumble-elite-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      rumbleWidgetRef.current?.pulse(8);
                      rumbleImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Flare Burst
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-2.5">
                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.4}
                    step={0.1}
                    value={rumbleSpeed}
                    aria-label="Flame and emblem speed"
                    onChange={(e) => setRumbleSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((rumbleSpeed - 0.3) / 2.1) * 100}%, #334155 ${((rumbleSpeed - 0.3) / 2.1) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {rumbleSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={rumbleIntensity}
                    aria-label="Flame and motion intensity"
                    onChange={(e) => setRumbleIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((rumbleIntensity - 0.3) / 1.7) * 100}%, #334155 ${((rumbleIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {rumbleIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'triviaChallenge' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Trivia Monitor motion presets"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {CHALLENGE_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setChallengeMotion(m.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          challengeMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-slate-800/90 p-1">
                    <button
                      type="button"
                      onClick={() => setChallengeScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))}
                      title="Make smaller (trivia-challenge-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                      Smaller
                    </button>
                    <span className="px-1.5 font-mono text-xs text-sky-400 tabular-nums">
                      {Math.round(challengeScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setChallengeScale((s) => Math.min(1.45, Number((s + 0.15).toFixed(2))))}
                      title="Make bigger (trivia-challenge-sizing.js)"
                      className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                      Bigger
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      challengeWidgetRef.current?.pulse();
                      challengeImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Pulse
                  </button>

                  {viewMode === '3d' && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          challengeWidgetRef.current?.resetSelection();
                          setLastChallengePick(null);
                        }}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                      >
                        Reset Round
                      </button>

                      <button
                        type="button"
                        onClick={handleResetCamera}
                        title="Reset 3D camera angle"
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reset View
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-2.5">
                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.4}
                    step={0.1}
                    value={challengeSpeed}
                    aria-label="Monitor animation speed"
                    onChange={(e) => setChallengeSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((challengeSpeed - 0.3) / 2.1) * 100}%, #334155 ${((challengeSpeed - 0.3) / 2.1) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {challengeSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={challengeIntensity}
                    aria-label="Monitor motion intensity"
                    onChange={(e) => setChallengeIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((challengeIntensity - 0.3) / 1.7) * 100}%, #334155 ${((challengeIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {challengeIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'trivia' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerTriviaOutcome(true, triviaMotion, true)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      triviaIsCorrect
                        ? 'border-emerald-400/70 bg-emerald-500 text-slate-950'
                        : 'border-white/15 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    Correct! (+Points)
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerTriviaOutcome(false, triviaMotion, true)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      !triviaIsCorrect
                        ? 'border-rose-400/70 bg-rose-500 text-white'
                        : 'border-white/15 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    Incorrect! (Right Answer)
                  </button>

                  <div
                    role="group"
                    aria-label="Entrance pop motion"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {TRIVIA_MOTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => triggerTriviaOutcome(triviaIsCorrect, m.id, true)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          triviaMotion === m.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Card
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerTriviaOutcome(triviaIsCorrect, triviaMotion, true)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Replay Motion
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-2.5">
                <label className="flex flex-1 items-center gap-2.5 min-w-[180px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Points
                  </span>
                  <input
                    type="text"
                    value={triviaPoints}
                    onChange={(e) => {
                      const next = e.target.value;
                      setTriviaPoints(next);
                      const payload = {
                        isCorrect: true,
                        points: next,
                        pointsLabel: 'Points',
                        correctAnswer: triviaRightAnswer,
                      };
                      setTriviaIsCorrect(true);
                      triviaWidgetRef.current?.showResult(payload);
                      triviaImageRef.current?.showResult(payload);
                    }}
                    placeholder="150"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-emerald-400 focus:outline-none"
                  />
                </label>

                <label className="flex flex-[1.5] items-center gap-2.5 min-w-[220px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Right Answer
                  </span>
                  <input
                    type="text"
                    value={triviaRightAnswer}
                    onChange={(e) => {
                      const next = e.target.value;
                      setTriviaRightAnswer(next);
                      const payload = {
                        isCorrect: false,
                        points: triviaPoints,
                        pointsLabel: 'Points',
                        correctAnswer: next,
                      };
                      setTriviaIsCorrect(false);
                      triviaWidgetRef.current?.showResult(payload);
                      triviaImageRef.current?.showResult(payload);
                    }}
                    placeholder="Jupiter"
                    className="h-8 w-full rounded-lg border border-white/10 bg-slate-800/90 px-2.5 text-xs text-white focus:border-rose-400 focus:outline-none"
                  />
                </label>

                <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={triviaSpeed}
                    aria-label="Trivia 3D animation speed"
                    onChange={(e) => setTriviaSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((triviaSpeed - 0.5) / 1.5) * 100}%, #334155 ${((triviaSpeed - 0.5) / 1.5) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-9 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {triviaSpeed.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'music' ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={() => {
                        setManualLoudness(null);
                        setMusicDemoPlaying((p) => !p);
                      }}
                      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        musicDemoPlaying
                          ? 'border-sky-400/60 bg-sky-500 text-slate-950'
                          : 'border-white/15 bg-slate-800 text-slate-100 hover:bg-slate-700'
                      }`}
                    >
                      {musicDemoPlaying ? (
                        <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {musicDemoPlaying ? 'Stop Demo Song' : 'Play Demo Song'}
                    </button>
                  )}

                  <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0">
                    <Upload className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>{uploadedSongName ? 'Change Song' : 'Load Song (.mp3/.wav)'}</span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleSongFileSelect}
                      className="sr-only"
                    />
                  </label>

                  {uploadedSongUrl && (
                    <audio
                      ref={audioElRef}
                      src={uploadedSongUrl}
                      controls
                      onPlay={() => {
                        setMusicDemoPlaying(false);
                        setManualLoudness(null);
                        if (audioElRef.current) {
                          musicWidgetRef.current?.connectAudioElement(audioElRef.current);
                          musicImageRef.current?.connectAudioElement(audioElRef.current);
                        }
                      }}
                      className="h-8 max-w-[230px]"
                    />
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D WebGL
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      2.5D Image
                    </button>
                  </div>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-2.5">
                <div className="flex flex-1 items-center gap-3 min-w-[190px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Test Loudness
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={Math.round((manualLoudness ?? liveLoudness) * 100)}
                    aria-label="Test song loudness percentage"
                    onChange={(e) => {
                      setMusicDemoPlaying(false);
                      setManualLoudness(Number(e.target.value) / 100);
                    }}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #a855f7 ${Math.round((manualLoudness ?? liveLoudness) * 100)}%, #334155 ${Math.round((manualLoudness ?? liveLoudness) * 100)}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {Math.round((manualLoudness ?? liveLoudness) * 100)}%
                  </span>
                  {manualLoudness !== null && (
                    <button
                      type="button"
                      onClick={() => setManualLoudness(null)}
                      className="cursor-pointer text-[11px] text-slate-400 underline hover:text-white whitespace-nowrap"
                    >
                      Live FFT
                    </button>
                  )}
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[170px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Sensitivity
                  </span>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.1}
                    value={musicSensitivity}
                    aria-label="Loudness sensitivity"
                    onChange={(e) => setMusicSensitivity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((musicSensitivity - 0.4) / 2.0) * 100}%, #334155 ${((musicSensitivity - 0.4) / 2.0) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {musicSensitivity.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Base Speed
                  </span>
                  <input
                    type="range"
                    min={0.4}
                    max={2.2}
                    step={0.1}
                    value={musicBaseSpeed}
                    aria-label="Base speed"
                    onChange={(e) => setMusicBaseSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((musicBaseSpeed - 0.4) / 1.8) * 100}%, #334155 ${((musicBaseSpeed - 0.4) / 1.8) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {musicBaseSpeed.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ) : activeWidget === 'volume' ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-1 items-center gap-3 min-w-[260px]">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={volume === 0 ? 'Unmute volume' : 'Mute volume'}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-slate-800 text-slate-200 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  {volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-rose-400" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDecrease}
                  aria-label="Decrease volume by 10 percent"
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  10%
                </button>

                <div className="flex flex-1 items-center gap-3 px-1">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={volume}
                    aria-label="Volume percentage"
                    onChange={(e) => handleSetVolume(Number(e.target.value), false)}
                    className="studio-slider w-full"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${volume}%, #334155 ${volume}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-12 shrink-0 text-right font-mono text-sm font-semibold text-sky-400 tabular-nums">
                    {volume}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleIncrease}
                  aria-label="Increase volume by 10 percent"
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  10%
                </button>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div
                  role="group"
                  aria-label="Render mode"
                  className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      viewMode === '3d'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    3D
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('image')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      viewMode === 'image'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Image
                  </button>
                </div>

                {viewMode === '3d' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setTestAudioPlaying((p) => !p)}
                      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        testAudioPlaying
                          ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                          : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {testAudioPlaying ? (
                        <Square className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Play className="h-3 w-3" aria-hidden="true" />
                      )}
                      {testAudioPlaying ? 'Stop Tone' : 'Test Tone'}
                    </button>

                    <div
                      role="group"
                      aria-label="3D click behavior"
                      className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                    >
                      {(
                        [
                          { id: 'smart', label: 'Smart Zones' },
                          { id: 'step-up', label: 'Step +10%' },
                          { id: 'cycle', label: 'Cycle' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setClickMode(mode.id)}
                          className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            clickMode === mode.id
                              ? 'bg-sky-500 text-slate-950'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : activeWidget === 'sgss' ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex items-center gap-3">
                {viewMode === '3d' && (
                  <div
                    role="group"
                    aria-label="SGSS SONGS motion mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    {(
                      [
                        { id: 'wave', label: 'Wave' },
                        { id: 'pulse', label: 'Pulse' },
                        { id: 'orbit', label: 'Orbit' },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSgssMotionMode(mode.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          sgssMotionMode === mode.id
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-2.5 min-w-[160px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.4}
                    max={2.2}
                    step={0.1}
                    value={sgssSpeed}
                    aria-label="SGSS animation speed"
                    onChange={(e) => setSgssSpeed(Number(e.target.value))}
                    className="studio-slider w-24"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((sgssSpeed - 0.4) / 1.8) * 100}%, #334155 ${((sgssSpeed - 0.4) / 1.8) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 font-mono text-xs text-sky-400 tabular-nums">
                    {sgssSpeed.toFixed(1)}x
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div
                  role="group"
                  aria-label="Render mode"
                  className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      viewMode === '3d'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    3D
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('image')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      viewMode === 'image'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Image
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sgssWidgetRef.current?.pulse(4);
                    sgssImageRef.current?.pulse();
                  }}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  Trigger Ripple
                </button>

                {viewMode === '3d' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setGroovePlaying((p) => !p)}
                      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        groovePlaying
                          ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                          : 'border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {groovePlaying ? 'Stop Groove' : 'Play Groove'}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset View
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#12161f]/95 px-5 py-3.5 text-slate-100 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  role="group"
                  aria-label="Support Developer motion presets"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                >
                  {SUPPORT_MOTIONS.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setSupportMotion(mode.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        supportMotion === mode.id
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="group"
                    aria-label="Render mode"
                    className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('3d')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === '3d'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      3D
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'image'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Image
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      supportWidgetRef.current?.pulse(3);
                      supportImageRef.current?.pulse();
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    Ripple
                  </button>

                  {viewMode === '3d' && (
                    <button
                      type="button"
                      onClick={handleResetCamera}
                      title="Reset 3D camera angle"
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-2.5">
                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Speed
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.5}
                    step={0.1}
                    value={supportSpeed}
                    aria-label="Motion speed"
                    onChange={(e) => setSupportSpeed(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((supportSpeed - 0.3) / 2.2) * 100}%, #334155 ${((supportSpeed - 0.3) / 2.2) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {supportSpeed.toFixed(1)}x
                  </span>
                </div>

                <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                    Intensity
                  </span>
                  <input
                    type="range"
                    min={0.3}
                    max={2.0}
                    step={0.1}
                    value={supportIntensity}
                    aria-label="Motion intensity"
                    onChange={(e) => setSupportIntensity(Number(e.target.value))}
                    className="studio-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, #38bdf8 0%, #38bdf8 ${((supportIntensity - 0.3) / 1.7) * 100}%, #334155 ${((supportIntensity - 0.3) / 1.7) * 100}%, #334155 100%)`,
                      height: '6px',
                      borderRadius: '9999px',
                    }}
                  />
                  <span className="w-10 text-right font-mono text-xs text-sky-400 tabular-nums">
                    {supportIntensity.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <PackageDrawer
        open={packageOpen}
        initialPackage={packageDrawerTarget}
        onClose={() => setPackageOpen(false)}
        onDownloadZip={handleDownloadZip}
        isDownloading={isDownloading}
      />

      {/* Live root overlay: shows arena-intro-video during app boot & whenever internet drops or degrades */}
      <ArenaSyncOverlay
        mp4Src={ARENA_INTRO_MP4_URL}
        webmSrc={ARENA_INTRO_WEBM_URL}
        posterSrc={ARENA_INTRO_POSTER_URL}
        mode="overlay"
        format="auto"
        showOnBoot={true}
        appReady={rootAppReady}
        minBootDurationMs={1800}
        autoDetectNetwork={true}
        allowDismiss={true}
        showModeSwitch={true}
        muted={true}
      />
    </div>
  );
}
