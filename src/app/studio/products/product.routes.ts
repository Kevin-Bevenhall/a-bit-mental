import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@shared/guards/unsaved-changes.guard';
import { DrawerLayout } from '@shared/layouts/drawer-layout/drawer-layout';
import { detailResolver } from '@shared/utils/detail-resolver';
import { ProductQueries } from '@studio/products/_data-access/product.queries';
import { ProductCreatePage } from '@studio/products/pages/product-create-page';
import { ProductDetailPage } from '@studio/products/pages/product-detail-page';
import { ProductListPage } from '@studio/products/pages/product-list-page';
import { ProductDetailTab } from '@studio/products/tabs/product-detail-tab';
import { ProductImageListTab } from '@studio/products/tabs/product-image-list-tab/product-image-list-tab';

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
        runGuardsAndResolvers: 'always',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'details'
          },
          {
            path: 'details',
            component: ProductDetailTab,
            canDeactivate: [unsavedChangesGuard]
          },
          {
            path: 'images',
            component: ProductImageListTab
          }
        ]
      }
    ]
  }
];
