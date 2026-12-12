/**
 * UI copy, English in the source, Thai on screen.
 *
 * Call `tx` / `tf` while rendering, never at module scope: tests pin the English
 * strings and switch the locale to `en` before each test. A string captured at
 * import time would stay in whatever locale loaded the module.
 *
 * A missing Thai entry falls back to the English source, so an untranslated
 * sentence stays readable instead of becoming a key.
 */

import phrases from './i18n/th.json';
import { overrides } from './i18n/overrides.js';

/** @type {Record<string, string>} */
const TH = { ...phrases, ...overrides };

/** @type {'th'|'en'} */
let locale = 'th';

/** @param {'th'|'en'} next */
export function setLocale(next) {
  locale = next === 'en' ? 'en' : 'th';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }
}

/** @returns {'th'|'en'} */
export function getLocale() {
  return locale;
}

/**
 * @param {string} en English source, also the lookup key
 * @returns {string}
 */
export function tx(en) {
  if (typeof en !== 'string' || locale !== 'th') return en;
  return TH[en] ?? en;
}

/**
 * `tx` with `{name}` slots. The English pattern is what tests match.
 * @param {string} en
 * @param {Record<string, string|number>} vars
 * @returns {string}
 */
export function tf(en, vars) {
  return tx(en).replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
}
