/**
 * input: React (external), DSH conversation.input.dock slot props, SkinOverlayController
 * output: JustRelax React component (fallback blank-session heatmap + embedded Snake/Breakout card)
 * pos: React UI host mounted into conversation.input.dock when dsh-claude-style's panel is absent
 * (Sync this header and src/client/ARCHITECTURE.md when dock-card UI changes.)
 */
import * as React from 'react';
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
import {
  DOCK,
  HEAT_FUTURE,
  collectActivity,
  dayAt,
  dayKey,
  gridStart,
  heatFill,
  levelForCount,
  levelOf,
  monthMarks,
} from './heatmap.ts';
import { EN, browserLocale, isZhLocale, scoreText } from './i18n.ts';
import { runLoop } from './games/loop.ts';
import type {
  DshSessionListState,
  DshSessionSnapshot,
  GameMode,
  HudSnapshot,
  JustRelaxProps,
  ViewMode,
} from './types.ts';

const h = React.createElement;
const { useEffect, useMemo, useRef, useState } = React;

const S: Record<string, React.CSSProperties> = {
  wrap: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: '2px var(--dsh-composer-side-clearance, 16px) 6px',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: '8px 10px 6px',
    borderRadius: 12,
    border: BORDER,
    background: 'transparent',
    position: 'relative',
  },
  scroller: { maxWidth: '100%', overflowX: 'auto', overflowY: 'hidden' },
  boardWrap: { position: 'relative', width: DOCK.w, height: DOCK.h },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(' + DOCK.cols + ', ' + DOCK.cell + 'px)',
    gridAutoRows: DOCK.cell + 'px',
    gap: DOCK.gap + 'px',
    width: DOCK.w,
    height: DOCK.h,
  },
  cell: { display: 'block', width: DOCK.cell, height: DOCK.cell, borderRadius: 2 },
  egg: {
    width: DOCK.cell,
    height: DOCK.cell,
    padding: 0,
    margin: 0,
    border: 0,
    background: 'transparent',
    cursor: 'pointer',
    fontSize: 11,
    lineHeight: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    outlineColor: RING,
  },
  eggIcon: { width: '100%', height: '100%', objectFit: 'contain', display: 'block', pointerEvents: 'none' },
  months: { position: 'relative', width: DOCK.w, height: 12 },
  month: {
    position: 'absolute',
    top: 0,
    fontSize: 10,
    lineHeight: '12px',
    color: LABEL,
    whiteSpace: 'nowrap',
    transform: 'translateX(-3px)',
  },
  tooltip: {
    position: 'absolute',
    bottom: 'calc(100% + 8px)',
    left: 18 * DOCK.step - 96,
    zIndex: 30,
    padding: '7px 10px',
    borderRadius: 8,
    border: BORDER,
    background: 'var(--dsw-alias-bg-overlay, #ffffff)',
    boxShadow: '0 8px 22px rgba(0, 0, 0, 0.14)',
    pointerEvents: 'none',
    whiteSpace: 'nowrap',
  },
  tooltipTitle: {
    fontStyle: 'italic',
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: 13,
    color: STRONG,
  },
  tooltipHint: { marginTop: 2, fontSize: 11, color: LABEL },
  head: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  back: {
    border: 0,
    background: 'transparent',
    padding: 0,
    cursor: 'pointer',
    fontSize: 11,
    color: LABEL,
    fontFamily: 'inherit',
    outlineColor: RING,
  },
  chip: {
    border: BORDER,
    background: 'transparent',
    borderRadius: 999,
    padding: '1px 8px',
    cursor: 'pointer',
    fontSize: 11,
    color: LABEL,
    fontFamily: 'inherit',
    outlineColor: RING,
  },
  foot: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    fontSize: 11,
    color: LABEL,
  },
  hint: { opacity: 0.85, textAlign: 'right' },
  scoreRow: { display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 },
  lives: { color: DANGER, fontSize: 11, letterSpacing: '1px', lineHeight: 1 },
  restart: {
    border: BORDER,
    background: 'transparent',
    borderRadius: 999,
    padding: '1px 8px',
    cursor: 'pointer',
    fontSize: 11,
    color: STRONG,
    fontFamily: 'inherit',
    outlineColor: RING,
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    background: 'color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 74%, transparent)',
    borderRadius: 6,
    zIndex: 3,
  },
  overTitle: { fontSize: 13, fontWeight: 600, color: STRONG },
  overHint: { fontSize: 11, color: LABEL },
};

const noopSessionsHook = (_selector: (snapshot: DshSessionListState) => unknown): unknown => null;
const noopSessionHook = (_selector: (snapshot: DshSessionSnapshot) => boolean | null): boolean | null => null;
const selectSessions = (snapshot: DshSessionListState): unknown =>
  (snapshot && typeof snapshot === 'object' ? (snapshot.byId || snapshot) : null);
const selectSessionBlank = (snapshot: DshSessionSnapshot): boolean | null =>
  (snapshot && typeof snapshot.blank === 'boolean' ? snapshot.blank : null);

export function JustRelax(rawProps: JustRelaxProps): React.ReactElement | null {
  const props: JustRelaxProps = rawProps || {};
  const skin = props.skin || null;
  const getLocale = typeof props.getLocale === 'function' ? props.getLocale : browserLocale;
  const tr = (key: string, fallback: string): string => {
    if (typeof props.t === 'function') {
      try {
        const value = props.t(key);
        if (typeof value === 'string' && value.length > 0 && value !== key) return value;
      } catch {
        /* fall through */
      }
    }
    if (typeof props.tr === 'function') return props.tr(key, fallback);
    return fallback;
  };

  // Hooks must always run unconditionally in the same order every render.
  const useSessionsHook: (selector: (snapshot: DshSessionListState) => unknown) => unknown =
    typeof props.useSessions === 'function' ? props.useSessions : noopSessionsHook;
  const useSessionHook: (selector: (snapshot: DshSessionSnapshot) => boolean | null) => boolean | null =
    typeof props.useSession === 'function' ? props.useSession : noopSessionHook;
  const sessionsSnapshot = useSessionsHook(selectSessions);
  const selectedBlank = useSessionHook(selectSessionBlank);

  const [view, setView] = useState<ViewMode>('idle');
  const [run, setRun] = useState<number>(0);
  const [hud, setHud] = useState<HudSnapshot>({ score: 0, best: 0, paused: false, over: false, lives: null });
  const [hover, setHover] = useState<boolean>(false);
  const [iconFailed, setIconFailed] = useState<boolean>(false);
  const [skinActive, setSkinActive] = useState<boolean>(() => (skin ? !!skin.isSkinActive() : false));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const eggRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!skin || typeof skin.subscribe !== 'function') return undefined;
    setSkinActive(!!skin.isSkinActive());
    return skin.subscribe(() => setSkinActive(!!skin.isSkinActive()));
  }, [skin]);

  const locale = getLocale();
  const zhLike = isZhLocale(locale);

  const world = useMemo(() => gridStart(), []);
  const activity = useMemo(() => collectActivity(sessionsSnapshot), [sessionsSnapshot]);
  const marks = useMemo(() => monthMarks(locale, world.start, DOCK.cols), [locale, world]);

  const cells = useMemo(() => {
    const out: Array<{ x: number; y: number; level: number; future: boolean; egg: boolean }> = [];
    const live = activity.total > 0;
    for (let y = 0; y < DOCK.rows; y += 1) {
      for (let x = 0; x < DOCK.cols; x += 1) {
        const day = dayAt(world.start, x, y);
        const future = day.getTime() > world.today.getTime();
        const level = future ? 0
          : (live ? levelForCount(activity.counts[dayKey(day)] || 0) : levelOf(x, y));
        out.push({ x, y, level, future, egg: x === 18 && y === 3 });
      }
    }
    return out;
  }, [activity, world]);

  const start = (mode: GameMode): void => {
    blurControl();
    setHud({ score: 0, best: readBest(mode), paused: false, over: false, lives: mode === 'breakout' ? 3 : null });
    setRun((value) => value + 1);
    setHover(false);
    setView(mode);
  };

  useEffect(() => {
    if (!hover || view !== 'idle') return undefined;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key !== 'Enter' || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditing(event) || hasBlockingOverlay() || isInteractiveFocus(eggRef.current)) return;
      event.preventDefault();
      event.stopPropagation();
      start('snake');
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [hover, view]);

  useEffect(() => {
    if (view === 'idle') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const loop = runLoop(canvas, DOCK, view, {
      onHud: setHud,
      onExit: () => setView('idle'),
      onRestart: () => setRun((value) => value + 1),
    });
    if (!loop) return undefined;
    return () => loop.destroy();
  }, [view, run]);

  const blank = typeof selectedBlank === 'boolean'
    ? selectedBlank
    : (props.session && typeof props.session.blank === 'boolean' ? props.session.blank : null);

  if (skinActive || blank !== true) return null;

  if (view === 'idle') {
    return h(
      'div',
      { style: S.wrap, 'data-just-relax': 'dock' },
      h(
        'div',
        { style: S.card, 'data-window-drag-controls': '' },
        hover
          ? h(
              'div',
              { style: S.tooltip },
              h(
                'div',
                { style: Object.assign({}, S.tooltipTitle, { fontStyle: zhLike ? 'normal' : 'italic' }) },
                tr('egg.title', EN['egg.title']),
              ),
              h('div', { style: S.tooltipHint }, tr('egg.hint', EN['egg.hint'])),
            )
          : null,
        h(
          'div',
          { style: S.scroller },
          h(
            'div',
            { style: S.boardWrap },
            h(
              'div',
              { style: S.grid, role: 'presentation' },
              cells.map((cell) =>
                cell.egg
                  ? h(
                      'button',
                      {
                        key: 'egg',
                        ref: eggRef,
                        type: 'button',
                        'aria-label': tr('egg.label', EN['egg.label']),
                        title: tr('egg.title', EN['egg.title']),
                        onClick: () => start('snake'),
                        onFocus: () => setHover(true),
                        onBlur: () => setHover(false),
                        onMouseEnter: () => setHover(true),
                        onMouseLeave: () => setHover(false),
                        style: S.egg,
                      },
                      iconFailed
                        ? EGG_FALLBACK
                        : h('img', {
                            src: EGG_ICON,
                            alt: '',
                            draggable: false,
                            onError: () => setIconFailed(true),
                            style: S.eggIcon,
                          }),
                    )
                  : h('span', {
                      key: cell.x + ':' + cell.y,
                      'data-level': cell.level,
                      'data-future': cell.future ? '' : undefined,
                      style: Object.assign({}, S.cell, {
                        background: cell.future ? HEAT_FUTURE : heatFill(cell.level),
                      }),
                    }),
              ),
            ),
          ),
          h(
            'div',
            { style: Object.assign({}, S.months, { marginTop: 6 }) },
            marks.map((mark) =>
              h('span', { key: mark.col, style: Object.assign({}, S.month, { left: mark.col * DOCK.step }) }, mark.text),
            ),
          ),
        ),
      ),
    );
  }

  return h(
    'div',
    { style: S.wrap, 'data-just-relax': 'dock' },
    h(
      'div',
      { style: S.card, 'data-window-drag-controls': '' },
      h(
        'div',
        { style: S.head },
        h('button', { type: 'button', style: S.back, onClick: () => setView('idle') }, '\u2190 ' + tr('back', EN.back)),
        h(
          'button',
          { type: 'button', style: S.chip, onClick: () => start(view === 'snake' ? 'breakout' : 'snake') },
          view === 'snake' ? tr('switch.breakout', EN['switch.breakout']) : tr('switch.snake', EN['switch.snake']),
        ),
      ),
      h(
        'div',
        { style: S.scroller },
        h(
          'div',
          { style: S.boardWrap },
          h('canvas', {
            ref: canvasRef,
            'data-window-drag-exclude': '',
            style: {
              width: DOCK.w,
              height: DOCK.h,
              display: 'block',
              borderRadius: 6,
              cursor: 'default',
            },
          }),
          hud.over
            ? h(
                'div',
                { style: S.overlay },
                h('div', { style: S.overTitle }, tr('over', EN.over)),
                h('div', { style: S.overHint }, tr('over.hint', EN['over.hint'])),
              )
            : hud.paused
              ? h('div', { style: S.overlay }, h('div', { style: S.overTitle }, tr('pause', EN.pause)))
              : null,
        ),
      ),
      h(
        'div',
        { style: S.foot },
        h(
          'span',
          { style: S.scoreRow },
          hud.over
            ? h(
                'button',
                { type: 'button', style: S.restart, onClick: () => start(view) },
                tr('restart', EN.restart),
              )
            : null,
          h('span', null, scoreText(tr, hud)),
          hud.lives !== null && hud.lives > 0
            ? h('span', { style: S.lives }, '\u2665'.repeat(hud.lives))
            : null,
        ),
        h(
          'span',
          { style: S.hint },
          view === 'snake' ? tr('hint.snake', EN['hint.snake']) : tr('hint.breakout', EN['hint.breakout']),
        ),
      ),
    ),
  );
}
