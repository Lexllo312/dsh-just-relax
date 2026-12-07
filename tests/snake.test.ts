/**
 * input: createSnake() from src/client/games/snake.ts and makeDims() from src/client/heatmap.ts
 * output: deterministic unit test suite for Snake mechanics, controls, speed curve, and boundaries
 * pos: unit test verifying Snake game state machine invariants under tests/
 * (Sync this header and tests/ARCHITECTURE.md when Snake test coverage changes.)
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createSnake } from '../src/client/games/snake.ts';
import { makeDims } from '../src/client/heatmap.ts';

function stepMany(game: { step(dt: number): void }, totalMs: number, chunk = 50): void {
  let left = totalMs;
  while (left > 0) {
    const dt = Math.min(left, chunk);
    game.step(dt);
    left -= dt;
  }
}

describe('Snake game engine', () => {
  it('starts centered moving right with length 3 and valid non-overlapping food', () => {
    const dims = makeDims(12, 7, 10, 3);
    const game = createSnake(dims, { random: () => 0 });
    assert.deepEqual(game.head, [6, 3]);
    assert.equal(game.length, 3);
    assert.equal(game.score, 0);
    assert.equal(game.over, false);
    assert.equal(game.paused, false);
    assert.deepEqual(game.food, { x: 0, y: 0 });
  });

  it('wraps cleanly across horizontal and vertical board edges', () => {
    const dims = makeDims(6, 4, 10, 3);
    // random=0 places food at (0,0), away from middle row y=2
    const game = createSnake(dims, { random: () => 0 });
    assert.deepEqual(game.head, [3, 2]);

    // Move right 3 steps: 3 -> 4 -> 5 -> 0
    stepMany(game, 450, 50);
    assert.deepEqual(game.head, [0, 2]);

    // Turn up and move 3 steps: y 2 -> 1 -> 0 -> 3 (wrapping top -> bottom)
    game.down({ code: 'ArrowUp' });
    game.up({ code: 'ArrowUp' });
    // Avoid eating (0,0) on the way by stepping 1 right first so x=1
    const dims2 = makeDims(6, 4, 10, 3);
    const game2 = createSnake(dims2, { random: () => 0 });
    game2.down({ code: 'ArrowUp' });
    game2.up({ code: 'ArrowUp' });
    stepMany(game2, 450, 50);
    assert.deepEqual(game2.head, [3, 3]);
  });

  it('ignores opposite-direction reverse input and does not accelerate while holding it', () => {
    const dims = makeDims(12, 7, 10, 3);
    const game = createSnake(dims, { random: () => 0 });
    const startInterval = game.interval;

    // Moving right -> pressing ArrowLeft must neither reverse nor accelerate
    assert.equal(game.down({ code: 'ArrowLeft' }), true);
    stepMany(game, 100, 50);
    assert.equal(game.interval, startInterval);
    assert.equal(game.over, false);

    // Next step continues right (x=6 -> 7)
    stepMany(game, 60, 30);
    assert.deepEqual(game.head, [7, 3]);
    game.up({ code: 'ArrowLeft' });
  });

  it('accelerates when holding a valid direction key and relaxes back to base on release', () => {
    const dims = makeDims(20, 7, 10, 3);
    const game = createSnake(dims, { random: () => 0 });
    game.down({ code: 'ArrowRight' });
    stepMany(game, 500, 50);
    assert.ok(game.interval < game.baseInterval, 'holding valid direction should reduce interval');

    game.up({ code: 'ArrowRight' });
    stepMany(game, 1000, 50);
    assert.equal(game.interval, game.baseInterval, 'releasing key should relax interval back to baseInterval');
  });

  it('progressively lowers baseInterval and live interval after eating food without holding keys', () => {
    const dims = makeDims(8, 5, 10, 3);
    // Initial snake occupies (4,2),(3,2),(2,2) moving right.
    // Free cells scan y=0..4, x=0..7. Cell (5,2) is index 2*8 + 5 - 3 = 18 out of 37 free cells.
    // Pick exact food directly in front of the head on each eat so score reaches 30.
    let picks = 0;
    const desiredIndices = [
      18 / 37, // (5,2) -> score 10
      18 / 36, // (6,2) -> score 20
      18 / 35, // (7,2) -> score 30 -> base drops from 150 to 142
      0,
    ];
    const game = createSnake(dims, {
      random: () => desiredIndices[Math.min(picks++, desiredIndices.length - 1)]!,
    });

    // Advance 3 ticks without holding any key
    stepMany(game, 460, 50);
    assert.equal(game.score, 30);
    assert.equal(game.length, 6);
    assert.equal(game.baseInterval, 142);
    assert.equal(game.interval, 142, 'live interval must immediately drop to new baseInterval even with no held keys');
  });

  it('toggles pause with Space, ignores Space key repeat, freezes ticks, and blocks Space after game over', () => {
    const dims = makeDims(10, 6, 10, 3);
    const game = createSnake(dims, { random: () => 0 });

    assert.equal(game.down({ code: 'Space', repeat: false }), true);
    assert.equal(game.paused, true);

    // Repeat event while holding Space must NOT strobe pause off
    assert.equal(game.down({ code: 'Space', repeat: true }), true);
    assert.equal(game.paused, true);

    // Direction inputs ignored while paused, and step() does not advance head
    const frozenHead = [...game.head];
    assert.equal(game.down({ code: 'ArrowUp' }), false);
    stepMany(game, 600, 50);
    assert.deepEqual(game.head, frozenHead);

    // Unpause cleanly
    assert.equal(game.down({ code: 'Space', repeat: false }), true);
    assert.equal(game.paused, false);
  });

  it('detects self-collision and refuses further input once over', () => {
    // 6x4 board, grow to length 5 then turn into own body
    const dims = makeDims(6, 4, 10, 3);
    // Initial head (3,2), body (3,2),(2,2),(1,2). Free cell (4,2) is index 2*6 + 4 - 3 = 13 of 21.
    // After eating (4,2), body has 4 cells; (5,2) is index 13 of 20.
    const seq = [13 / 21, 13 / 20, 0];
    let idx = 0;
    const game = createSnake(dims, { random: () => seq[Math.min(idx++, seq.length - 1)]! });

    // Eat 2 foods -> length 5, head at (5,2)
    stepMany(game, 310, 50);
    assert.equal(game.length, 5);
    assert.deepEqual(game.head, [5, 2]);

    // Turn down -> (5,3), then left -> (4,3), then up -> (4,2) which is still occupied by body!
    game.down({ code: 'ArrowDown' });
    game.up({ code: 'ArrowDown' });
    stepMany(game, 155, 50);
    game.down({ code: 'ArrowLeft' });
    game.up({ code: 'ArrowLeft' });
    stepMany(game, 155, 50);
    game.down({ code: 'ArrowUp' });
    game.up({ code: 'ArrowUp' });
    stepMany(game, 155, 50);

    assert.equal(game.over, true);
    assert.equal(game.down({ code: 'Space', repeat: false }), false);
    assert.equal(game.paused, false);
  });
});
