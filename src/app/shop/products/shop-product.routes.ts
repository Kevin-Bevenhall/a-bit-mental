import { CanMatchFn, Routes } from '@angular/router';
import { ShopProductDetailPage } from '@shop/products/pages/shop-product-detail-page/shop-product-detail-page';
import { ShopProductListPage } from '@shop/products/pages/shop-product-list-page/shop-product-list-page';

const isCategory: CanMatchFn = (_route, [segment]) => ['all', 'bags', 'accessories', 'decor'].includes(segment.path);

export const shopProductRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'all'
  },
  {
    path: ':category',
    canMatch: [isCategory],
    component: ShopProductListPage
  },
  {
    path: ':productId',
    component: ShopProductDetailPage
  }
];
