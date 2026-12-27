import { Component, inject, signal } from '@angular/core';
import blogData from '../../assets/content/blog.json';
import { I18nService } from '../i18n/i18n.service';
import { Localized } from '../i18n/translations';

interface Post {
  post_id: number;
  /** Post titles stay in the language the article is written in. */
  title: string;
  content: Localized;
  url: string;
}

@Component({
  selector: 'app-blog',
  templateUrl: './blog.html',
  styleUrls: ['./blog.css'],
  standalone: true,
})
export class BlogComponent {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly lang = this.i18n.lang;
  posts = signal<Post[]>(blogData.post);
}
