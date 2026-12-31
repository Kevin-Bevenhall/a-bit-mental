import { Routes } from '@angular/router';
import { ShopLayout } from '@shop/shop-layout';

export const shopRoutes: Routes = [
  {
    path: '',
    component: ShopLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('@shop/home/pages/home-page/home-page').then((m) => m.HomePage)
      },
      {
        path: 'products',
        loadChildren: () => import('@shop/products/shop-product.routes').then((m) => m.shopProductRoutes)
      }
    ]
  }
];
