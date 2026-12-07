/**
 * input: createBreakout() from src/client/games/breakout.ts and makeDims() from src/client/heatmap.ts
 * output: deterministic unit test suite for Breakout physics, brick reflection, pause freeze, and levels
 * pos: unit test verifying Breakout game invariants under tests/
 * (Sync this header and tests/ARCHITECTURE.md when Breakout test coverage changes.)
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createBreakout } from '../src/client/games/breakout.ts';
import { makeDims } from '../src/client/heatmap.ts';

describe('Breakout game engine', () => {
  it('initializes bricks, lives, centered paddle, and caps brick rows on short 4-row boards', () => {
    const standard = createBreakout(makeDims(26, 7, 10, 3), { random: () => 0.5 });
    assert.equal(standard.lives, 3);
    assert.equal(standard.level, 1);
    assert.equal(standard.brickRows, 2);
    assert.equal(standard.bricksLeft, 52);
    assert.equal(standard.paddleX, (26 - standard.paddleW) / 2);

    const tiny = createBreakout(makeDims(8, 4, 10, 3), { random: () => 0.5 });
    assert.equal(tiny.brickRows, 1, '4-row board must cap brick rows to rows - 3 = 1');
    assert.ok(tiny.ball.y > tiny.brickRows + tiny.ball.r, 'served ball must spawn cleanly below brick rows');
  });

  it('freezes paddle steering while paused and ignores Space key repeat', () => {
    const game = createBreakout(makeDims(20, 7, 10, 3), { random: () => 0.5 });
    const initialX = game.paddleX;

    // Pause with Space
    assert.equal(game.down({ code: 'Space', repeat: false }), true);
    assert.equal(game.paused, true);
    assert.equal(game.down({ code: 'Space', repeat: true }), true);
    assert.equal(game.paused, true);

    // Steering keys must be rejected while paused and paddle must not move
    assert.equal(game.down({ code: 'ArrowLeft' }), false);
    game.step(50);
    assert.equal(game.paddleX, initialX);

    // Unpause and confirm steering works again
    assert.equal(game.down({ code: 'Space', repeat: false }), true);
    assert.equal(game.paused, false);
    assert.equal(game.down({ code: 'ArrowLeft' }), true);
    game.step(50);
    assert.ok(game.paddleX < initialX, 'paddle should move left once unpaused');
    game.up({ code: 'ArrowLeft' });
  });

  it('reflects vx (not vy) on horizontal brick side impact and vy on vertical impact', () => {
    const game = createBreakout(makeDims(12, 7, 10, 3), { random: () => 0.5 });
    // Clear left neighbor brick (bx=4, by=1) by hitting it from below first, then strike (bx=5, by=1) from the left side.
    game.ball.x = 4.5;
    game.ball.y = 2.45;
    game.ball.vx = 0;
    game.ball.vy = -11;
    game.step(12);
    assert.equal(game.score, 10);
    assert.ok(game.ball.vy > 0, 'bottom-face hit must flip vy downward');

    // Now brick (4,1) is empty while brick (5,1) is intact. Place ball moving right into (5,1)'s left face.
    game.ball.x = 4.52;
    game.ball.y = 1.5;
    game.ball.vx = 9.5;
    game.ball.vy = 5.5;
    game.step(12);
    assert.equal(game.score, 20);
    assert.ok(game.ball.vx < 0, 'horizontal left-face impact must reflect vx leftward');
    assert.ok(game.ball.vy > 0, 'horizontal side impact must preserve vy vertical sign');
  });

  it('re-centers paddle on life loss and ends game when lives reach zero', () => {
    const game = createBreakout(makeDims(16, 7, 10, 3), { random: () => 0.5 });
    const center = (16 - game.paddleW) / 2;

    // Move paddle to the left edge
    game.down({ code: 'ArrowLeft' });
    for (let i = 0; i < 20; i += 1) game.step(30);
    game.up({ code: 'ArrowLeft' });
    assert.equal(game.paddleX, 0);

    // Drop ball past the bottom edge 3 times
    for (let drop = 1; drop <= 3; drop += 1) {
      game.ball.x = 14;
      game.ball.y = 7.4;
      game.ball.vx = 0;
      game.ball.vy = 11;
      game.step(20);
      assert.equal(game.lives, 3 - drop);
      if (drop < 3) {
        assert.equal(game.over, false);
        assert.equal(game.paddleX, center, 'serve() must re-center paddle after losing a life');
      }
    }

    assert.equal(game.over, true);
    assert.equal(game.down({ code: 'Space', repeat: false }), false);
  });

  it('advances level safely on clearing the last brick without trapping the ball inside new bricks', () => {
    // 6x4 board has 1 row of 6 bricks. Clear all 6 bricks sequentially from below.
    const game = createBreakout(makeDims(6, 4, 10, 3), { random: () => 0.5 });
    assert.equal(game.bricksLeft, 6);

    for (let bx = 0; bx < 6; bx += 1) {
      game.ball.x = bx + 0.5;
      game.ball.y = 1.44;
      game.ball.vx = 0;
      game.ball.vy = -11;
      game.step(12);
    }

    assert.equal(game.level, 2);
    assert.equal(game.score, 60);
    assert.equal(game.brickRows, 1, '4-row board stays safely capped at 1 brick row even on level 2');
    assert.equal(game.bricksLeft, 6);
    assert.ok(game.ball.y >= game.brickRows + game.ball.r, 'ball must be pushed safely below respawned bricks');
  });
});
