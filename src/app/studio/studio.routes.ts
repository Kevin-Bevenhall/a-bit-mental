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
        redirectTo: 'products'
      },
      {
        path: 'products',
        loadChildren: () => import('@studio/products/product.routes').then((m) => m.productRoutes)
      },
      {
        path: 'orders',
        loadChildren: () => import('@studio/orders/order.routes').then((m) => m.orderRoutes)
      }
    ]
  }
];
