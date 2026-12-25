import { Routes } from '@angular/router';
import { StudioLayout } from '@studio/studio-layout';

export const studioRoutes: Routes = [
  {
    path: '',
    component: StudioLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'products',
      },
    ],
  },
];
