/**
 * Locale for the whole app. The store stays mounted across a language change;
 * only the screens remount, so a tune in progress is not wiped.
 */

import React, { useMemo, useState } from 'react';

import { getLocale, setLocale as setLocaleModule } from './i18n.js';

/** @typedef {{ locale: 'th'|'en', setLocale: (next: 'th'|'en') => void }} I18nApi */

/** @type {React.Context<I18nApi|null>} */
const I18nContext = React.createContext(/** @type {I18nApi|null} */ (null));

/** @returns {I18nApi} */
export function useI18n() {
  return React.useContext(I18nContext) ?? {
    locale: getLocale(),
    setLocale: setLocaleModule,
  };
}

/**
 * Remounts the screens when the language changes so every `tx()` runs again.
 * Must sit INSIDE the store, or the remount would rebuild the engine state.
 * @param {{children: React.ReactNode}} props
 */
export function LocaleBoundary({ children }) {
  const { locale } = useI18n();
  return <div key={locale} style={{ display: 'contents' }}>{children}</div>;
}

/**
 * @param {{children: React.ReactNode}} props
 */
export function I18nProvider({ children }) {
  const [locale, setLoc] = useState(getLocale);
  const api = useMemo(() => ({
    locale,
    setLocale(next) {
      setLocaleModule(next);
      setLoc(next);
    },
  }), [locale]);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }
  return <I18nContext.Provider value={api}>{children}</I18nContext.Provider>;
}
