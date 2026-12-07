/**
 * input: makeDims(), collectActivity(), gridStart(), dayAt(), dayKey(), levelForCount(), monthMarks(), heatFill()
 * output: unit tests for heatmap grid geometry, SessionListState parsing, and calendar labels
 * pos: unit test verifying pure heatmap math and DSH session state normalization under tests/
 * (Sync this header and tests/ARCHITECTURE.md when heatmap test coverage changes.)
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  collectActivity,
  dayAt,
  dayKey,
  DOCK,
  gridStart,
  HEAT_EMPTY,
  heatFill,
  levelForCount,
  makeDims,
  monthMarks,
} from '../src/client/heatmap.ts';

describe('Heatmap grid and session activity', () => {
  it('clamps BoardDims minimums and computes exact total width and height', () => {
    const small = makeDims(2, 1, 1, -5);
    assert.equal(small.cols, 6);
    assert.equal(small.rows, 4);
    assert.equal(small.cell, 2);
    assert.equal(small.gap, 0);
    assert.equal(small.step, 2);
    assert.equal(small.w, 12);
    assert.equal(small.h, 8);

    assert.equal(DOCK.cols, 53);
    assert.equal(DOCK.rows, 7);
    assert.equal(DOCK.w, 53 * 10 + 52 * 3);
    assert.equal(DOCK.h, 7 * 10 + 6 * 3);
  });

  it('parses DSH SessionListState.byId and skips blank sessions', () => {
    const day1 = new Date(2026, 4, 10, 12, 0, 0).getTime();
    const day2 = new Date(2026, 4, 9, 15, 30, 0).getTime();
    const snapshot = {
      ids: ['a', 'b', 'c', 'blank-one', 'invalid-date'],
      byId: {
        a: { id: 'a', blank: false, updatedAt: day1 },
        b: { id: 'b', blank: false, lastMessageAt: new Date(day1).toISOString() },
        c: { id: 'c', createdAt: day2 },
        'blank-one': { id: 'blank-one', blank: true, updatedAt: day1 },
        'invalid-date': { id: 'invalid-date', blank: false, updatedAt: 'not-a-date' },
      },
      phase: 'ready',
    };

    const result = collectActivity(snapshot);
    assert.equal(result.total, 3);
    assert.equal(result.counts['2026-5-10'], 2);
    assert.equal(result.counts['2026-5-9'], 1);
  });

  it('supports Map, Array, and nested items/sessions fallback shapes', () => {
    const ts = new Date(2026, 0, 15, 8, 0, 0).getTime();
    const fromMap = collectActivity(new Map([['s1', { updatedAt: ts }]]));
    assert.equal(fromMap.total, 1);
    assert.equal(fromMap.counts['2026-1-15'], 1);

    const fromArray = collectActivity([{ mtime: ts }, { blank: true, mtime: ts }]);
    assert.equal(fromArray.total, 1);

    const fromItems = collectActivity({ items: [{ lastTurnAt: ts }, { at: ts }] });
    assert.equal(fromItems.total, 2);

    assert.equal(collectActivity(null).total, 0);
  });

  it('aligns gridStart on Sunday and places today in the final column', () => {
    const ref = new Date(2026, 5, 17, 18, 45, 0); // Wednesday June 17, 2026
    const { today, start } = gridStart(ref);
    assert.equal(start.getDay(), 0, 'gridStart must begin on Sunday');
    assert.equal(dayKey(today), '2026-6-17');
    assert.equal(dayKey(dayAt(start, DOCK.cols - 1, today.getDay())), '2026-6-17');
  });

  it('maps activity counts to 5 heat levels and generates non-duplicate month labels', () => {
    assert.equal(levelForCount(0), 0);
    assert.equal(levelForCount(1), 1);
    assert.equal(levelForCount(3), 2);
    assert.equal(levelForCount(8), 3);
    assert.equal(levelForCount(9), 4);
    assert.equal(heatFill(0), HEAT_EMPTY);
    assert.match(heatFill(4), /100%/);

    const { start } = gridStart(new Date(2026, 5, 17));
    const marks = monthMarks('en', start, DOCK.cols);
    assert.ok(marks.length >= 12 && marks.length <= 13);
    for (let i = 1; i < marks.length; i += 1) {
      assert.ok(marks[i].col > marks[i - 1].col);
      assert.notEqual(marks[i].text, marks[i - 1].text);
    }
  });
});
