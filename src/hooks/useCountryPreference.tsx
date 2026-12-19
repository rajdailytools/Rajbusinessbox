import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CountryCode, CountryConfig, getCountryByCode } from '../data/countries';

const STORAGE_KEY_COUNTRY = 'rbb_preferred_country';
const STORAGE_KEY_REMEMBER = 'rbb_remember_country';
const STORAGE_KEY_CURRENCY = 'rbb_preferred_currency';
const STORAGE_KEY_DECIMALS = 'rbb_preferred_decimals';

export type PreferredCountry = CountryCode | 'all';

interface CountryPreferenceContextValue {
  preferredCountry: PreferredCountry;
  countryConfig: CountryConfig | undefined;
  rememberCountry: boolean;
  preferredCurrency: string;
  preferredDecimals: number;
  setPreferredCountry: (country: PreferredCountry, overrideRemember?: boolean) => void;
  setRememberCountry: (remember: boolean) => void;
  setPreferredCurrency: (code: string) => void;
  setPreferredDecimals: (decimals: number) => void;
  resetPreference: () => void;
}

const CountryPreferenceContext = createContext<CountryPreferenceContextValue | null>(null);

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export const CountryPreferenceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rememberCountry, setRememberState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return readStorage(STORAGE_KEY_REMEMBER) === 'true';
  });

  const [preferredCountry, setCountryState] = useState<PreferredCountry>(() => {
    if (typeof window === 'undefined') return 'all';
    if (readStorage(STORAGE_KEY_REMEMBER) !== 'true') return 'all';
    const saved = readStorage(STORAGE_KEY_COUNTRY);
    if (!saved || saved === 'all') return 'all';
    return getCountryByCode(saved)?.code ?? 'all';
  });

  const [preferredCurrency, setCurrencyState] = useState<string>(() => {
    if (typeof window === 'undefined') return 'USD';
    const savedCurrency = readStorage(STORAGE_KEY_CURRENCY);
    if (savedCurrency) return savedCurrency;
    const savedCountry = readStorage(STORAGE_KEY_COUNTRY);
    return getCountryByCode(savedCountry)?.currencyCode ?? 'USD';
  });

  const [preferredDecimals, setDecimalsState] = useState<number>(() => {
    if (typeof window === 'undefined') return 2;
    const raw = readStorage(STORAGE_KEY_DECIMALS);
    const parsed = raw ? Number(raw) : NaN;
    if (parsed === 0 || parsed === 2 || parsed === 3) return parsed;
    const savedCountry = readStorage(STORAGE_KEY_COUNTRY);
    return getCountryByCode(savedCountry)?.defaultDecimals ?? 2;
  });

  const countryConfig = preferredCountry === 'all' ? undefined : getCountryByCode(preferredCountry);

  const setPreferredCountry = useCallback(
    (country: PreferredCountry, overrideRemember?: boolean) => {
      setCountryState(country);
      const shouldPersist = typeof overrideRemember === 'boolean' ? overrideRemember : rememberCountry;
      if (typeof overrideRemember === 'boolean') {
        setRememberState(overrideRemember);
        writeStorage(STORAGE_KEY_REMEMBER, overrideRemember ? 'true' : null);
      }

      if (country !== 'all') {
        const cfg = getCountryByCode(country);
        if (cfg) {
          setCurrencyState(cfg.currencyCode);
          setDecimalsState(cfg.defaultDecimals);
          if (shouldPersist) {
            writeStorage(STORAGE_KEY_CURRENCY, cfg.currencyCode);
            writeStorage(STORAGE_KEY_DECIMALS, String(cfg.defaultDecimals));
          }
        }
      }

      if (shouldPersist) {
        writeStorage(STORAGE_KEY_COUNTRY, country === 'all' ? null : country);
      } else if (country === 'all') {
        writeStorage(STORAGE_KEY_COUNTRY, null);
      }
    },
    [rememberCountry]
  );

  const setRememberCountry = useCallback(
    (remember: boolean) => {
      setRememberState(remember);
      if (remember) {
        writeStorage(STORAGE_KEY_REMEMBER, 'true');
        writeStorage(STORAGE_KEY_COUNTRY, preferredCountry === 'all' ? null : preferredCountry);
        writeStorage(STORAGE_KEY_CURRENCY, preferredCurrency);
        writeStorage(STORAGE_KEY_DECIMALS, String(preferredDecimals));
      } else {
        writeStorage(STORAGE_KEY_REMEMBER, null);
        writeStorage(STORAGE_KEY_COUNTRY, null);
        writeStorage(STORAGE_KEY_CURRENCY, null);
        writeStorage(STORAGE_KEY_DECIMALS, null);
      }
    },
    [preferredCountry, preferredCurrency, preferredDecimals]
  );

  const setPreferredCurrency = useCallback(
    (code: string) => {
      setCurrencyState(code);
      if (rememberCountry) {
        writeStorage(STORAGE_KEY_CURRENCY, code);
      }
    },
    [rememberCountry]
  );

  const setPreferredDecimals = useCallback(
    (decimals: number) => {
      const clamped = decimals === 0 || decimals === 3 ? decimals : 2;
      setDecimalsState(clamped);
      if (rememberCountry) {
        writeStorage(STORAGE_KEY_DECIMALS, String(clamped));
      }
    },
    [rememberCountry]
  );

  const resetPreference = useCallback(() => {
    setRememberState(false);
    setCountryState('all');
    setCurrencyState('USD');
    setDecimalsState(2);
    writeStorage(STORAGE_KEY_REMEMBER, null);
    writeStorage(STORAGE_KEY_COUNTRY, null);
    writeStorage(STORAGE_KEY_CURRENCY, null);
    writeStorage(STORAGE_KEY_DECIMALS, null);
  }, []);

  useEffect(() => {
    // Sync storage cleanly if rememberCountry toggles off externally
    if (!rememberCountry) {
      writeStorage(STORAGE_KEY_COUNTRY, null);
    }
  }, [rememberCountry]);

  return (
    <CountryPreferenceContext.Provider
      value={{
        preferredCountry,
        countryConfig,
        rememberCountry,
        preferredCurrency,
        preferredDecimals,
        setPreferredCountry,
        setRememberCountry,
        setPreferredCurrency,
        setPreferredDecimals,
        resetPreference,
      }}
    >
      {children}
    </CountryPreferenceContext.Provider>
  );
};

export function useCountryPreference(): CountryPreferenceContextValue {
  const ctx = useContext(CountryPreferenceContext);
  if (!ctx) {
    throw new Error('useCountryPreference must be used inside CountryPreferenceProvider');
  }
  return ctx;
}
