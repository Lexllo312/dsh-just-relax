/**
 * input: DshClientContext (slots, locale), JustRelax dock component, createSkinEgg overlay controller
 * output: Cordis client plugin exports (inject, apply) bundled into client.js
 * pos: client entry point wiring locale dictionaries, skin overlay effect, and conversation.input.dock slot
 * (Sync this header and src/client/ARCHITECTURE.md when plugin wiring changes.)
 */
import * as React from 'react';
import { JustRelax } from './dock-card.ts';
import { EN, ZH, browserLocale, isZhLocale } from './i18n.ts';
import { createSkinEgg } from './skin-overlay.ts';
import type { DockSlotProps, DshClientContext } from './types.ts';

export const inject = ['slots', 'locale'] as const;

export function apply(ctx: DshClientContext): void {
  ctx.effect(
    () => ctx.locale.register('just-relax', { en: EN, zh: ZH }),
    'just-relax: dictionaries',
  );

  let translate: ((key: string, params?: Record<string, unknown>) => string) | null = null;
  try {
    translate = ctx.locale.bind('just-relax');
  } catch {
    translate = null;
  }

  const getLocale = (): string => {
    try {
      const snap = ctx.locale && typeof ctx.locale.getLocale === 'function'
        ? ctx.locale.getLocale()
        : ctx.locale && typeof ctx.locale.getSnapshot === 'function'
          ? ctx.locale.getSnapshot()
          : null;
      if (snap && typeof snap.active === 'string' && snap.active) return snap.active;
    } catch {
      /* fall back to browser locale */
    }
    return browserLocale();
  };

  const tr = (key: string, fallback: string): string => {
    if (translate) {
      try {
        const value = translate(key);
        if (typeof value === 'string' && value.length > 0 && value !== key) return value;
      } catch {
        /* fall through to bundled dictionary */
      }
    }
    const local = (isZhLocale(getLocale()) ? ZH : EN)[key];
    return local || fallback;
  };

  const skin = createSkinEgg(tr, getLocale);
  ctx.effect(() => skin.start(), 'just-relax: skin overlay');
  const subscribeLocale = ctx.locale && typeof ctx.locale.subscribe === 'function'
    ? ctx.locale.subscribe.bind(ctx.locale)
    : null;
  if (subscribeLocale) {
    ctx.effect(() => subscribeLocale(() => skin.refreshLocale()), 'just-relax: locale sync');
  }

  const Bound: React.FC<DockSlotProps> = (slotProps) =>
    React.createElement(JustRelax, { ...slotProps, tr, skin, getLocale });

  ctx.slots.inject('conversation.input.dock', () =>
    ctx.slots.register(
      { name: 'conversation.input.dock', id: 'just-relax', order: 45, locale: 'just-relax' },
      Bound,
    ),
  );
}
