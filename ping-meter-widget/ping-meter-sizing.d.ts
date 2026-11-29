export type PingMeterPlacement =
  | 'inline'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-center'
  | 'bottom-center'
  | 'center'
  | {
      top?: number | string;
      right?: number | string;
      bottom?: number | string;
      left?: number | string;
    };

export type PingMeterPositionMode = 'relative' | 'absolute' | 'fixed';

export interface PingMeterSizingOptions {
  scale?: number;
  width?: number | string;
  height?: number | string;
  placement?: PingMeterPlacement;
  positionMode?: PingMeterPositionMode;
  offsetX?: number;
  offsetY?: number;
  zIndex?: number;
}

export interface PingMeterSizingState {
  preset: 'hud-badge';
  scale: number;
  width: number;
  minHeight: number;
  placement: PingMeterPlacement;
  positionMode: PingMeterPositionMode;
}

export interface PingMeterSizer {
  setScale(multiplier: number): PingMeterSizingState;
  makeSmaller(step?: number): PingMeterSizingState;
  makeBigger(step?: number): PingMeterSizingState;
  setDimensions(width: number | string, height?: number | string): PingMeterSizingState;
  setPlacement(
    placement: PingMeterPlacement,
    positionMode?: PingMeterPositionMode,
    offsetX?: number,
    offsetY?: number,
  ): PingMeterSizingState;
  getState(): PingMeterSizingState;
  destroy(): void;
}

export const PING_METER_HUD_BASE: {
  label: string;
  width: number;
  minHeight: number;
  paddingX: number;
  paddingY: number;
  scale: number;
  borderRadius: number;
};

export const PING_METER_PLACEMENTS: readonly string[];

export function applyPingMeterSize(
  container: HTMLElement,
  widgetRoot?: HTMLElement | null,
  sizeOrOptions?: number | PingMeterSizingOptions,
): PingMeterSizingState;

export function createPingMeterSizer(
  container: HTMLElement,
  widgetRoot?: HTMLElement | null,
  initialConfig?: number | PingMeterSizingOptions,
): PingMeterSizer;
