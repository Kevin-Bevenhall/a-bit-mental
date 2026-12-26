import { inject, Service } from '@angular/core';
import { Product, ProductCreate, ProductUpdate } from '@shared/api/product.types';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { ProductService } from '@studio/products/_data-access/product.service';

@Service()
export class ProductQueries extends BaseDataQueries<Product, ProductCreate, ProductUpdate> {
  protected override dataService = inject(ProductService);
  protected override queryKey = 'products';
  protected override entityName = 'Product';
}
