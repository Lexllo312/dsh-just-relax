/**
 * input: React types, DeepSeek Harness dsh-v0.3.0-rc.2 client runtime contracts
 * output: shared interfaces for games, HUD, heatmap, skin controller, and DSH Context
 * pos: single source of TypeScript contracts for src/client/*
 * (Sync this header and src/client/ARCHITECTURE.md when types change.)
 */
import type * as React from 'react';

export type GameMode = 'snake' | 'breakout';
export type ViewMode = 'idle' | GameMode;

export interface BoardDims {
  readonly cols: number;
  readonly rows: number;
  readonly cell: number;
  readonly gap: number;
  readonly step: number;
  readonly w: number;
  readonly h: number;
}

export interface HudSnapshot {
  readonly score: number;
  readonly best: number;
  readonly paused: boolean;
  readonly over: boolean;
  readonly lives: number | null;
}

export interface GameKeyEvent {
  readonly code: string;
  readonly key?: string;
  readonly repeat?: boolean;
}

export interface MiniGame {
  readonly score: number;
  readonly over: boolean;
  readonly paused: boolean;
  readonly dirty: boolean;
  readonly lives?: number;
  clearDirty(): void;
  down(event: GameKeyEvent): boolean;
  up(event: GameKeyEvent | null | undefined): void;
  release(): void;
  step(dtMs: number): void;
  draw(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void;
}

export interface LoopHooks {
  onHud(hud: HudSnapshot): void;
  onExit(): void;
  onRestart(): void;
}

export interface LoopHandle {
  destroy(): void;
}

export interface SpriteHandle {
  image: HTMLImageElement | null;
  ready: boolean;
  loaded: boolean;
  ensure(): SpriteHandle;
}

export interface ActivitySummary {
  readonly counts: Record<string, number>;
  readonly total: number;
}

export interface SkinOverlayController {
  start(): () => void;
  subscribe(listener: () => void): () => void;
  isAnchored(): boolean;
  isSkinActive(): boolean;
  refreshLocale(): void;
  hasSkin(): boolean;
}

export type TranslateFallback = (key: string, fallback: string) => string;

/* ---- DeepSeek Harness dsh-v0.3.0-rc.2 Client Contracts ---- */

export interface DshSessionSummary {
  readonly id?: string;
  readonly blank?: boolean;
  readonly updatedAt?: number | string | Date;
  readonly lastActivityAt?: number | string | Date;
  readonly lastTurnAt?: number | string | Date;
  readonly lastMessageAt?: number | string | Date;
  readonly modifiedAt?: number | string | Date;
  readonly mtime?: number | string | Date;
  readonly createdAt?: number | string | Date;
  readonly time?: number | string | Date;
  readonly at?: number | string | Date;
}

export interface DshSessionListState {
  readonly ids?: readonly string[];
  readonly byId?: Readonly<Record<string, DshSessionSummary>>;
  readonly phase?: string;
}

export interface DshSessionSnapshot {
  readonly sessionId?: string;
  readonly blank?: boolean;
}

export type SnapshotSelectorHook<T> = <S>(selector: (snapshot: T) => S) => S;

export interface DockSlotProps {
  readonly session?: DshSessionSnapshot;
  readonly useSession?: SnapshotSelectorHook<DshSessionSnapshot>;
  readonly useSessions?: SnapshotSelectorHook<DshSessionListState>;
  readonly useTheme?: () => unknown;
  readonly useMobile?: () => boolean;
  readonly useMediaQuery?: (query: string) => boolean;
  readonly t?: (key: string, params?: Record<string, unknown>) => string;
}

export interface JustRelaxProps extends DockSlotProps {
  readonly tr?: TranslateFallback;
  readonly skin?: SkinOverlayController | null;
  readonly getLocale?: () => string;
}

export interface DshLocaleRuntime {
  register(ns: string, dicts: Record<string, Record<string, string>>): () => void;
  register(ns: string, locale: string, dict: Record<string, string>): () => void;
  bind(ns: string): (key: string, params?: Record<string, unknown>) => string;
  getLocale?(): { readonly active: string };
  getSnapshot?(): { readonly active: string };
  subscribe?(fn: () => void): () => void;
}

export interface DshSlotRegistration {
  readonly name: string;
  readonly id: string;
  readonly order?: number;
  readonly locale?: string;
}

export interface DshSlotRegistry {
  inject(slotName: string, factory: () => (() => void) | void): void;
  register<P>(options: DshSlotRegistration, component: React.ComponentType<P>): () => void;
}

export interface DshClientContext {
  effect(fn: () => (() => void) | void, label?: string): void;
  readonly locale: DshLocaleRuntime;
  readonly slots: DshSlotRegistry;
}
