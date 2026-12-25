import { Routes } from '@angular/router';
import { HomeComponent } from './home/home-module';
import { AboutComponent } from './about/about';
import { PortfolioComponent } from './portfolio/portfolio-module';
import { BlogComponent } from './blog/blog-module';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'portfolio', component: PortfolioComponent },
  { path: 'blog', component: BlogComponent },
  // Contact page hidden for now. To restore, re-add this route, its import
  // (ContactComponent from './contact/contact-module') and the nav link in app.html:
  // { path: 'contact', component: ContactComponent },
];
