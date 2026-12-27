import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LANG_STORAGE_KEY } from './i18n/i18n.service';

describe('App', () => {
  afterEach(() => localStorage.removeItem(LANG_STORAGE_KEY));

  beforeEach(async () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'en');
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Itaca Lab');
  });

  it('should render the navigation links', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.nav-links a'),
    ).map((a) => a.textContent?.trim());
    expect(links).toEqual(jasmine.arrayContaining(['Home', 'About', 'Portfolio', 'Blog']));
  });

  it('should show the language switcher in the header and in the menu', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.header-lang app-language-switcher')).toBeTruthy();
    expect(el.querySelector('.nav-links .nav-lang app-language-switcher')).toBeTruthy();
  });

  it('should translate the page when Spanish is picked', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const esButton = Array.from(el.querySelectorAll<HTMLButtonElement>('.header-lang .lang-option')).find(
      (b) => b.textContent?.trim() === 'ES',
    )!;
    esButton.click();
    await fixture.whenStable();
    const links = Array.from(el.querySelectorAll('.nav-links a')).map((a) => a.textContent?.trim());
    expect(links).toEqual(jasmine.arrayContaining(['Inicio', 'Nosotros', 'Portafolio', 'Blog']));
    expect(esButton.getAttribute('aria-pressed')).toBe('true');
  });
});
