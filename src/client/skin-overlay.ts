/**
 * input: dsh-claude-style home panel DOM (.dsh-claude-home-heat / .dsh-claude-home-panel), locale helpers
 * output: createSkinEgg() SkinOverlayController managing egg, tooltip, game canvas, HUD chips, and clipping
 * pos: third-party skin integration layer isolated from core games and React fallback card
 * (Sync this header and src/client/ARCHITECTURE.md when dsh-claude-style selectors or overlay lifecycle change.)
 */
import { EGG_FALLBACK, EGG_ICON } from './assets.ts';
import {
  BORDER,
  DANGER,
  LABEL,
  RING,
  STRONG,
  blurControl,
  hasBlockingOverlay,
  isEditing,
  isInteractiveFocus,
  readBest,
} from './dom.ts';
import { makeDims } from './heatmap.ts';
import { EN, browserLocale, isZhLocale, scoreText } from './i18n.ts';
import { runLoop } from './games/loop.ts';
import type {
  BoardDims,
  GameMode,
  HudSnapshot,
  LoopHandle,
  SkinOverlayController,
  TranslateFallback,
  ViewMode,
} from './types.ts';

const SKIN_HEAT = '.dsh-claude-home-heat';
const SKIN_CELL = '.dsh-claude-home-heat-cell';
const SKIN_PANEL = '.dsh-claude-home-panel, [data-dsh-claude-home-panel]';
const SKIN_SAMPLE = '.dsh-claude-home-sample, .dsh-claude-home-sample-panel';
const BAND_H = 20;

interface ClipRect {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

interface Measurement {
  readonly dims: BoardDims;
  readonly box: DOMRect;
  readonly surface: string;
  readonly bandH: number;
}

export function createSkinEgg(
  tr: TranslateFallback,
  getLocale?: () => string,
): SkinOverlayController {
  const resolveLocale = typeof getLocale === 'function' ? getLocale : browserLocale;
  const listeners = new Set<() => void>();
  let anchored = false;
  let skinPanelVisible = false;
  let started = false;
  let host: HTMLElement | null = null;
  let layer: HTMLDivElement | null = null;
  let egg: HTMLButtonElement | null = null;
  let tip: HTMLDivElement | null = null;
  let tipTitle: HTMLDivElement | null = null;
  let tipHint: HTMLDivElement | null = null;
  let tipKeys = false;
  let canvas: HTMLCanvasElement | null = null;
  let statusOverlay: HTMLDivElement | null = null;
  let statusTitle: HTMLDivElement | null = null;
  let statusHint: HTMLDivElement | null = null;
  let chips: HTMLDivElement | null = null;
  let band: HTMLDivElement | null = null;
  let back: HTMLButtonElement | null = null;
  let scoreChip: HTMLSpanElement | null = null;
  let livesChip: HTMLSpanElement | null = null;
  let modeChip: HTMLButtonElement | null = null;
  let restartChip: HTMLButtonElement | null = null;
  let dims: BoardDims | null = null;
  let surface = 'var(--dsw-alias-bg-base, #ffffff)';
  let bandH = BAND_H;
  let view: ViewMode = 'idle';
  let loop: LoopHandle | null = null;
  let lastHud: HudSnapshot = { score: 0, best: 0, paused: false, over: false, lives: null };
  let observer: MutationObserver | null = null;
  let resizer: ResizeObserver | null = null;
  let ticker = 0;
  let layoutRaf = 0;
  let misses = 0;

  const notify = (): void => {
    listeners.forEach((fn) => {
      try {
        fn();
      } catch {
        /* a stale subscriber must not break the overlay */
      }
    });
  };

  const subscribe = (fn: () => void): (() => void) => {
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  };

  const isAnchored = (): boolean => anchored;
  const isSkinActive = (): boolean => anchored || skinPanelVisible;

  function isSampleNode(element: Element | null): boolean {
    return !!(element && typeof element.closest === 'function' && element.closest(SKIN_SAMPLE));
  }

  function pageZoom(): number {
    try {
      const attr = document.body?.getAttribute('data-dsh-claude-page-zoom');
      if (attr) {
        const parsed = Number.parseFloat(attr);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
      const raw = document.body ? (window.getComputedStyle(document.body) as CSSStyleDeclaration & { zoom?: string }).zoom || '' : '';
      const factor = Number.parseFloat(raw);
      if (Number.isFinite(factor) && factor > 0) return factor;
    } catch {
      /* ignore */
    }
    return 1;
  }

  function clipRectOf(element: Element | null): ClipRect {
    let left = 0;
    let top = 0;
    let right = window.innerWidth || 0;
    let bottom = window.innerHeight || 0;
    let node = element ? element.parentElement : null;
    while (node && node !== document.documentElement) {
      try {
        const cs = window.getComputedStyle(node);
        const ox = cs.overflowX || cs.overflow || '';
        const oy = cs.overflowY || cs.overflow || '';
        const clipX = /hidden|clip/.test(ox)
          || (/auto|scroll/.test(ox) && node.scrollWidth > node.clientWidth + 1);
        const clipY = /hidden|clip/.test(oy)
          || (/auto|scroll/.test(oy) && node.scrollHeight > node.clientHeight + 1);
        if (clipX || clipY) {
          const rect = node.getBoundingClientRect();
          if (clipX) {
            left = Math.max(left, rect.left);
            right = Math.min(right, rect.right);
          }
          if (clipY) {
            top = Math.max(top, rect.top);
            bottom = Math.min(bottom, rect.bottom);
          }
        }
      } catch {
        /* ignore */
      }
      node = node.parentElement;
    }
    return { left, top, right, bottom };
  }

  function applyStyle(element: HTMLElement, css: Record<string, string>): void {
    const targetStyle = element.style as unknown as Record<string, string>;
    Object.keys(css).forEach((key) => {
      targetStyle[key] = css[key];
    });
    if (element.tagName === 'BUTTON' && !element.style.outlineColor) {
      element.style.outlineColor = RING;
    }
  }

  function surfaceColor(element: Element | null): string {
    let node: Element | null = element;
    while (node) {
      try {
        const color = window.getComputedStyle(node).backgroundColor;
        if (color && color !== 'transparent' && color !== 'rgba(0, 0, 0, 0)') return color;
      } catch {
        /* ignore */
      }
      node = node.parentElement;
    }
    return 'var(--dsw-alias-bg-base, #ffffff)';
  }

  function measure(element?: HTMLElement | null): Measurement | null {
    const target = element || host;
    if (!target) return null;
    const cells = target.querySelectorAll(SKIN_CELL);
    const rawBox = target.getBoundingClientRect();
    const zoom = pageZoom();
    const boxW = rawBox.width / zoom;
    const boxH = rawBox.height / zoom;
    if (!cells.length || boxW < 60 || boxH < 24) return null;
    const first = cells[0].getBoundingClientRect();
    const cell = (first.width || 10 * zoom) / zoom;

    let gapX = NaN;
    let gapY = NaN;
    try {
      const cs = window.getComputedStyle(target);
      gapX = Number.parseFloat(cs.columnGap);
      gapY = Number.parseFloat(cs.rowGap);
    } catch {
      /* fall back to cell scan */
    }
    if (!Number.isFinite(gapX) || !Number.isFinite(gapY)) {
      const scanLimit = Math.min(cells.length, 16);
      for (let i = 1; i < scanLimit; i += 1) {
        const r = cells[i].getBoundingClientRect();
        const dx = (r.left - first.left) / zoom;
        const dy = (r.top - first.top) / zoom;
        if (!Number.isFinite(gapX) && dx > 0.5) gapX = Math.max(0, dx - cell);
        if (!Number.isFinite(gapY) && dy > 0.5) gapY = Math.max(0, dy - cell);
        if (Number.isFinite(gapX) && Number.isFinite(gapY)) break;
      }
    }
    const gx = Number.isFinite(gapX) && gapX >= 0 ? gapX : 3;
    const gy = Number.isFinite(gapY) && gapY >= 0 ? gapY : gx;
    const rows = Math.max(4, Math.round((boxH + gy) / (cell + gy)));
    const colsFromBox = Math.round((boxW + gx) / (cell + gx));
    const cols = Math.max(6, colsFromBox || Math.ceil(cells.length / rows));

    let height = BAND_H;
    try {
      const panel = typeof target.closest === 'function'
        ? (target.closest('.dsh-claude-home-panel') || target.closest('[data-dsh-claude-home-panel]'))
        : null;
      if (panel) {
        const panelBox = panel.getBoundingClientRect();
        const span = (panelBox.bottom - rawBox.bottom) / zoom;
        if (span >= BAND_H && span < 96) height = Math.round(span);
      }
    } catch {
      height = BAND_H;
    }

    return { dims: makeDims(cols, rows, cell, gx), box: rawBox, surface: surfaceColor(target), bandH: height };
  }

  function ensureLayer(): HTMLDivElement {
    if (layer && layer.isConnected) return layer;
    layer = document.createElement('div');
    layer.setAttribute('data-just-relax', 'overlay');
    applyStyle(layer, {
      position: 'absolute',
      left: '0px',
      top: '0px',
      zIndex: '60',
      pointerEvents: 'none',
    });
    document.body.appendChild(layer);
    return layer;
  }

  function eggSpot(): { col: number; row: number } {
    if (!dims) return { col: 0, row: 0 };
    const col = Math.max(0, Math.min(dims.cols - 1, Math.round(dims.cols * 0.34)));
    const row = Math.max(0, Math.min(dims.rows - 1, Math.floor(dims.rows / 2)));
    return { col, row };
  }

  function positionEgg(): void {
    if (!egg || !dims) return;
    const spot = eggSpot();
    applyStyle(egg, {
      left: spot.col * dims.step - 5 + 'px',
      top: spot.row * dims.step - 5 + 'px',
      width: dims.cell + 10 + 'px',
      height: dims.cell + 10 + 'px',
      fontSize: Math.max(10, dims.cell + 2) + 'px',
    });
  }

  function positionTip(): void {
    if (!tip || !dims || !egg) return;
    const spot = eggSpot();
    const top = spot.row * dims.step;
    applyStyle(tip, {
      left: Math.max(0, Math.min(dims.w - 210, spot.col * dims.step - 84)) + 'px',
      top: top > 46 ? top - 46 + 'px' : top + dims.cell + 8 + 'px',
    });
  }

  function positionChips(): void {
    if (!chips || !dims) return;
    if (band) {
      applyStyle(band, {
        left: '0px',
        top: dims.h + 'px',
        width: dims.w + 'px',
        height: bandH + 'px',
        background: surface,
      });
    }
    applyStyle(chips, {
      left: '0px',
      top: dims.h + Math.max(2, Math.round((bandH - 14) / 2)) + 'px',
      width: dims.w + 'px',
    });
  }

  function place(): void {
    if (!host || !layer || !dims) return;
    const zoom = pageZoom();
    const box = host.getBoundingClientRect();
    const clip = clipRectOf(host);
    const layerLeft = (box.left + window.scrollX) / zoom;
    const layerTop = (box.top + window.scrollY) / zoom;
    const clipLeft = (clip.left + window.scrollX) / zoom;
    const clipTop = (clip.top + window.scrollY) / zoom;
    const clipRight = (clip.right + window.scrollX) / zoom;
    const clipBottom = (clip.bottom + window.scrollY) / zoom;
    const layerRight = layerLeft + dims.w;
    const layerBottom = layerTop + dims.h;

    let clipPath = '';
    if (clipTop > layerTop - 80 || clipBottom < layerBottom + bandH + 10
      || clipLeft > layerLeft - 20 || clipRight < layerRight + 20) {
      const insetTop = Math.round(clipTop - layerTop);
      const insetRight = Math.round(layerRight - clipRight);
      const insetBottom = Math.round(layerBottom - clipBottom);
      const insetLeft = Math.round(clipLeft - layerLeft);
      clipPath = 'inset(' + insetTop + 'px ' + insetRight + 'px ' + insetBottom + 'px ' + insetLeft + 'px)';
    }

    applyStyle(layer, {
      left: layerLeft + 'px',
      top: layerTop + 'px',
      width: dims.w + 'px',
      height: dims.h + 'px',
      clipPath,
    });
    if (canvas) canvas.style.background = surface;
    if (egg) positionEgg();
    if (tip && tip.style.display !== 'none') positionTip();
    if (chips) {
      chips.style.width = dims.w + 'px';
      positionChips();
    }
  }

  function syncTipCopy(): void {
    if (!tipTitle || !tipHint) return;
    tipTitle.textContent = tr('egg.title', EN['egg.title']);
    tipTitle.style.fontStyle = isZhLocale(resolveLocale()) ? 'normal' : 'italic';
    tipHint.textContent = tr('egg.hint', EN['egg.hint']);
  }

  function onTipKey(event: KeyboardEvent): void {
    if (event.key !== 'Enter' || event.metaKey || event.ctrlKey || event.altKey) return;
    if (isEditing(event) || hasBlockingOverlay() || isInteractiveFocus(egg)) return;
    event.preventDefault();
    event.stopPropagation();
    startGame('snake');
  }

  function showTip(): void {
    if (!tip || !tip.isConnected) {
      tip = document.createElement('div');
      applyStyle(tip, {
        position: 'absolute',
        padding: '6px 9px',
        borderRadius: '8px',
        border: BORDER,
        background: 'var(--dsw-alias-bg-overlay, #ffffff)',
        boxShadow: '0 8px 22px rgba(0, 0, 0, 0.16)',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        zIndex: '2',
      });
      tipTitle = document.createElement('div');
      applyStyle(tipTitle, {
        fontStyle: isZhLocale(resolveLocale()) ? 'normal' : 'italic',
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: '13px',
        color: STRONG,
      });
      tipHint = document.createElement('div');
      applyStyle(tipHint, { marginTop: '2px', fontSize: '11px', color: LABEL });
      tip.appendChild(tipTitle);
      tip.appendChild(tipHint);
      ensureLayer().appendChild(tip);
    }
    syncTipCopy();
    tip.style.display = 'block';
    positionTip();
    if (!tipKeys) {
      tipKeys = true;
      window.addEventListener('keydown', onTipKey, true);
    }
  }

  function hideTip(): void {
    if (tip) tip.style.display = 'none';
    if (tipKeys) {
      tipKeys = false;
      window.removeEventListener('keydown', onTipKey, true);
    }
  }

  function buildIdle(): void {
    if (!layer || !dims) return;
    clearPlay();
    if (egg && egg.isConnected) return;
    egg = document.createElement('button');
    egg.type = 'button';
    const glyph = document.createElement('img');
    glyph.src = EGG_ICON;
    glyph.alt = '';
    glyph.draggable = false;
    const glyphSize = dims.cell;
    applyStyle(glyph, {
      width: glyphSize + 'px',
      height: glyphSize + 'px',
      objectFit: 'contain',
      display: 'block',
      pointerEvents: 'none',
    });
    glyph.addEventListener('error', () => {
      if (glyph.parentNode) glyph.parentNode.removeChild(glyph);
      if (egg) egg.textContent = EGG_FALLBACK;
    });
    egg.appendChild(glyph);
    egg.setAttribute('aria-label', tr('egg.label', EN['egg.label']));
    egg.setAttribute('data-window-drag-controls', '');
    applyStyle(egg, {
      position: 'absolute',
      padding: '0',
      margin: '0',
      border: '0',
      background: 'transparent',
      cursor: 'pointer',
      lineHeight: '1',
      pointerEvents: 'auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    });
    egg.addEventListener('mouseenter', showTip);
    egg.addEventListener('mouseleave', hideTip);
    egg.addEventListener('focus', showTip);
    egg.addEventListener('blur', hideTip);
    egg.addEventListener('click', () => startGame('snake'));
    layer.appendChild(egg);
    positionEgg();
  }

  function clearIdle(): void {
    if (egg && egg.parentNode) egg.parentNode.removeChild(egg);
    egg = null;
    hideTip();
  }

  function ensureChips(): void {
    if (chips && chips.isConnected) return;
    const targetLayer = ensureLayer();

    band = document.createElement('div');
    band.setAttribute('data-just-relax', 'band');
    applyStyle(band, {
      position: 'absolute',
      left: '0px',
      display: 'block',
      pointerEvents: 'none',
      borderRadius: '0 0 4px 4px',
    });
    targetLayer.appendChild(band);

    chips = document.createElement('div');
    chips.setAttribute('data-window-drag-controls', '');
    applyStyle(chips, {
      position: 'absolute',
      left: '0px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: '6px',
      pointerEvents: 'none',
      fontSize: '10px',
      lineHeight: '14px',
      color: LABEL,
    });

    scoreChip = document.createElement('span');
    applyStyle(scoreChip, {
      pointerEvents: 'auto',
      padding: '1px 6px',
      borderRadius: '999px',
      background: 'color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)',
      whiteSpace: 'nowrap',
    });
    scoreChip.textContent = scoreText(tr, lastHud);

    livesChip = document.createElement('span');
    applyStyle(livesChip, {
      pointerEvents: 'none',
      color: DANGER,
      fontSize: '10px',
      letterSpacing: '1px',
      lineHeight: '14px',
      whiteSpace: 'nowrap',
      display: 'none',
    });

    modeChip = document.createElement('button');
    modeChip.type = 'button';
    applyStyle(modeChip, {
      border: BORDER,
      background: 'color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)',
      borderRadius: '999px',
      padding: '1px 7px',
      cursor: 'pointer',
      fontSize: '10px',
      color: LABEL,
      fontFamily: 'inherit',
      pointerEvents: 'auto',
      whiteSpace: 'nowrap',
    });
    modeChip.addEventListener('click', () => startGame(view === 'snake' ? 'breakout' : 'snake'));

    back = document.createElement('button');
    back.type = 'button';
    back.textContent = '\u2190 ' + tr('back', EN.back);
    applyStyle(back, {
      border: '0',
      background: 'color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)',
      borderRadius: '999px',
      padding: '1px 7px',
      cursor: 'pointer',
      fontSize: '10px',
      color: LABEL,
      fontFamily: 'inherit',
      pointerEvents: 'auto',
      whiteSpace: 'nowrap',
    });
    back.addEventListener('click', exitGame);

    restartChip = document.createElement('button');
    restartChip.type = 'button';
    restartChip.textContent = tr('restart', EN.restart);
    applyStyle(restartChip, {
      border: BORDER,
      background: 'color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)',
      borderRadius: '999px',
      padding: '1px 7px',
      cursor: 'pointer',
      fontSize: '10px',
      color: STRONG,
      fontFamily: 'inherit',
      pointerEvents: 'auto',
      whiteSpace: 'nowrap',
      display: 'none',
    });
    restartChip.addEventListener('click', () => {
      if (view !== 'idle') startGame(view);
    });

    chips.appendChild(restartChip);
    chips.appendChild(scoreChip);
    chips.appendChild(livesChip);
    chips.appendChild(modeChip);
    chips.appendChild(back);
    targetLayer.appendChild(chips);
    positionChips();
  }

  function ensureStatusOverlay(): void {
    if (statusOverlay && statusOverlay.isConnected) return;
    const targetLayer = ensureLayer();
    statusOverlay = document.createElement('div');
    statusOverlay.setAttribute('data-just-relax', 'status');
    applyStyle(statusOverlay, {
      position: 'absolute',
      inset: '0',
      pointerEvents: 'none',
      display: 'none',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2px',
      background: 'color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 74%, transparent)',
      borderRadius: '6px',
      zIndex: '1',
    });
    statusTitle = document.createElement('div');
    applyStyle(statusTitle, { fontSize: '13px', fontWeight: '600', color: STRONG });
    statusHint = document.createElement('div');
    applyStyle(statusHint, { fontSize: '11px', color: LABEL });
    statusOverlay.appendChild(statusTitle);
    statusOverlay.appendChild(statusHint);
    targetLayer.appendChild(statusOverlay);
  }

  function syncChips(): void {
    if (chips) {
      if (back) back.textContent = '\u2190 ' + tr('back', EN.back);
      if (modeChip) {
        modeChip.textContent = view === 'snake'
          ? tr('switch.breakout', EN['switch.breakout'])
          : tr('switch.snake', EN['switch.snake']);
      }
      if (scoreChip) {
        scoreChip.textContent = scoreText(tr, lastHud);
        scoreChip.title = view === 'snake'
          ? tr('hint.snake', EN['hint.snake'])
          : tr('hint.breakout', EN['hint.breakout']);
      }
      if (restartChip) {
        restartChip.textContent = tr('restart', EN.restart);
        restartChip.style.display = lastHud.over ? 'inline-block' : 'none';
      }
      if (livesChip) {
        const left = lastHud.lives;
        const show = typeof left === 'number' && left > 0;
        livesChip.textContent = show ? '\u2665'.repeat(left) : '';
        livesChip.style.display = show ? 'inline-block' : 'none';
      }
    }
    if (statusOverlay && statusTitle && statusHint) {
      if (lastHud.over) {
        statusTitle.textContent = tr('over', EN.over);
        statusHint.textContent = tr('over.hint', EN['over.hint']);
        statusHint.style.display = 'block';
        statusOverlay.style.display = 'flex';
      } else if (lastHud.paused) {
        statusTitle.textContent = tr('pause', EN.pause);
        statusHint.textContent = '';
        statusHint.style.display = 'none';
        statusOverlay.style.display = 'flex';
      } else {
        statusOverlay.style.display = 'none';
      }
    }
  }

  function refreshLocale(): void {
    if (egg) egg.setAttribute('aria-label', tr('egg.label', EN['egg.label']));
    syncTipCopy();
    syncChips();
  }

  function clearPlay(): void {
    if (loop) {
      loop.destroy();
      loop = null;
    }
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
    if (statusOverlay && statusOverlay.parentNode) statusOverlay.parentNode.removeChild(statusOverlay);
    statusOverlay = null;
    statusTitle = null;
    statusHint = null;
    if (chips && chips.parentNode) chips.parentNode.removeChild(chips);
    chips = null;
    if (band && band.parentNode) band.parentNode.removeChild(band);
    band = null;
    back = null;
    scoreChip = null;
    livesChip = null;
    modeChip = null;
    restartChip = null;
    view = 'idle';
  }

  function startGame(mode: GameMode): void {
    if (!layer || !dims) return;
    blurControl();
    hideTip();
    clearIdle();
    clearPlay();
    view = mode;
    lastHud = { score: 0, best: readBest(mode), paused: false, over: false, lives: mode === 'breakout' ? 3 : null };

    canvas = document.createElement('canvas');
    canvas.setAttribute('data-window-drag-exclude', '');
    applyStyle(canvas, {
      position: 'absolute',
      left: '0px',
      top: '0px',
      display: 'block',
      borderRadius: '6px',
      background: surface,
      pointerEvents: 'auto',
      cursor: 'default',
    });
    layer.appendChild(canvas);

    ensureStatusOverlay();
    ensureChips();
    syncChips();

    loop = runLoop(canvas, dims, mode, {
      onHud: (hud) => {
        lastHud = hud;
        syncChips();
      },
      onExit: exitGame,
      onRestart: () => {
        if (view !== 'idle') startGame(view);
      },
    });

    if (!loop) {
      clearPlay();
      buildIdle();
    }
  }

  function exitGame(): void {
    clearPlay();
    buildIdle();
  }

  function detachLayer(): void {
    clearIdle();
    if (tip && tip.parentNode) tip.parentNode.removeChild(tip);
    tip = null;
    tipTitle = null;
    tipHint = null;
    if (statusOverlay && statusOverlay.parentNode) statusOverlay.parentNode.removeChild(statusOverlay);
    statusOverlay = null;
    statusTitle = null;
    statusHint = null;
    if (chips && chips.parentNode) chips.parentNode.removeChild(chips);
    chips = null;
    if (band && band.parentNode) band.parentNode.removeChild(band);
    band = null;
    if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
    layer = null;
    dims = null;
  }

  function abandon(): void {
    host = null;
    if (resizer) {
      resizer.disconnect();
      resizer = null;
    }
    if (view !== 'idle') clearPlay();
    detachLayer();
    if (anchored) {
      anchored = false;
      notify();
    }
  }

  function onScreen(element: Element | null): boolean {
    if (!element || !element.isConnected || isSampleNode(element)) return false;
    try {
      const cs = window.getComputedStyle(element);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    } catch {
      /* ignore */
    }
    const box = element.getBoundingClientRect();
    if (box.width <= 60 || box.height <= 20) return false;
    const clip = clipRectOf(element);
    const visW = Math.min(box.right, clip.right) - Math.max(box.left, clip.left);
    const visH = Math.min(box.bottom, clip.bottom) - Math.max(box.top, clip.top);
    return visW > 40 && visH > 16;
  }

  function findVisible(selector: string): HTMLElement | null {
    try {
      const nodes = document.querySelectorAll(selector);
      for (let i = 0; i < nodes.length; i += 1) {
        if (onScreen(nodes[i])) return nodes[i] as HTMLElement;
      }
    } catch {
      return null;
    }
    return null;
  }

  function missOnce(): void {
    misses += 1;
    if (misses < 3) return;
    misses = 0;
    abandon();
  }

  let scheduleRelayout: () => void = () => {};

  function sync(): void {
    if (!started) return;
    const panelNow = !!findVisible(SKIN_PANEL);
    if (panelNow !== skinPanelVisible) {
      skinPanelVisible = panelNow;
      notify();
    }
    const next = findVisible(SKIN_HEAT);
    if (!next) {
      missOnce();
      return;
    }
    const measured = measure(next);
    if (!measured) {
      missOnce();
      return;
    }
    misses = 0;
    if (next !== host) {
      host = next;
      if (resizer) resizer.disconnect();
      if (typeof ResizeObserver === 'function') {
        resizer = new ResizeObserver(() => scheduleRelayout());
        resizer.observe(host);
      }
    }
    const shape = measured.dims;
    const reshaped = !!dims
      && (Math.abs(shape.cell - dims.cell) > 0.5 || shape.cols !== dims.cols || shape.rows !== dims.rows);
    dims = shape;
    surface = measured.surface;
    bandH = measured.bandH || BAND_H;
    ensureLayer();
    place();
    if (!anchored) {
      anchored = true;
      notify();
    }
    if (view === 'idle') buildIdle();
    else if (reshaped) startGame(view);
  }

  function isOwnMutation(records: MutationRecord[]): boolean {
    if (!layer || !Array.isArray(records) || !records.length) return false;
    for (let i = 0; i < records.length; i += 1) {
      const record = records[i];
      if (layer.contains(record.target)) continue;
      if (record.target === document.body) {
        let ownOnly = true;
        for (let j = 0; j < record.addedNodes.length; j += 1) {
          if (record.addedNodes[j] !== layer) {
            ownOnly = false;
            break;
          }
        }
        for (let j = 0; ownOnly && j < record.removedNodes.length; j += 1) {
          if (record.removedNodes[j] !== layer) {
            ownOnly = false;
            break;
          }
        }
        if (ownOnly) continue;
      }
      return false;
    }
    return true;
  }

  function start(): () => void {
    if (started) return () => {};
    if (typeof document === 'undefined' || !document.body) return () => {};
    started = true;
    const runSync = (): void => {
      layoutRaf = 0;
      try {
        sync();
      } catch {
        /* never let a layout pass break the host page */
      }
    };
    scheduleRelayout = (): void => {
      if (!started || layoutRaf) return;
      if (typeof window.requestAnimationFrame === 'function') {
        layoutRaf = window.requestAnimationFrame(runSync);
      } else {
        runSync();
      }
    };
    const onMutation = (records: MutationRecord[]): void => {
      if (isOwnMutation(records)) return;
      scheduleRelayout();
    };
    runSync();
    if (typeof MutationObserver === 'function') {
      observer = new MutationObserver(onMutation);
      observer.observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('resize', scheduleRelayout);
    document.addEventListener('scroll', scheduleRelayout, true);
    ticker = window.setInterval(scheduleRelayout, 600);
    return () => {
      started = false;
      if (layoutRaf && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(layoutRaf);
      }
      layoutRaf = 0;
      window.clearInterval(ticker);
      window.removeEventListener('resize', scheduleRelayout);
      document.removeEventListener('scroll', scheduleRelayout, true);
      if (observer) observer.disconnect();
      if (resizer) resizer.disconnect();
      observer = null;
      resizer = null;
      host = null;
      clearPlay();
      detachLayer();
      anchored = false;
      skinPanelVisible = false;
    };
  }

  return {
    start,
    subscribe,
    isAnchored,
    isSkinActive,
    refreshLocale,
    hasSkin(): boolean {
      return !!findVisible(SKIN_PANEL) || !!findVisible(SKIN_HEAT);
    },
  };
}
