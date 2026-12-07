/**
 * input: BoardDims, RICE sprite, theme palette, keyboard events
 * output: createSnake() MiniGame engine (wrap-around grid, progressive + hold speed, pause)
 * pos: Snake game state machine and canvas renderer under src/client/games/
 * (Sync this header and src/client/games/ARCHITECTURE.md when Snake rules change.)
 */
import { drawSprite, RICE } from '../assets.ts';
import { paintBoard, palette, roundRect } from '../dom.ts';
import type { BoardDims, GameKeyEvent, MiniGame } from '../types.ts';

interface Vec2 {
  readonly x: number;
  readonly y: number;
}

const TURNS: Record<string, Vec2> = {
  ArrowUp: { x: 0, y: -1 },
  KeyW: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  KeyS: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  KeyA: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  KeyD: { x: 1, y: 0 },
};

const HOLD_MIN = 45;
const ACCEL = 0.05;
const RELAX = 0.06;

export interface SnakeOptions {
  readonly random?: () => number;
}

export interface SnakeGame extends MiniGame {
  readonly interval: number;
  readonly baseInterval: number;
  readonly head: readonly [number, number];
  readonly food: Vec2;
  readonly length: number;
}

export function createSnake(dims: BoardDims, options: SnakeOptions = {}): SnakeGame {
  const { cols, rows, cell, step, w, h } = dims;
  const random = options.random ?? Math.random;
  const state = { score: 0, over: false, paused: false, dirty: true };

  let body: Array<[number, number]> = [];
  let dir: Vec2 = { x: 1, y: 0 };
  let queued: Vec2[] = [];
  let food: Vec2 = { x: 0, y: 0 };
  let carry = 0;
  let base = 150;
  let interval = 150;
  const held = new Set<string>();

  const freeCells = (): Array<[number, number]> => {
    const taken = new Set<string>();
    body.forEach(([x, y]) => taken.add(x + ',' + y));
    const free: Array<[number, number]> = [];
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        if (!taken.has(x + ',' + y)) free.push([x, y]);
      }
    }
    return free;
  };

  const placeFood = (): void => {
    const free = freeCells();
    if (!free.length) {
      state.over = true;
      state.dirty = true;
      return;
    }
    const pick = free[Math.floor(random() * free.length)] || free[0];
    food = { x: pick[0], y: pick[1] };
  };

  const reset = (): void => {
    const y = Math.floor(rows / 2);
    const x = Math.floor(cols / 2);
    body = ([
      [x, y],
      [x - 1, y],
      [x - 2, y],
    ] as Array<[number, number]>).filter((entry) => entry[0] >= 0);
    dir = { x: 1, y: 0 };
    queued = [];
    carry = 0;
    base = 150;
    interval = 150;
    held.clear();
    state.score = 0;
    state.over = false;
    state.paused = false;
    state.dirty = true;
    placeFood();
  };

  const tick = (): void => {
    if (queued.length) {
      const next = queued.shift()!;
      if (next.x !== -dir.x || next.y !== -dir.y) dir = next;
    }
    const head = body[0];
    const nx = (head[0] + dir.x + cols) % cols;
    const ny = (head[1] + dir.y + rows) % rows;
    const grows = nx === food.x && ny === food.y;
    const limit = grows ? body.length : body.length - 1;
    for (let i = 0; i < limit; i += 1) {
      if (body[i][0] === nx && body[i][1] === ny) {
        state.over = true;
        state.dirty = true;
        return;
      }
    }
    body.unshift([nx, ny]);
    if (grows) {
      state.score += 10;
      state.dirty = true;
      base = Math.max(70, 150 - Math.floor(state.score / 25) * 8);
      if (held.size === 0 && interval > base) interval = base;
      placeFood();
    } else {
      body.pop();
    }
  };

  reset();

  return {
    get score() { return state.score; },
    get over() { return state.over; },
    get paused() { return state.paused; },
    get dirty() { return state.dirty; },
    get interval() { return interval; },
    get baseInterval() { return base; },
    get head() { return body[0]; },
    get food() { return food; },
    get length() { return body.length; },
    clearDirty() { state.dirty = false; },
    down(event: GameKeyEvent): boolean {
      const code = event.code;
      if (state.over) return false;
      if (code === 'Space') {
        if (event.repeat) return true;
        state.paused = !state.paused;
        if (state.paused) held.clear();
        state.dirty = true;
        return true;
      }
      if (state.paused) return false;
      const turn = TURNS[code];
      if (!turn) return false;
      const last = queued.length ? queued[queued.length - 1] : dir;
      // Ignore reversing into the snake's own neck; do not accelerate either.
      if (turn.x === -last.x && turn.y === -last.y) return true;
      held.add(code);
      if (turn.x === last.x && turn.y === last.y) return true;
      if (queued.length < 2) queued.push(turn);
      return true;
    },
    up(event: GameKeyEvent | null | undefined): void {
      if (event?.code) held.delete(event.code);
    },
    release(): void { held.clear(); },
    step(dt: number): void {
      if (state.paused || state.over) return;
      const clamped = Math.min(dt, 100);
      if (held.size > 0) interval = Math.max(HOLD_MIN, interval - ACCEL * clamped);
      else if (interval < base) interval = Math.min(base, interval + RELAX * clamped);
      else if (interval > base) interval = base;
      carry += clamped;
      while (carry >= interval) {
        carry -= interval;
        tick();
        if (state.over) return;
      }
    },
    draw(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
      context.clearRect(0, 0, w, h);
      const paint = palette(canvas);
      paintBoard(context, dims, paint.ink);

      const spriteSize = Math.max(8, cell * 1.15);
      const half = spriteSize / 2;
      const fx = Math.max(half, Math.min(w - half, food.x * step + cell / 2));
      const fy = Math.max(half, Math.min(h - half, food.y * step + cell / 2));
      context.globalAlpha = 0.95;
      if (!drawSprite(context, RICE, fx, fy, spriteSize)) {
        const radius = Math.max(2.6, cell * 0.38);
        context.beginPath();
        context.arc(fx, fy, radius, 0, Math.PI * 2);
        context.fillStyle = paint.bad;
        context.fill();
        context.fillStyle = paint.good;
        context.beginPath();
        context.ellipse(fx + radius * 0.45, fy - radius * 0.95, radius * 0.5, radius * 0.28, -0.5, 0, Math.PI * 2);
        context.fill();
      }

      body.forEach(([x, y], index) => {
        context.globalAlpha = index === 0 ? 0.95 : 0.6;
        context.fillStyle = index === 0 ? paint.brand : paint.good;
        roundRect(context, x * step, y * step, cell, cell, 2);
        context.fill();
      });
      context.globalAlpha = 1;
    },
  };
}
