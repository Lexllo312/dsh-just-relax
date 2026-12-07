/**
 * input: HTMLCanvasElement, BoardDims, GameMode, LoopHooks
 * output: runLoop() driving rAF stepping, DPR scaling, localStorage high scores, and guarded keyboard dispatch
 * pos: shared game runtime host for both dock-card and skin-overlay modes
 * (Sync this header and src/client/games/ARCHITECTURE.md when loop lifecycle changes.)
 */
import { BALL, RICE } from '../assets.ts';
import { hasBlockingOverlay, isEditing, readBest, writeBest } from '../dom.ts';
import type { BoardDims, GameMode, LoopHandle, LoopHooks, MiniGame } from '../types.ts';
import { createBreakout } from './breakout.ts';
import { createSnake } from './snake.ts';

export function runLoop(
  canvas: HTMLCanvasElement,
  dims: BoardDims,
  mode: GameMode,
  hooks: LoopHooks,
): LoopHandle | null {
  const context = canvas.getContext('2d');
  if (!context) return null;
  if (mode === 'snake') RICE.ensure();
  else BALL.ensure();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(dims.w * dpr);
  canvas.height = Math.round(dims.h * dpr);
  canvas.style.width = dims.w + 'px';
  canvas.style.height = dims.h + 'px';
  context.setTransform(dpr, 0, 0, dpr, 0, 0);

  const game: MiniGame = mode === 'snake' ? createSnake(dims) : createBreakout(dims);
  let live = true;
  let raf = 0;
  let last = performance.now();

  const publish = (): void => {
    const stored = readBest(mode);
    if (game.score > stored) writeBest(mode, game.score);
    hooks.onHud({
      score: game.score,
      best: Math.max(stored, game.score),
      paused: game.paused,
      over: game.over,
      lives: typeof game.lives === 'number' ? game.lives : null,
    });
  };

  const frame = (now: number): void => {
    if (!live) return;
    const dt = Math.min(now - last, 250);
    last = now;
    game.step(dt);
    game.draw(context, canvas);
    if (game.dirty) {
      game.clearDirty();
      publish();
    }
    raf = window.requestAnimationFrame(frame);
  };

  raf = window.requestAnimationFrame(frame);
  game.clearDirty();
  publish();

  const onKeyDown = (event: KeyboardEvent): void => {
    if (isEditing(event) || hasBlockingOverlay()) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      hooks.onExit();
      return;
    }
    if (game.over && (event.key === 'r' || event.key === 'R')) {
      event.preventDefault();
      hooks.onRestart();
      return;
    }
    if (game.down(event)) event.preventDefault();
  };

  const onKeyUp = (event: KeyboardEvent): void => {
    game.up(event);
  };

  const onBlur = (): void => {
    game.release();
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  return {
    destroy(): void {
      live = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    },
  };
}
