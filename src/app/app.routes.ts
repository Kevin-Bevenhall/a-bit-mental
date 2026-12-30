import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('@shop/shop.routes').then((m) => m.shopRoutes)
  },
  {
    path: 'studio',
    loadChildren: () => import('@studio/studio.routes').then((m) => m.studioRoutes)
  }
];
