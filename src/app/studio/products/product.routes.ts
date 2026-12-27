import { Routes } from '@angular/router';
import { DrawerLayout } from '@shared/components/_layout/drawer-layout/drawer-layout';
import { unsavedChangesGuard } from '@shared/guards/unsaved-changes.guard';
import { detailResolver } from '@shared/utils/detail-resolver';
import { ProductQueries } from '@studio/products/_data-access/product.queries';
import { ProductCreatePage } from '@studio/products/pages/product-create-page';
import { ProductDetailPage } from '@studio/products/pages/product-detail-page';
import { ProductListPage } from '@studio/products/pages/product-list-page';

export const productRoutes: Routes = [
  {
    path: '',
    component: DrawerLayout,
    children: [
      {
        path: '',
        component: ProductListPage,
        outlet: 'list'
      },
      {
        path: 'create',
        component: ProductCreatePage,
        canDeactivate: [unsavedChangesGuard]
      },
      {
        path: ':productId',
        component: ProductDetailPage,
        resolve: { product: detailResolver(ProductQueries, 'productId') },
        canDeactivate: [unsavedChangesGuard]
      }
    ]
  }
];
