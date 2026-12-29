import { Routes } from '@angular/router';
import { ContentListPage } from '@studio/content/pages/content-list-page/content-list-page';
import { AboutTab } from '@studio/content/tabs/about-tab/about-tab';

export const contentRoutes: Routes = [
  {
    path: '',
    component: ContentListPage,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'about'
      },
      {
        path: 'about',
        component: AboutTab
      }
    ]
  }
];
