import { describe, expect, it } from 'vitest';

import { getLocale, setLocale, tf, tx } from '../../src/ui/i18n.js';

describe('locale', () => {
  it('stays English for the rest of the suite', () => {
    expect(getLocale()).toBe('en');
    expect(tx('HEALTH')).toBe('HEALTH');
    expect(tf('{n} oct', { n: 93 })).toBe('93 oct');
  });

  it('translates a known word in Thai and leaves an unknown sentence in English', () => {
    setLocale('th');
    expect(tx('HEALTH')).toBe('สภาพ');
    expect(tf('{n} oct', { n: 93 })).toBe('93 ออกเทน');
    expect(tx('this sentence is not in the dictionary')).toBe('this sentence is not in the dictionary');
  });
});
