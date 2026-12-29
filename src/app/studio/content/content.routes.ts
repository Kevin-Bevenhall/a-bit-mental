import { Routes } from '@angular/router';
import { ContentListPage } from '@studio/content/content-list-page/content-list-page';

export const contentRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: ContentListPage
  }
];
