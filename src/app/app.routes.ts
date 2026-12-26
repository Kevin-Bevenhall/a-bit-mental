import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'studio',
  },
  {
    path: 'studio',
    loadChildren: () => import('./studio/studio.routes').then((m) => m.studioRoutes),
  },
];
