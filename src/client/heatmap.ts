/**
 * input: DshSessionListState / session snapshots, Date, Intl.DateTimeFormat
 * output: makeDims(), DOCK, heatFill(), gridStart(), collectActivity(), monthMarks(), levelOf()
 * pos: pure calendar grid math and session activity aggregation for the fallback heatmap
 * (Sync this header and src/client/ARCHITECTURE.md when grid logic changes.)
 */
import type { ActivitySummary, BoardDims, DshSessionSummary } from './types.ts';

export const DEFAULT_COLS = 53;
export const DEFAULT_ROWS = 7;
export const DEFAULT_CELL = 10;
export const DEFAULT_GAP = 3;

export function makeDims(cols: number, rows: number, cell: number, gap: number): BoardDims {
  const c = Math.max(6, Math.round(cols));
  const r = Math.max(4, Math.round(rows));
  const s = Math.max(2, cell);
  const g = Math.max(0, gap);
  return {
    cols: c,
    rows: r,
    cell: s,
    gap: g,
    step: s + g,
    w: c * s + (c - 1) * g,
    h: r * s + (r - 1) * g,
  };
}

export const DOCK: BoardDims = makeDims(DEFAULT_COLS, DEFAULT_ROWS, DEFAULT_CELL, DEFAULT_GAP);

/* Stable decorative fill for the fallback heatmap when no session timestamps exist. */
export function noise(x: number, y: number): number {
  let n = (x * 374761393 + y * 668265263) ^ 0x5f356495;
  n = (n ^ (n >>> 13)) * 1274126177;
  n = (n ^ (n >>> 16)) >>> 0;
  return n / 4294967295;
}

export function levelOf(x: number, y: number): number {
  const r = noise(x, y);
  if (r < 0.44) return 0;
  if (r < 0.7) return 1;
  if (r < 0.86) return 2;
  if (r < 0.95) return 3;
  return 4;
}

/* Matches dsh-claude-style's heat ramp (20/40/65/100%) using DSH business blue. */
const HEAT_RAMP = [20, 40, 65, 100];
export const HEAT_EMPTY = 'color-mix(in srgb, var(--dsw-alias-label-primary, #3a3f47) 5%, transparent)';
export const HEAT_FUTURE = 'color-mix(in srgb, var(--dsw-alias-label-primary, #3a3f47) 3%, transparent)';

export function heatFill(level: number): string {
  if (!(level > 0)) return HEAT_EMPTY;
  const share = HEAT_RAMP[Math.min(level, HEAT_RAMP.length) - 1];
  return 'color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d6bfe) ' + share + '%, transparent)';
}

export function gridStart(referenceDate: Date = new Date()): { today: Date; start: Date } {
  const today = new Date(referenceDate);
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(today.getDate() - ((DOCK.cols - 1) * 7 + today.getDay()));
  return { today, start };
}

export function dayAt(start: Date, col: number, row: number): Date {
  const day = new Date(start);
  day.setDate(start.getDate() + col * 7 + row);
  return day;
}

export function dayKey(day: Date): string {
  return day.getFullYear() + '-' + (day.getMonth() + 1) + '-' + day.getDate();
}

/* One bucket per calendar day, filled from DSH's SessionListState (byId) or array/Map shapes. */
export function collectActivity(snapshot: unknown): ActivitySummary {
  const counts: Record<string, number> = Object.create(null);
  let total = 0;
  let list: unknown = snapshot;
  if (list instanceof Map) {
    list = Array.from(list.values());
  } else if (list && !Array.isArray(list) && typeof list === 'object') {
    const record = list as Record<string, unknown>;
    const nested = record.byId || record.items || record.sessions || record.list || record.rows || record.entries;
    if (nested instanceof Map) list = Array.from(nested.values());
    else if (Array.isArray(nested)) list = nested;
    else if (nested && typeof nested === 'object') list = Object.values(nested as Record<string, unknown>);
    else list = Object.values(record);
  }
  if (!Array.isArray(list)) return { counts, total };
  for (let i = 0; i < list.length; i += 1) {
    const item = list[i] as DshSessionSummary | null | undefined;
    if (!item || typeof item !== 'object') continue;
    if (item.blank === true) continue;
    const raw = item.updatedAt ?? item.lastActivityAt ?? item.lastTurnAt ?? item.lastMessageAt
      ?? item.modifiedAt ?? item.mtime ?? item.createdAt ?? item.time ?? item.at;
    if (raw === undefined || raw === null) continue;
    const when = raw instanceof Date ? raw : new Date(typeof raw === 'number' ? raw : String(raw));
    if (Number.isNaN(when.getTime())) continue;
    const key = dayKey(when);
    counts[key] = (counts[key] || 0) + 1;
    total += 1;
  }
  return { counts, total };
}

export function levelForCount(count: number): number {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 8) return 3;
  return 4;
}

export function monthMarks(locale: string, start: Date, cols: number): Array<{ col: number; text: string }> {
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat(locale, { month: 'short' });
  } catch {
    format = new Intl.DateTimeFormat(undefined, { month: 'short' });
  }
  const marks: Array<{ col: number; text: string }> = [];
  let previous = -1;
  for (let col = 0; col < cols; col += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + col * 7);
    const month = day.getMonth();
    if (month === previous) continue;
    marks.push({ col, text: format.format(day) });
    previous = month;
  }
  return marks;
}
