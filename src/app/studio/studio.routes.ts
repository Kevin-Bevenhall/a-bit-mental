import { Routes } from '@angular/router';
import { ProductListPage } from '@studio/products/pages/product-list-page';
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
      {
        path: 'products',
        component: ProductListPage,
      },
    ],
  },
];
