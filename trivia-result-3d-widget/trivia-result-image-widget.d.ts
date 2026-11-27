import type { TriviaEntranceMotion, TriviaResultPayload } from './trivia-result-3d.js';

export interface TriviaResultImageOptions extends TriviaResultPayload {
  speed?: number;
  visible?: boolean;
  onClick?: (state: TriviaResultPayload) => void;
}

export interface TriviaResultImageController {
  showResult: (result: TriviaResultPayload) => void;
  hide: () => void;
  replayEntrance: (motion?: TriviaEntranceMotion) => void;
  setEntranceMotion: (motion: TriviaEntranceMotion) => void;
  setSpeed: (speed: number) => void;
  destroy: () => void;
}

export function createTriviaResultImageWidget(
  container: HTMLElement,
  options?: TriviaResultImageOptions,
): TriviaResultImageController;
