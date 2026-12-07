/**
 * input: built client.js bundle executed inside a simulated browser + DeepSeek Harness host VM
 * output: end-to-end integration tests covering slot registration, skin overlay, zoom, i18n, theme, and teardown
 * pos: full-lifecycle bundle integration test suite under tests/
 * (Sync this header and tests/ARCHITECTURE.md when integration assertions change.)
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLIENT_BUNDLE = fs.readFileSync(path.join(ROOT, 'client.js'), 'utf8');

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
  right?: number;
  bottom?: number;
}

interface MockCanvasOp {
  readonly op: string;
  readonly arg1?: unknown;
}

interface MockEvent {
  type: string;
  key?: string;
  code?: string;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  repeat?: boolean;
  target?: unknown;
  defaultPrevented?: boolean;
  stopped?: boolean;
  preventDefault(): void;
  stopPropagation(): void;
}

class MockElement {
  readonly tagName: string;
  readonly ownerDocument: MockDocument;
  parentNode: MockElement | null = null;
  parentElement: MockElement | null = null;
  readonly children: MockElement[] = [];
  readonly attributes = new Map<string, string>();
  readonly style: Record<string, string> = {};
  readonly listeners = new Map<string, Set<(event: MockEvent) => void>>();
  private _textContent = '';
  className = '';
  title = '';
  _rect: Rect = { left: 0, top: 0, width: 0, height: 0 };
  _vars: Record<string, string> = {};
  _computed: {
    backgroundColor: string;
    display: string;
    visibility: string;
    opacity: string;
    overflow: string;
    overflowX: string;
    overflowY: string;
    columnGap: string;
    rowGap: string;
    zoom: string;
    getPropertyValue: (name: string) => string;
  };
  _ctx: {
    ops: MockCanvasOp[];
    globalAlpha: number;
    fillStyle: string;
    setTransform(): void;
    clearRect(): void;
    beginPath(): void;
    moveTo(): void;
    arcTo(): void;
    closePath(): void;
    arc(): void;
    ellipse(): void;
    fill(): void;
    drawImage(img: { src: string }): void;
  } | null = null;

  constructor(tag: string, doc: MockDocument) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = doc;
    this._computed = {
      backgroundColor: 'rgba(0, 0, 0, 0)',
      display: 'block',
      visibility: 'visible',
      opacity: '1',
      overflow: 'visible',
      overflowX: 'visible',
      overflowY: 'visible',
      columnGap: '',
      rowGap: '',
      zoom: '1',
      getPropertyValue: (name: string) => this._vars[name] ?? '',
    };
  }

  get isConnected(): boolean {
    let cur: MockElement | null = this;
    while (cur) {
      if (cur === this.ownerDocument.body || cur === this.ownerDocument.documentElement) return true;
      cur = cur.parentNode;
    }
    return false;
  }

  get textContent(): string { return this._textContent; }
  set textContent(value: string) { this._textContent = String(value); }

  setAttribute(key: string, value: string): void { this.attributes.set(key, String(value)); }
  getAttribute(key: string): string | null { return this.attributes.has(key) ? this.attributes.get(key)! : null; }
  hasAttribute(key: string): boolean { return this.attributes.has(key); }

  appendChild(child: MockElement): MockElement {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    child.parentElement = this;
    this.children.push(child);
    return child;
  }

  removeChild(child: MockElement): MockElement {
    const idx = this.children.indexOf(child);
    if (idx >= 0) this.children.splice(idx, 1);
    child.parentNode = null;
    child.parentElement = null;
    return child;
  }

  contains(node: unknown): boolean {
    let cur = node as MockElement | null;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentNode;
    }
    return false;
  }

  addEventListener(type: string, fn: (event: MockEvent) => void): void {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(fn);
  }

  removeEventListener(type: string, fn: (event: MockEvent) => void): void {
    this.listeners.get(type)?.delete(fn);
  }

  dispatchEvent(partial: Partial<MockEvent> & { type: string }): MockEvent {
    const event: MockEvent = {
      ...partial,
      target: partial.target ?? this,
      preventDefault() { this.defaultPrevented = true; },
      stopPropagation() { this.stopped = true; },
    };
    for (const fn of [...(this.listeners.get(event.type) ?? [])]) fn(event);
    return event;
  }

  click(): void {
    this.dispatchEvent({ type: 'click' });
  }

  blur(): void {
    if (this.ownerDocument.activeElement === this) {
      this.ownerDocument.activeElement = this.ownerDocument.body;
    }
  }

  matches(selector: string): boolean {
    return selector.split(',').some((part) => {
      const s = part.trim();
      if (s.startsWith('.')) return this.className.split(/\s+/).includes(s.slice(1));
      if (s.startsWith('[') && s.endsWith(']')) {
        const inner = s.slice(1, -1);
        const eq = inner.indexOf('=');
        if (eq === -1) return this.hasAttribute(inner);
        const k = inner.slice(0, eq);
        const v = inner.slice(eq + 1).replace(/^["']|["']$/g, '');
        return this.getAttribute(k) === v;
      }
      return this.tagName.toLowerCase() === s.toLowerCase();
    });
  }

  closest(selector: string): MockElement | null {
    let cur: MockElement | null = this;
    while (cur) {
      if (cur.matches(selector)) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  querySelectorAll(selector: string): MockElement[] {
    const out: MockElement[] = [];
    const walk = (node: MockElement): void => {
      for (const ch of node.children) {
        if (ch.matches(selector)) out.push(ch);
        walk(ch);
      }
    };
    walk(this);
    return out;
  }

  querySelector(selector: string): MockElement | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }

  getBoundingClientRect(): Required<Rect> {
    const r = this._rect;
    return {
      left: r.left,
      top: r.top,
      width: r.width,
      height: r.height,
      right: r.left + r.width,
      bottom: r.top + r.height,
    };
  }

  getContext(type: string) {
    if (this.tagName !== 'CANVAS' || type !== '2d') return null;
    if (!this._ctx) {
      const ops: MockCanvasOp[] = [];
      const ctx = {
        ops,
        globalAlpha: 1,
        fillStyle: '',
        setTransform() {},
        clearRect() { ops.push({ op: 'clear' }); },
        beginPath() {},
        moveTo() {},
        arcTo() {},
        closePath() {},
        arc() { ops.push({ op: 'arc', arg1: ctx.fillStyle }); },
        ellipse() {},
        fill() { ops.push({ op: 'fill', arg1: ctx.fillStyle }); },
        drawImage(img: { src: string }) { ops.push({ op: 'drawImage', arg1: img.src.slice(0, 30) }); },
      };
      this._ctx = ctx;
    }
    return this._ctx;
  }
}

interface MockDocument {
  documentElement: MockElement;
  body: MockElement;
  activeElement: MockElement;
  createElement(tag: string): MockElement;
  querySelectorAll(sel: string): MockElement[];
  querySelector(sel: string): MockElement | null;
  addEventListener(type: string, fn: (event: MockEvent) => void, cap?: boolean): void;
  removeEventListener(type: string, fn: (event: MockEvent) => void, cap?: boolean): void;
}

interface MockVNode {
  type: unknown;
  props: Record<string, unknown>;
  children: unknown[];
}

function createReactMock() {
  let stateSlot = 0;
  let states: unknown[] = [];
  let effects: Array<{ i: number; fn: () => unknown }> = [];
  let cleanups: Array<(() => void) | null> = [];
  let memos: Array<{ val: unknown; deps?: unknown[] }> = [];
  let refs: Array<{ current: unknown }> = [];

  return {
    createElement(type: unknown, props: Record<string, unknown> | null, ...children: unknown[]): MockVNode {
      return { type, props: props || {}, children: children.flat() };
    },
    useState<T>(init: T | (() => T)): [T, (next: T | ((prev: T) => T)) => void] {
      const i = stateSlot++;
      if (!(i in states)) states[i] = typeof init === 'function' ? (init as () => T)() : init;
      const set = (next: T | ((prev: T) => T)): void => {
        states[i] = typeof next === 'function' ? (next as (prev: T) => T)(states[i] as T) : next;
      };
      return [states[i] as T, set];
    },
    useRef<T>(init: T): { current: T } {
      const i = stateSlot++;
      if (!(i in refs)) refs[i] = { current: init };
      return refs[i] as { current: T };
    },
    useMemo<T>(fn: () => T, deps?: unknown[]): T {
      const i = stateSlot++;
      const prev = memos[i];
      if (!prev || !deps || !prev.deps || deps.some((d, k) => !Object.is(d, prev.deps![k]))) {
        memos[i] = { val: fn(), deps };
      }
      return memos[i]!.val as T;
    },
    useEffect(fn: () => unknown): void {
      const i = stateSlot++;
      effects.push({ i, fn });
    },
    _render(Component: (props: Record<string, unknown>) => unknown, props: Record<string, unknown>): MockVNode | null {
      stateSlot = 0;
      effects = [];
      let tree = Component(props) as MockVNode | null;
      while (tree && typeof tree === 'object' && typeof tree.type === 'function') {
        tree = (tree.type as (p: Record<string, unknown>) => MockVNode | null)(tree.props);
      }
      for (const e of effects) {
        if (cleanups[e.i]) {
          cleanups[e.i]!();
          cleanups[e.i] = null;
        }
        const cleanup = e.fn();
        if (typeof cleanup === 'function') cleanups[e.i] = cleanup as () => void;
      }
      return tree;
    },
    _unmount(): void {
      for (const c of cleanups) if (typeof c === 'function') c();
      states = [];
      memos = [];
      refs = [];
      cleanups = [];
    },
  };
}

function findVNodes(node: unknown, pred: (n: MockVNode) => boolean, acc: MockVNode[] = []): MockVNode[] {
  if (!node || typeof node !== 'object') return acc;
  const vn = node as MockVNode;
  if ('type' in vn && 'props' in vn && pred(vn)) acc.push(vn);
  if (Array.isArray(vn.children)) {
    for (const ch of vn.children) findVNodes(ch, pred, acc);
  }
  return acc;
}

function createHostEnv() {
  const docListeners = new Map<string, Set<(event: MockEvent) => void>>();
  const doc: MockDocument = {
    documentElement: null as unknown as MockElement,
    body: null as unknown as MockElement,
    activeElement: null as unknown as MockElement,
    createElement(tag: string) { return new MockElement(tag, doc); },
    querySelectorAll(sel: string) { return doc.body.querySelectorAll(sel); },
    querySelector(sel: string) { return doc.body.querySelector(sel); },
    addEventListener(type: string, fn: (event: MockEvent) => void, cap?: boolean) {
      const key = `${type}:${!!cap}`;
      if (!docListeners.has(key)) docListeners.set(key, new Set());
      docListeners.get(key)!.add(fn);
    },
    removeEventListener(type: string, fn: (event: MockEvent) => void, cap?: boolean) {
      docListeners.get(`${type}:${!!cap}`)?.delete(fn);
    },
  };
  doc.documentElement = new MockElement('html', doc);
  doc.body = new MockElement('body', doc);
  doc.documentElement.appendChild(doc.body);
  doc.activeElement = doc.body;

  const winListeners = new Map<string, Set<(event: MockEvent) => void>>();
  let rafId = 0;
  const rafQueue = new Map<number, (t: number) => void>();
  let intervalId = 0;
  const intervals = new Map<number, { fn: () => void; ms: number }>();
  let now = 1000;
  const storage = new Map<string, string>();
  const images: Array<{ src: string; onload?: () => void; finishLoad(): void }> = [];

  class MockImage {
    src = '';
    onload?: () => void;
    constructor() { images.push(this); }
    finishLoad(): void { this.onload?.(); }
  }

  const resizeObsInstances: Array<{ trigger(): void }> = [];
  class MockResizeObserver {
    private cb: () => void;
    constructor(cb: () => void) {
      this.cb = cb;
      resizeObsInstances.push(this);
    }
    observe(): void {}
    disconnect(): void {}
    trigger(): void { this.cb(); }
  }

  const mutObsInstances: Array<{ trigger(records: unknown[]): void }> = [];
  class MockMutationObserver {
    private cb: (records: unknown[]) => void;
    private active = false;
    constructor(cb: (records: unknown[]) => void) {
      this.cb = cb;
      mutObsInstances.push(this);
    }
    observe(): void { this.active = true; }
    disconnect(): void { this.active = false; }
    trigger(records: unknown[]): void { if (this.active) this.cb(records); }
  }

  const win = {
    innerWidth: 1280,
    innerHeight: 800,
    scrollX: 0,
    scrollY: 0,
    devicePixelRatio: 1,
    localStorage: {
      getItem: (k: string) => (storage.has(k) ? storage.get(k)! : null),
      setItem: (k: string, v: string) => { storage.set(k, String(v)); },
    },
    getComputedStyle: (el: MockElement) => el._computed,
    requestAnimationFrame(fn: (t: number) => void) {
      const id = ++rafId;
      rafQueue.set(id, fn);
      return id;
    },
    cancelAnimationFrame(id: number) { rafQueue.delete(id); },
    setInterval(fn: () => void, ms: number) {
      const id = ++intervalId;
      intervals.set(id, { fn, ms });
      return id;
    },
    clearInterval(id: number) { intervals.delete(id); },
    addEventListener(type: string, fn: (event: MockEvent) => void, cap?: boolean) {
      const key = `${type}:${!!cap}`;
      if (!winListeners.has(key)) winListeners.set(key, new Set());
      winListeners.get(key)!.add(fn);
    },
    removeEventListener(type: string, fn: (event: MockEvent) => void, cap?: boolean) {
      winListeners.get(`${type}:${!!cap}`)?.delete(fn);
    },
    dispatchKey(type: string, opts: Partial<MockEvent>) {
      const ev: MockEvent = {
        type,
        key: opts.key ?? '',
        code: opts.code ?? '',
        metaKey: !!opts.metaKey,
        ctrlKey: !!opts.ctrlKey,
        altKey: !!opts.altKey,
        repeat: !!opts.repeat,
        target: opts.target ?? doc.body,
        defaultPrevented: false,
        stopped: false,
        preventDefault() { this.defaultPrevented = true; },
        stopPropagation() { this.stopped = true; },
      };
      for (const cap of [true, false]) {
        for (const fn of [...(winListeners.get(`${type}:${cap}`) ?? [])]) fn(ev);
      }
      return ev;
    },
    __ModuleLoader__: {
      loaded: null as { id: string; factory: (req: (id: string) => unknown) => { inject: readonly string[]; apply(ctx: unknown): void } } | null,
      load(entry: { id: string; factory: (req: (id: string) => unknown) => { inject: readonly string[]; apply(ctx: unknown): void } }) {
        this.loaded = entry;
      },
    },
  };

  function flushRaf(stepMs = 16): void {
    now += stepMs;
    const batch = [...rafQueue.entries()];
    rafQueue.clear();
    for (const [, fn] of batch) fn(now);
  }

  vm.runInNewContext(
    CLIENT_BUNDLE,
    {
      window: win,
      document: doc,
      navigator: { language: 'en-US' },
      performance: { now: () => now },
      Image: MockImage,
      ResizeObserver: MockResizeObserver,
      MutationObserver: MockMutationObserver,
      console,
      Math,
      Date,
      Intl,
      Number,
      String,
      Object,
      Array,
      Set,
      Map,
      WeakMap,
    },
    { filename: 'client.js' },
  );

  return { win, doc, flushRaf, images, resizeObsInstances, mutObsInstances, intervals };
}

describe('Built client.js integration under DeepSeek Harness host', () => {
  it('verifies full plugin lifecycle: slot wiring, fallback heatmap, dsh-claude-style overlay, zoom, i18n, games, and teardown', () => {
    const env = createHostEnv();
    const loaded = env.win.__ModuleLoader__.loaded;
    assert.ok(loaded, 'client.js must register with window.__ModuleLoader__.load');
    assert.equal(loaded.id, 'dsh-just-relax');

    const React = createReactMock();
    const plugin = loaded.factory((id) => {
      if (id === 'react') return React;
      throw new Error('Unexpected module require: ' + id);
    });
    assert.equal(env.images.length, 0, 'factory must stay side-effect-free (lazy sprite allocation)');
    assert.deepEqual([...plugin.inject], ['slots', 'locale']);

    const dicts = new Map<string, Record<string, string>>();
    let registerCalls = 0;
    let activeLocale = 'en';
    const localeListeners = new Set<() => void>();
    const disposers: Array<() => void> = [];
    const registeredSlots: Array<{
      opts: { name: string; id: string; order?: number; locale?: string };
      Comp: (props: Record<string, unknown>) => unknown;
    }> = [];

    const ctx = {
      effect(fn: () => unknown) {
        const d = fn();
        if (typeof d === 'function') disposers.push(d as () => void);
      },
      locale: {
        register(ns: string, localeOrDicts: string | Record<string, Record<string, string>>, dict?: Record<string, string>) {
          registerCalls += 1;
          const pairs = typeof localeOrDicts === 'string'
            ? [[localeOrDicts, dict!] as const]
            : Object.entries(localeOrDicts);
          for (const [loc, d] of pairs) dicts.set(`${ns}:${loc}`, d);
          return () => {
            for (const [loc] of pairs) dicts.delete(`${ns}:${loc}`);
          };
        },
        bind(ns: string) {
          return (key: string) => dicts.get(`${ns}:${activeLocale}`)?.[key] ?? dicts.get(`${ns}:en`)?.[key] ?? key;
        },
        getLocale() { return { active: activeLocale }; },
        subscribe(fn: () => void) {
          localeListeners.add(fn);
          return () => { localeListeners.delete(fn); };
        },
        _setLocale(next: string) {
          activeLocale = next;
          for (const fn of localeListeners) fn();
        },
      },
      slots: {
        inject(_slotName: string, fn: () => unknown) {
          const d = fn();
          if (typeof d === 'function') disposers.push(d as () => void);
        },
        register(
          opts: { name: string; id: string; order?: number; locale?: string },
          Comp: (props: Record<string, unknown>) => unknown,
        ) {
          registeredSlots.push({ opts, Comp });
          return () => {};
        },
      },
    };

    plugin.apply(ctx);

    // 1. Atomic locale registration & conversation.input.dock slot contract
    assert.equal(registeredSlots.length, 1);
    assert.equal(registeredSlots[0]!.opts.name, 'conversation.input.dock');
    assert.equal(registeredSlots[0]!.opts.locale, 'just-relax');
    assert.equal(registerCalls, 1, 'v0.2.2-rc.5 atomic locale.register(ns, { en, zh }) called once');
    assert.ok(dicts.has('just-relax:en') && dicts.has('just-relax:zh'));

    const Bound = registeredSlots[0]!.Comp;

    // 2. Strict selector hooks + SessionListState.byId parsing + blank/active visibility
    const todayTs = Date.now();
    const mockSessions = {
      ids: ['s1', 's2', 's3'],
      byId: {
        s1: { id: 's1', blank: false, updatedAt: todayTs },
        s2: { id: 's2', blank: false, updatedAt: todayTs - 86400000 },
        s3: { id: 's3', blank: true, updatedAt: todayTs },
      },
      phase: 'ready',
    };
    const useSessionsStrict = <S,>(sel: (s: typeof mockSessions) => S): S => {
      assert.equal(typeof sel, 'function', 'useSessions MUST receive a selector');
      return sel(mockSessions);
    };
    const useSessionStrict = (blank: boolean) => <S,>(sel: (s: { sessionId: string; blank: boolean }) => S): S => {
      assert.equal(typeof sel, 'function', 'useSession MUST receive a selector');
      return sel({ sessionId: 's3', blank });
    };

    const treeBlank = React._render(Bound, {
      useSessions: useSessionsStrict,
      useSession: useSessionStrict(true),
      t: ctx.locale.bind('just-relax'),
    });
    assert.ok(treeBlank !== null, 'fallback card must render on blank session without skin');
    const cells = findVNodes(treeBlank, (n) => n.type === 'span' && 'data-level' in n.props);
    const activeCells = cells.filter((n) => Number(n.props['data-level']) > 0);
    assert.equal(activeCells.length, 2, 'collectActivity parses real byId sessions and skips blank:true');

    const treeActive = React._render(Bound, {
      useSessions: useSessionsStrict,
      useSession: useSessionStrict(false),
      t: ctx.locale.bind('just-relax'),
    });
    assert.equal(treeActive, null, 'fallback card must hide on active non-blank conversations');

    // 3. Settings preview (.dsh-claude-home-sample) MUST be ignored
    const sampleCard = env.doc.createElement('span');
    sampleCard.className = 'dsh-claude-home-sample';
    const samplePanel = env.doc.createElement('span');
    samplePanel.className = 'dsh-claude-home-panel dsh-claude-home-sample-panel';
    samplePanel._rect = { left: 100, top: 100, width: 200, height: 140 };
    const sampleHeat = env.doc.createElement('span');
    sampleHeat.className = 'dsh-claude-home-heat';
    sampleHeat._rect = { left: 110, top: 140, width: 170, height: 70 };
    for (let i = 0; i < 18 * 7; i += 1) {
      const c = env.doc.createElement('span');
      c.className = 'dsh-claude-home-heat-cell';
      c._rect = { left: 110 + Math.floor(i / 7) * 9, top: 140 + (i % 7) * 9, width: 7, height: 7 };
      sampleHeat.appendChild(c);
    }
    samplePanel.appendChild(sampleHeat);
    sampleCard.appendChild(samplePanel);
    env.doc.body.appendChild(sampleCard);
    env.mutObsInstances[0]!.trigger([{ target: env.doc.body, addedNodes: [sampleCard], removedNodes: [] }]);
    env.flushRaf();
    assert.equal(env.doc.querySelector('[data-just-relax="overlay"]'), null);

    // 4. Real dsh-claude-style panel with column-flow gap & 1.25 CSS page zoom
    env.doc.body.setAttribute('data-dsh-claude-page-zoom', '1.25');
    env.doc.body._computed.zoom = '1.25';
    const z = 1.25;
    const realPanel = env.doc.createElement('section');
    realPanel.className = 'dsh-claude-home-panel';
    realPanel.setAttribute('data-dsh-claude-home-panel', '');
    realPanel._computed.backgroundColor = 'rgb(245, 244, 240)';
    realPanel._rect = { left: 100 * z, top: 80 * z, width: 480 * z, height: 220 * z };

    const realHeat = env.doc.createElement('div');
    realHeat.className = 'dsh-claude-home-heat';
    realHeat._computed.columnGap = '4px';
    realHeat._computed.rowGap = '4px';
    realHeat._rect = { left: 112 * z, top: 150 * z, width: 464 * z, height: 122 * z };
    for (let col = 0; col < 26; col += 1) {
      for (let row = 0; row < 7; row += 1) {
        const c = env.doc.createElement('span');
        c.className = 'dsh-claude-home-heat-cell';
        c._rect = { left: (112 + col * 18) * z, top: (150 + row * 18) * z, width: 14 * z, height: 14 * z };
        realHeat.appendChild(c);
      }
    }
    realPanel.appendChild(realHeat);
    env.doc.body.appendChild(realPanel);
    env.mutObsInstances[0]!.trigger([{ target: env.doc.body, addedNodes: [realPanel], removedNodes: [] }]);
    env.flushRaf();

    const overlay = env.doc.querySelector('[data-just-relax="overlay"]');
    assert.ok(overlay, 'overlay must anchor to real dsh-claude-home-heat');
    assert.equal(overlay.style.left, '112px');
    assert.equal(overlay.style.top, '150px');
    assert.equal(overlay.style.width, '464px');
    assert.equal(overlay.style.height, '122px');

    // 5. Tooltip borderRadius='8px' and survival across abandon -> re-anchor
    const eggBtn = overlay.querySelector('button');
    assert.ok(eggBtn);
    eggBtn.dispatchEvent({ type: 'mouseenter' });
    const tip1 = overlay.children.find((el) => el.tagName === 'DIV');
    assert.ok(tip1 && tip1.isConnected);
    assert.equal(tip1.style.borderRadius, '8px');
    assert.equal(tip1.children[0]!.textContent, 'Juuuuust Relax');

    realPanel.removeChild(realHeat);
    env.doc.body.removeChild(realPanel);
    for (let m = 0; m < 3; m += 1) {
      env.mutObsInstances[0]!.trigger([{ target: env.doc.body, addedNodes: [], removedNodes: [realPanel] }]);
      env.flushRaf();
    }
    assert.equal(env.doc.querySelector('[data-just-relax="overlay"]'), null);

    realPanel.appendChild(realHeat);
    env.doc.body.appendChild(realPanel);
    env.mutObsInstances[0]!.trigger([{ target: env.doc.body, addedNodes: [realPanel], removedNodes: [] }]);
    env.flushRaf();

    const overlay2 = env.doc.querySelector('[data-just-relax="overlay"]');
    assert.ok(overlay2 && overlay2 !== overlay);
    const eggBtn2 = overlay2.querySelector('button')!;
    eggBtn2.dispatchEvent({ type: 'mouseenter' });
    const tip2 = overlay2.children.find((el) => el.tagName === 'DIV');
    assert.ok(tip2 && tip2.isConnected && tip2.style.display === 'block');

    // 6. Focus guard: hovering egg does not hijack Enter on another focused button
    const otherBtn = env.doc.createElement('button');
    env.doc.body.appendChild(otherBtn);
    env.doc.activeElement = otherBtn;
    const enterOther = env.win.dispatchKey('keydown', { key: 'Enter', code: 'Enter', target: otherBtn });
    assert.equal(enterOther.defaultPrevented, false);
    assert.equal(overlay2.querySelector('canvas'), null);

    // 7. Live locale sync + macOS v0.2.2 drag attributes + Snake pause + theme switch + Breakout dark ball
    ctx.locale._setLocale('zh');
    assert.equal(tip2.children[0]!.textContent, '放～轻～松');
    assert.equal(tip2.children[0]!.style.fontStyle, 'normal');
    assert.equal(eggBtn2.getAttribute('aria-label'), 'Just Relax：开始小游戏');
    assert.equal(eggBtn2.getAttribute('data-window-drag-controls'), '');

    eggBtn2.click();
    assert.ok(env.images.length >= 1, 'sprites load lazily when gameplay starts');
    const canvas = overlay2.querySelector('canvas')!;
    const statusEl = overlay2.querySelector('[data-just-relax="status"]')!;
    assert.equal(canvas.getAttribute('data-window-drag-exclude'), '');
    assert.equal(statusEl.style.display, 'none');

    env.win.dispatchKey('keydown', { key: ' ', code: 'Space', repeat: false });
    env.flushRaf();
    assert.equal(statusEl.style.display, 'flex');
    assert.equal(statusEl.children[0]!.textContent, '已暂停');

    realPanel._computed.backgroundColor = 'rgb(28, 28, 30)';
    env.resizeObsInstances.at(-1)!.trigger();
    env.flushRaf();
    assert.equal(canvas.style.background, 'rgb(28, 28, 30)');

    // Switch to Breakout, finish sprite load, verify white backdrop behind BALL_ICON
    env.win.dispatchKey('keydown', { key: ' ', code: 'Space', repeat: false });
    const modeBtn = overlay2.querySelectorAll('button').find((b) => b.textContent === '打砖块');
    assert.ok(modeBtn);
    modeBtn.click();
    for (const img of env.images) img.finishLoad();
    const bCanvas = overlay2.querySelector('canvas')!;
    env.flushRaf(16);
    assert.ok(bCanvas._ctx!.ops.some((op) => op.op === 'fill' && op.arg1 === '#f5f6f8'));
    assert.ok(bCanvas._ctx!.ops.some((op) => op.op === 'drawImage'));

    // Ctrl+R and open dialogs must never be hijacked
    assert.equal(env.win.dispatchKey('keydown', { key: 'r', code: 'KeyR', ctrlKey: true }).defaultPrevented, false);
    const modal = env.doc.createElement('div');
    modal.setAttribute('role', 'dialog');
    modal._rect = { left: 200, top: 200, width: 400, height: 300 };
    env.doc.body.appendChild(modal);
    assert.equal(env.win.dispatchKey('keydown', { key: ' ', code: 'Space' }).defaultPrevented, false);
    env.doc.body.removeChild(modal);

    // 8. Models tab suppresses fallback card while dsh-claude-style panel stays visible
    realPanel.removeChild(realHeat);
    for (let m = 0; m < 3; m += 1) {
      env.mutObsInstances[0]!.trigger([{ target: realPanel, addedNodes: [], removedNodes: [realHeat] }]);
      env.flushRaf();
    }
    const treeModelsTab = React._render(Bound, {
      useSessions: useSessionsStrict,
      useSession: useSessionStrict(true),
      t: ctx.locale.bind('just-relax'),
    });
    assert.equal(treeModelsTab, null);

    // 9. Clean teardown removes timers and overlay
    React._unmount();
    for (const dispose of disposers) dispose();
    assert.equal(env.intervals.size, 0);
    assert.equal(env.doc.querySelector('[data-just-relax="overlay"]'), null);
  });
});
