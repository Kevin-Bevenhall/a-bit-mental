import { Routes } from '@angular/router';
import { ShopLayout } from '@shop/shop-layout';

export const shopRoutes: Routes = [
  {
    path: '',
    component: ShopLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('@shop/home/home-page').then((m) => m.HomePage)
      }
    ]
  }
];
