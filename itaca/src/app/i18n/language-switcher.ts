import { Component, inject } from '@angular/core';
import { I18nService } from './i18n.service';

@Component({
  selector: 'app-language-switcher',
  template: `
    <div class="lang-switcher" role="group" [attr.aria-label]="i18n.t().language.label">
      @for (lang of i18n.langs; track lang; let last = $last) {
        <button
          type="button"
          class="lang-option"
          [class.active]="i18n.lang() === lang"
          [attr.aria-pressed]="i18n.lang() === lang"
          [attr.lang]="lang"
          [attr.title]="i18n.t().language[lang]"
          (click)="i18n.setLang(lang)"
        >
          {{ lang.toUpperCase() }}
        </button>
        @if (!last) {
          <span class="lang-separator" aria-hidden="true">|</span>
        }
      }
    </div>
  `,
  styles: `
    .lang-switcher {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .lang-option {
      background: none;
      border: none;
      color: #888;
      font: inherit;
      font-size: 0.95rem;
      font-weight: 600;
      letter-spacing: 1px;
      cursor: pointer;
      padding: 4px 2px;
      transition: color 0.2s ease;
    }

    .lang-option:hover,
    .lang-option:focus-visible {
      color: #f0ece3;
    }

    .lang-option.active {
      color: #fff;
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    .lang-separator {
      color: #555;
    }
  `,
})
export class LanguageSwitcher {
  protected readonly i18n = inject(I18nService);
}
