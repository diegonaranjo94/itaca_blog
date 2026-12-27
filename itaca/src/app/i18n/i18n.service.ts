import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Lang, LANGS, TRANSLATIONS } from './translations';

export const LANG_STORAGE_KEY = 'itaca.lang';
const DEFAULT_LANG: Lang = 'en';

/**
 * Holds the current language and its texts.
 *
 * Prerendered pages are in English. In the browser the language comes from the
 * visitor's last choice, then from the browser's language, then English.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly langs = LANGS;
  readonly lang = signal<Lang>(this.initialLang());
  /** The texts for the current language. */
  readonly t = computed(() => TRANSLATIONS[this.lang()]);

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.lang();
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
    if (this.isBrowser) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Storage can be unavailable (private mode); the choice then lasts for this visit.
      }
    }
  }

  private initialLang(): Lang {
    if (!this.isBrowser) return DEFAULT_LANG;
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved)) return saved;
    } catch {
      // Ignore unavailable storage.
    }
    const browser = navigator.language?.slice(0, 2).toLowerCase();
    return isLang(browser) ? browser : DEFAULT_LANG;
  }
}

function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}
