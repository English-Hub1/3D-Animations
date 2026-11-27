import { useEffect, useRef } from 'react';
import {
  createTriviaResult3DWidget,
  type TriviaEntranceMotion,
  type TriviaResult3DController,
  type TriviaResult3DOptions,
} from './trivia-result-3d.js';

export interface TriviaResult3DWidgetProps {
  isCorrect: boolean;
  points?: number | string;
  pointsLabel?: string;
  correctAnswer?: string;
  incorrectPrefix?: string;
  subCaption?: string;
  customText?: string;
  visible?: boolean;
  resultKey?: string | number;
  entranceMotion?: TriviaEntranceMotion;
  speed?: number;
  background?: string;
  showStudioFloor?: boolean;
  enableOrbit?: boolean;
  enableSoundFeedback?: boolean;
  masterVolume?: number;
  className?: string;
  onClick?: TriviaResult3DOptions['onClick'];
}

export function TriviaResult3DWidget({
  isCorrect,
  points = 100,
  pointsLabel = 'Points',
  correctAnswer = '',
  incorrectPrefix = 'Incorrect! The right answer was:',
  subCaption = '',
  customText = '',
  visible = true,
  resultKey,
  entranceMotion = 'popOut',
  speed = 1.0,
  background = 'transparent',
  showStudioFloor = false,
  enableOrbit = true,
  enableSoundFeedback = true,
  masterVolume = 70,
  className = '',
  onClick,
}: TriviaResult3DWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<TriviaResult3DController | null>(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const controller = createTriviaResult3DWidget(el, {
      isCorrect,
      points,
      pointsLabel,
      correctAnswer,
      incorrectPrefix,
      subCaption,
      customText,
      visible,
      entranceMotion,
      speed,
      background,
      showStudioFloor,
      enableOrbit,
      enableSoundFeedback,
      masterVolume,
      onClick: (payload) => onClickRef.current?.(payload),
    });

    controllerRef.current = controller;
    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
    // Mount once; dynamic updates happen via controller methods below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [background, showStudioFloor, enableOrbit]);

  useEffect(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    if (!visible) {
      ctrl.hide();
      return;
    }
    ctrl.showResult({
      isCorrect,
      points,
      pointsLabel,
      correctAnswer,
      incorrectPrefix,
      subCaption,
      customText,
      entranceMotion,
    });
  }, [
    visible,
    isCorrect,
    points,
    pointsLabel,
    correctAnswer,
    incorrectPrefix,
    subCaption,
    customText,
    entranceMotion,
    resultKey,
  ]);

  useEffect(() => {
    controllerRef.current?.setSpeed(speed);
  }, [speed]);

  useEffect(() => {
    controllerRef.current?.setAudioEnabled(enableSoundFeedback);
  }, [enableSoundFeedback]);

  useEffect(() => {
    controllerRef.current?.setMasterVolume(masterVolume);
  }, [masterVolume]);

  return <div ref={containerRef} className={className} style={{ width: '100%', height: '100%' }} />;
}
