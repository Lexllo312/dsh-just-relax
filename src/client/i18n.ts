/**
 * input: navigator.language, HUD snapshots, locale dictionaries
 * output: EN/ZH copy tables, scoreText(), browserLocale(), isZhLocale()
 * pos: i18n copy & formatting layer shared by dock card and skin overlay
 * (Sync this header and src/client/ARCHITECTURE.md when strings change.)
 */
import type { HudSnapshot, TranslateFallback } from './types.ts';

export const EN: Record<string, string> = {
  'egg.title': 'Juuuuust Relax',
  'egg.hint': 'Click or press Enter to start Snake',
  'egg.label': 'Just Relax: start the mini game',
  'back': 'Back to heatmap',
  'switch.snake': 'Snake',
  'switch.breakout': 'Breakout',
  'score': 'Score',
  'best': 'Best',
  'pause': 'Paused',
  'over': 'Game over',
  'over.hint': 'Press R to play again',
  'restart': 'Restart',
  'hint.snake': 'arrows or WASD steer - hold to speed up - edges wrap - space pause - eat +10',
  'hint.breakout': 'left/right or A/D move the paddle - space pause',
};

export const ZH: Record<string, string> = {
  'egg.title': '放～轻～松',
  'egg.hint': '点击或按 Enter 开始贪吃蛇',
  'egg.label': 'Just Relax：开始小游戏',
  'back': '返回热力图',
  'switch.snake': '贪吃蛇',
  'switch.breakout': '打砖块',
  'score': '得分',
  'best': '最高',
  'pause': '已暂停',
  'over': '游戏结束',
  'over.hint': '按 R 再来一局',
  'restart': '重新开始',
  'hint.snake': '↑ ↓ ← → 或 WASD 转向 · 长按加速 · 穿墙 · 空格 暂停 · 每吃一份 +10',
  'hint.breakout': '← → 或 A / D 控制挡板 · 空格 暂停',
};

/* One score line for both hosts (React card and DOM overlay). */
export function scoreText(tr: TranslateFallback, hud: Pick<HudSnapshot, 'score' | 'best'>): string {
  return tr('score', EN.score) + ' ' + hud.score + ' \u00B7 '
    + tr('best', EN.best) + ' ' + hud.best;
}

export function browserLocale(): string {
  try {
    return navigator.language || 'en';
  } catch {
    return 'en';
  }
}

export function isZhLocale(locale: string): boolean {
  return typeof locale === 'string' && locale.toLowerCase().indexOf('zh') === 0;
}
