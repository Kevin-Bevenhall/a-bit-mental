import { Routes } from '@angular/router';
import { adminGuard } from '@shared/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'studio'
  },
  {
    path: 'studio',
    canActivate: [adminGuard],
    loadChildren: () => import('./studio/studio.routes').then((m) => m.studioRoutes)
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login-page/login-page').then((m) => m.LoginPage)
  }
];
