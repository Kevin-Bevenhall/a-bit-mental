import { Service } from '@angular/core';
import { Product, ProductCreate, ProductUpdate } from '@shared/api/product.types';
import { BaseDataService } from '@shared/services/base-data.service';

@Service()
export class ProductService extends BaseDataService<Product, ProductCreate, ProductUpdate> {
  protected override tableName = 'products' as const;
}
