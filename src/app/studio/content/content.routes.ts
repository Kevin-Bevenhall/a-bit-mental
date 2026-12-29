import { Routes } from '@angular/router';
import { ContentListPage } from '@studio/content/pages/content-list-page/content-list-page';
import { ContentTab } from '@studio/content/tabs/content-tab/content-tab';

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
        component: ContentTab
      }
    ]
  }
];
