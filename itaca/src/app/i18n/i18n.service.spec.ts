import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { I18nService, LANG_STORAGE_KEY } from './i18n.service';
import { TRANSLATIONS } from './translations';

describe('I18nService', () => {
  function create(): I18nService {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    return TestBed.inject(I18nService);
  }

  beforeEach(() => localStorage.removeItem(LANG_STORAGE_KEY));
  afterEach(() => localStorage.removeItem(LANG_STORAGE_KEY));

  it('uses the saved language', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'es');
    expect(create().lang()).toBe('es');
  });

  it('ignores an unknown saved language', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'fr');
    expect(['en', 'es']).toContain(create().lang());
  });

  it('switches texts, saves the choice and updates <html lang>', () => {
    const i18n = create();
    i18n.setLang('es');
    TestBed.tick();
    expect(i18n.t().nav.home).toBe('Inicio');
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('es');
    expect(document.documentElement.lang).toBe('es');

    i18n.setLang('en');
    TestBed.tick();
    expect(i18n.t().nav.home).toBe('Home');
    expect(document.documentElement.lang).toBe('en');
  });

  it('has the same number of paragraphs and blocks in every language', () => {
    const { en, es } = TRANSLATIONS;
    expect(es.home.intro.length).toBe(en.home.intro.length);
    expect(es.home.blocks.length).toBe(en.home.blocks.length);
    for (const person of ['laika', 'lulo', 'diego'] as const) {
      expect(es.about[person].paragraphs.length).toBe(en.about[person].paragraphs.length);
    }
  });
});
