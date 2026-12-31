import { inject, Service } from '@angular/core';
import { ProductCategory } from '@shared/api/product.types';
import { ShopProductService } from '@shop/products/_data-access/shop-product.service';
import { queryOptions } from '@tanstack/angular-query';

@Service()
export class ShopProductQueries {
  private readonly shopProductService = inject(ShopProductService);

  list = (category?: ProductCategory) => {
    return queryOptions({
      queryKey: ['shop-products', 'list', category ?? 'all'] as const,
      queryFn: () => this.shopProductService.getAll(category),
      meta: { errorMessage: 'LoadFailed', entityName: 'Product' }
    });
  };

  detail = (id: number) => {
    return queryOptions({
      queryKey: ['shop-products', 'detail', id] as const,
      queryFn: () => this.shopProductService.getById(id),
      meta: { errorMessage: 'LoadFailed', entityName: 'Product' }
    });
  };
}
