/**
 * input: DOM / Canvas / CSS design tokens (--dsw-alias-*)
 * output: theme palette cache, canvas board painting, keyboard/overlay guards, localStorage scores
 * pos: browser environment utilities shared across games, dock card, and skin overlay
 * (Sync this header and src/client/ARCHITECTURE.md when DOM helpers change.)
 */
import type { BoardDims, GameMode } from './types.ts';

export const BORDER = '1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.24))';
export const LABEL = 'var(--dsw-alias-label-secondary, #8a8f98)';
export const STRONG = 'var(--dsw-alias-label-primary, #1f2328)';
export const DANGER = 'var(--dsw-alias-state-error-primary, #e04b4b)';
export const RING = 'var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, #4d6bfe))';

const STORAGE: Record<GameMode, string> = {
  snake: 'dsh.justRelax.snake.best',
  breakout: 'dsh.justRelax.breakout.best',
};

export function readBest(mode: GameMode): number {
  try {
    const value = Number(window.localStorage.getItem(STORAGE[mode]));
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

export function writeBest(mode: GameMode, value: number): void {
  try {
    window.localStorage.setItem(STORAGE[mode], String(value));
  } catch {
    /* private mode: scores stay in memory only */
  }
}

export interface ThemePalette {
  readonly ink: string;
  readonly brand: string;
  readonly good: string;
  readonly bad: string;
}

const PALETTE_CACHE = new WeakMap<HTMLCanvasElement, { at: number; colors: ThemePalette }>();

/* Every game colour comes from the theme and is cached briefly per canvas
   so theme switches stay live without forcing 240 style lookups per second. */
export function palette(canvas: HTMLCanvasElement): ThemePalette {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const cached = PALETTE_CACHE.get(canvas);
  if (cached && now - cached.at < 250) return cached.colors;
  let styles: CSSStyleDeclaration | null = null;
  try {
    styles = window.getComputedStyle(canvas);
  } catch {
    styles = null;
  }
  const pick = (name: string, fallback: string): string => {
    if (!styles) return fallback;
    const value = styles.getPropertyValue(name).trim();
    return value || fallback;
  };
  const colors: ThemePalette = {
    ink: pick('--dsw-alias-label-primary', '#3a3f47'),
    brand: pick('--dsw-alias-state-business-primary', pick('--dsw-alias-brand-primary', '#4d6bfe')),
    good: pick('--dsw-alias-state-success-primary', '#3f9d63'),
    bad: pick('--dsw-alias-state-error-primary', '#e04b4b'),
  };
  PALETTE_CACHE.set(canvas, { at: now, colors });
  return colors;
}

/* A keystroke aimed at an editable field belongs to that field, never to a game. */
export function isEditing(event: { target?: EventTarget | null } | null | undefined): boolean {
  const target = event?.target as (HTMLElement | null | undefined);
  if (!target) return false;
  if (target.isContentEditable === true) return true;
  if (typeof target.closest === 'function' && target.closest('[contenteditable="true"], [contenteditable=""]')) {
    return true;
  }
  return typeof target.tagName === 'string'
    && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName.toUpperCase());
}

export function hasBlockingOverlay(): boolean {
  try {
    if (typeof document === 'undefined') return false;
    const overlays = document.querySelectorAll(
      '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"]',
    );
    for (let i = 0; i < overlays.length; i += 1) {
      const el = overlays[i] as HTMLElement;
      if (typeof el.closest === 'function' && el.closest('[data-just-relax]')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function isInteractiveFocus(allowedElement: HTMLElement | null): boolean {
  try {
    const active = document.activeElement as HTMLElement | null;
    if (!active || active === document.body || active === document.documentElement) return false;
    if (allowedElement && (active === allowedElement || allowedElement.contains(active))) return false;
    if (active.isContentEditable === true) return true;
    if (typeof active.matches === 'function') {
      return active.matches('button, a[href], input, textarea, select, [role="button"], [role="menuitem"], [role="option"], [tabindex]');
    }
  } catch {
    return false;
  }
  return false;
}

export function blurControl(): void {
  try {
    const active = document.activeElement as HTMLElement | null;
    if (active && active !== document.body && typeof active.blur === 'function') {
      active.blur();
    }
  } catch {
    /* ignore */
  }
}

export function roundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

export function paintBoard(context: CanvasRenderingContext2D, dims: BoardDims, ink: string): void {
  context.globalAlpha = 0.08;
  context.fillStyle = ink;
  for (let y = 0; y < dims.rows; y += 1) {
    for (let x = 0; x < dims.cols; x += 1) {
      roundRect(context, x * dims.step, y * dims.step, dims.cell, dims.cell, 2);
      context.fill();
    }
  }
  context.globalAlpha = 1;
}
