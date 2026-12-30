/**
 * Real Clojure for the hero REPL: SCI (via Scittle) loaded on first
 * interaction, never on page load, so it costs nothing until someone
 * actually wants to type Clojure.
 */
// Served as-is from public/ (Scittle 0.8.33, EPL-1.0) so the bundler
// never touches it. Bump the file name together with the version.
const scittleUrl = '/vendor/scittle-0.8.33.js';

export interface SiteBridge {
  scroll: (id: string) => void;
  theme: (name?: string) => string;
}

export interface SciResult {
  /** Lines written with println/prn during evaluation. */
  printed: string[];
  /** The printed (pr-str) value of the last form. */
  value: string;
}

export type SciEval = (src: string) => SciResult;

interface ScittleCore {
  eval_string: (src: string) => unknown;
}

declare global {
  interface Window {
    scittle?: { core: ScittleCore };
    __jrSite?: SiteBridge & { ready: () => void };
    __jrLast?: unknown;
  }
}

// The site commands live in public/repl/site.cljs, referenced by a
// <script type="application/x-scittle" data-repl-site> tag in the hero.
// Browsers ignore that type, so we fetch the file ourselves in parallel
// with Scittle and evaluate its source directly once both are ready.
const SITE_TAG = 'script[type="application/x-scittle"][data-repl-site]';
const DEFAULT_SITE_URL = '/repl/site.cljs';
const READY_TIMEOUT_MS = 8000;

let loading: Promise<SciEval | null> | null = null;

/**
 * Evaluate with console output captured: Scittle's println writes to
 * console.log, and evaluation is synchronous, so a temporary wrapper
 * collects exactly what this form printed.
 */
function evaluate(core: ScittleCore, src: string): SciResult {
  const printed: string[] = [];
  const log = console.log;
  console.log = (...args: unknown[]) => {
    printed.push(args.map(String).join(' '));
  };
  try {
    window.__jrLast = core.eval_string(src);
    const value = core.eval_string('(pr-str js/__jrLast)');
    return { printed, value: String(value) };
  } finally {
    console.log = log;
    window.__jrLast = undefined;
  }
}

/**
 * Load Scittle and site.cljs in parallel, then evaluate site.cljs.
 * Resolves to null when either can't load (offline, blocked…), so the
 * caller can fall back.
 */
export function loadSci(site: SiteBridge): Promise<SciEval | null> {
  loading ??= new Promise((resolve) => {
    const tag = document.querySelector<HTMLScriptElement>(SITE_TAG);
    const siteUrl = tag?.getAttribute('src') || DEFAULT_SITE_URL;

    let settled = false;
    const controller = new AbortController();
    const finish = (value: SciEval | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(value);
    };
    const timer = setTimeout(() => {
      controller.abort();
      finish(null);
    }, READY_TIMEOUT_MS);

    const scriptReady = new Promise<ScittleCore>((res, rej) => {
      if (window.scittle?.core) {
        res(window.scittle.core);
        return;
      }
      const script = document.createElement('script');
      script.src = scittleUrl;
      script.async = true;
      script.onload = () => {
        const core = window.scittle?.core;
        if (core) res(core);
        else rej(new Error('Scittle loaded without core'));
      };
      script.onerror = () => rej(new Error('Failed to load Scittle'));
      document.head.append(script);
    });

    const siteReady = fetch(siteUrl, { signal: controller.signal }).then(
      (res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch ${siteUrl}: ${res.status}`);
        }
        return res.text();
      },
    );

    Promise.all([scriptReady, siteReady])
      .then(([core, siteSource]) => {
        if (settled) return;
        window.__jrSite = {
          ...site,
          ready: () => {},
        };
        core.eval_string(siteSource);
        finish((src) => evaluate(core, src));
      })
      .catch(() => finish(null));
  });
  return loading;
}
