/**
 * Career sentences are stored in English (the tests read that text). The screen
 * asks for them while rendering, so a language change translates the same job.
 */

import { getLocale, tf, tx } from '../i18n.js';

function piece(part) {
  if (typeof part === 'string') return tx(part);
  if (part?.pattern) return tf(part.pattern, part.vars || {});
  return tx(part?.text ?? '');
}

/** @param {string} text stored English @param {{pattern?: string, vars?: object, pair?: unknown[]}|undefined} spec */
export function shown(text, spec) {
  if (typeof text !== 'string') return text;
  if (getLocale() !== 'th' || !spec) return tx(text);
  if (spec.pair) return tf('{a} And then: {b}', { a: piece(spec.pair[0]), b: piece(spec.pair[1]) });
  if (spec.pattern) return tf(spec.pattern, spec.vars || {});
  return tx(text);
}

/** A check label. `labelKey` is the English pattern; `label` is that pattern already filled. */
export function shownLabel(item) {
  if (!item) return '';
  if (item.labelKey) return tf(item.labelKey, item.labelVars || {});
  return tx(item.label ?? '');
}
