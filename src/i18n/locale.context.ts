import { AsyncLocalStorage } from 'node:async_hooks';
import { DEFAULT_LOCALE, type Locale } from './locale';

const storage = new AsyncLocalStorage<Locale>();

/** Request-scoped locale, set by LocaleMiddleware from Accept-Language. */
export const LocaleContext = {
  run<T>(locale: Locale, fn: () => T): T {
    return storage.run(locale, fn);
  },
  /** The current request's locale, or the default outside a request. */
  get(): Locale {
    return storage.getStore() ?? DEFAULT_LOCALE;
  },
  /** The current request's locale, or undefined outside a request. */
  getIfSet(): Locale | undefined {
    return storage.getStore();
  },
};
