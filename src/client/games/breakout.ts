/**
 * input: BoardDims, BALL sprite, theme palette, keyboard events
 * output: createBreakout() MiniGame engine (face-accurate brick reflection, pause freeze, dark-mode ball)
 * pos: Breakout game physics and canvas renderer under src/client/games/
 * (Sync this header and src/client/games/ARCHITECTURE.md when Breakout rules change.)
 */
import { BALL, drawSprite } from '../assets.ts';
import { paintBoard, palette, roundRect } from '../dom.ts';
import type { BoardDims, GameKeyEvent, MiniGame } from '../types.ts';

export interface BreakoutOptions {
  readonly random?: () => number;
}

export interface BreakoutGame extends MiniGame {
  readonly lives: number;
  readonly level: number;
  readonly paddleX: number;
  readonly paddleW: number;
  readonly ball: { x: number; y: number; vx: number; vy: number; readonly r: number };
  readonly brickRows: number;
  readonly bricksLeft: number;
}

export function createBreakout(dims: BoardDims, options: BreakoutOptions = {}): BreakoutGame {
  const { cols, rows, cell, step, w, h } = dims;
  const random = options.random ?? Math.random;
  const held = new Set<string>();
  const state = { score: 0, over: false, paused: false, dirty: true, level: 1, lives: 3 };
  const paddleW = Math.max(3, Math.min(6, Math.round(cols * 0.22)));
  const paddleSpeed = Math.max(20, Math.min(46, Math.round(cols * 1.15)));
  const paddle = { x: (cols - paddleW) / 2, w: paddleW, speed: paddleSpeed };
  const ball = { x: cols / 2, y: rows - 2.4, vx: 0, vy: -11, r: 0.42 };
  let speed = 11;
  let bricks: number[][] = [];
  let left = 0;

  const fillBricks = (): void => {
    const maxBrickRows = Math.max(1, rows - 3);
    const brickRows = Math.min(3, maxBrickRows, 1 + state.level);
    bricks = [];
    left = 0;
    for (let y = 0; y < brickRows; y += 1) {
      const row: number[] = [];
      for (let x = 0; x < cols; x += 1) {
        row.push(1);
        left += 1;
      }
      bricks.push(row);
    }
  };

  const normalize = (): void => {
    const magnitude = Math.hypot(ball.vx, ball.vy) || 1;
    ball.vx = (ball.vx / magnitude) * speed;
    ball.vy = (ball.vy / magnitude) * speed;
    const floor = speed * 0.42;
    if (Math.abs(ball.vy) < floor) {
      ball.vy = (ball.vy >= 0 ? 1 : -1) * floor;
      ball.vx = Math.sqrt(Math.max(0, speed * speed - floor * floor)) * (ball.vx < 0 ? -1 : 1);
    }
  };

  const serve = (): void => {
    paddle.x = (cols - paddle.w) / 2;
    ball.x = cols / 2;
    ball.y = Math.max(bricks.length + ball.r + 0.2, rows - 2.4);
    ball.vx = (random() * 0.7 - 0.35) * speed;
    ball.vy = -speed;
    normalize();
  };

  const steer = (seconds: number): void => {
    if (held.has('ArrowLeft') || held.has('KeyA')) paddle.x -= paddle.speed * seconds;
    if (held.has('ArrowRight') || held.has('KeyD')) paddle.x += paddle.speed * seconds;
    if (paddle.x < 0) paddle.x = 0;
    if (paddle.x > cols - paddle.w) paddle.x = cols - paddle.w;
  };

  const collideBrick = (prevX: number, prevY: number): void => {
    const minX = Math.max(0, Math.floor(ball.x - ball.r));
    const maxX = Math.min(cols - 1, Math.floor(ball.x + ball.r));
    const minY = Math.max(0, Math.floor(ball.y - ball.r));
    const maxY = Math.min(bricks.length - 1, Math.floor(ball.y + ball.r));
    let hit: { bx: number; by: number; dx: number; dy: number; distSq: number } | null = null;
    for (let by = minY; by <= maxY; by += 1) {
      for (let bx = minX; bx <= maxX; bx += 1) {
        if (!bricks[by][bx]) continue;
        const nearX = Math.max(bx, Math.min(ball.x, bx + 1));
        const nearY = Math.max(by, Math.min(ball.y, by + 1));
        const dx = ball.x - nearX;
        const dy = ball.y - nearY;
        const distSq = dx * dx + dy * dy;
        if (distSq <= ball.r * ball.r && (!hit || distSq < hit.distSq)) {
          hit = { bx, by, dx, dy, distSq };
        }
      }
    }
    if (!hit) return;
    bricks[hit.by][hit.bx] = 0;
    left -= 1;
    state.score += 10;
    state.dirty = true;
    if (Math.abs(hit.dx) > Math.abs(hit.dy)) {
      ball.vx = hit.dx >= 0 ? Math.abs(ball.vx) : -Math.abs(ball.vx);
    } else if (Math.abs(hit.dy) > Math.abs(hit.dx)) {
      ball.vy = hit.dy >= 0 ? Math.abs(ball.vy) : -Math.abs(ball.vy);
    } else if (Math.floor(prevX) !== hit.bx && Math.floor(prevY) === hit.by) {
      ball.vx = -ball.vx;
    } else {
      ball.vy = -ball.vy;
    }
    if (left <= 0) {
      state.level += 1;
      state.dirty = true;
      speed = Math.min(20, speed + 3);
      fillBricks();
      const safeY = Math.min(rows - 1 - ball.r - 0.1, bricks.length + ball.r + 0.05);
      if (ball.y < safeY) {
        ball.y = safeY;
        ball.vy = Math.abs(ball.vy);
      }
    }
  };

  const integrate = (seconds: number): void => {
    const prevX = ball.x;
    const prevY = ball.y;
    ball.x += ball.vx * seconds;
    ball.y += ball.vy * seconds;

    if (ball.x < ball.r) {
      ball.x = ball.r;
      ball.vx = Math.abs(ball.vx);
    }
    if (ball.x > cols - ball.r) {
      ball.x = cols - ball.r;
      ball.vx = -Math.abs(ball.vx);
    }
    if (ball.y < ball.r) {
      ball.y = ball.r;
      ball.vy = Math.abs(ball.vy);
    }

    collideBrick(prevX, prevY);

    if (ball.vy > 0 && prevY + ball.r <= rows - 1 + 0.35 && ball.y + ball.r >= rows - 1) {
      const inX = ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r;
      if (inX && ball.y < rows) {
        ball.y = rows - 1 - ball.r;
        ball.vy = -Math.abs(ball.vy);
        ball.vx += (ball.x - (paddle.x + paddle.w / 2)) * 5;
        ball.vx = Math.max(-speed * 0.9, Math.min(speed * 0.9, ball.vx));
      }
    }

    if (ball.y - ball.r > rows) {
      state.lives -= 1;
      state.dirty = true;
      if (state.lives <= 0) {
        state.over = true;
        return;
      }
      serve();
    }

    normalize();
  };

  fillBricks();
  serve();

  return {
    get score() { return state.score; },
    get over() { return state.over; },
    get paused() { return state.paused; },
    get dirty() { return state.dirty; },
    get lives() { return state.lives; },
    get level() { return state.level; },
    get paddleX() { return paddle.x; },
    get paddleW() { return paddle.w; },
    get ball() { return ball; },
    get brickRows() { return bricks.length; },
    get bricksLeft() { return left; },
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
      if (code === 'ArrowLeft' || code === 'KeyA' || code === 'ArrowRight' || code === 'KeyD') {
        held.add(code);
        return true;
      }
      return false;
    },
    up(event: GameKeyEvent | null | undefined): void {
      if (event?.code) held.delete(event.code);
    },
    release(): void { held.clear(); },
    step(dt: number): void {
      if (state.paused || state.over) return;
      const seconds = Math.min(dt, 60) / 1000;
      steer(seconds);
      let remaining = seconds;
      let guard = 0;
      while (remaining > 0 && guard < 32) {
        const slice = Math.min(remaining, 0.004);
        remaining -= slice;
        guard += 1;
        integrate(slice);
        if (state.over) return;
      }
    },
    draw(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
      context.clearRect(0, 0, w, h);
      const paint = palette(canvas);
      paintBoard(context, dims, paint.ink);

      context.globalAlpha = 0.5;
      context.fillStyle = paint.good;
      for (let y = 0; y < bricks.length; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          if (!bricks[y][x]) continue;
          roundRect(context, x * step, y * step, cell, cell, 2);
          context.fill();
        }
      }

      context.globalAlpha = 0.95;
      context.fillStyle = paint.brand;
      roundRect(context, paddle.x * step, (rows - 1) * step, paddle.w * step - dims.gap, cell, 4);
      context.fill();

      const cx = ball.x * step;
      const cy = ball.y * step;
      const ballSize = Math.max(8, ball.r * cell * 2.4);
      context.globalAlpha = 0.95;
      // Paint a crisp white interior behind the monochrome football SVG for dark themes.
      if (BALL.ready && BALL.image) {
        context.beginPath();
        context.arc(cx, cy, ballSize * 0.46, 0, Math.PI * 2);
        context.fillStyle = '#f5f6f8';
        context.fill();
      }
      if (!drawSprite(context, BALL, cx, cy, ballSize)) {
        const radius = Math.max(2.6, ball.r * cell);
        context.beginPath();
        context.arc(cx, cy, radius, 0, Math.PI * 2);
        context.fillStyle = paint.bad;
        context.fill();
        context.fillStyle = paint.good;
        context.beginPath();
        context.ellipse(cx + radius * 0.45, cy - radius * 0.95, radius * 0.5, radius * 0.28, -0.5, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    },
  };
}
