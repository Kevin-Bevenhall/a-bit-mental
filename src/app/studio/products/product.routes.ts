import { Routes } from '@angular/router';
import { detailResolver } from '@shared/utils/detail-resolver';
import { ProductQueries } from '@studio/products/_data-access/product.queries';
import { ProductCreatePage } from '@studio/products/pages/product-create-page';
import { ProductDetailPage } from '@studio/products/pages/product-detail-page';
import { ProductListPage } from '@studio/products/pages/product-list-page';

export const productRoutes: Routes = [
  {
    path: '',
    component: ProductListPage
  },
  {
    path: 'create',
    component: ProductCreatePage
  },
  {
    path: ':productId',
    component: ProductDetailPage,
    resolve: { product: detailResolver(ProductQueries, 'productId') }
  }
];
