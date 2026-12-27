import { Component, inject, signal } from '@angular/core';
import projectsData from '../../assets/content/projects.json';
import { I18nService } from '../i18n/i18n.service';
import { Localized } from '../i18n/translations';

interface Project {
  project_id: number;
  title: Localized;
  content: Localized;
  url: string;
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css'],
  standalone: true,
})
export class PortfolioComponent {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly lang = this.i18n.lang;
  projects = signal<Project[]>(projectsData.projects);
}
