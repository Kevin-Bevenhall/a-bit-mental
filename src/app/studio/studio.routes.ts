import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes } from '@angular/router';
import { StudioLayout } from '@studio/studio-layout';

export const studioRoutes: Routes = [
  {
    path: '',
    component: StudioLayout,
    providers: [
      {
        provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
        useValue: { appearance: 'outline', floatLabel: 'always' }
      }
    ],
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
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('@studio/settings/settings-list-page/settings-list-page').then((m) => m.SettingsListPage)
      }
    ]
  }
];
