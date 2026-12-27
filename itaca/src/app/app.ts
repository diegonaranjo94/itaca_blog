import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { I18nService } from './i18n/i18n.service';
import { LanguageSwitcher } from './i18n/language-switcher';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, LanguageSwitcher],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly t = inject(I18nService).t;
  isMenuOpen = signal(false);

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }
}

