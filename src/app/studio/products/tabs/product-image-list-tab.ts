import { Component, inject, input } from '@angular/core';
import { Product } from '@shared/api/product.types';
import { ImageList } from '@shared/components/image-list/image-list';
import { ProductImageService } from '@studio/products/_data-access/product-image.service';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [ImageList],
  selector: 'app-product-image-list-tab',
  template: `
    <app-image-list
      [detailData]="product()"
      [queries]="productQueries"
      [imageService]="productImageService">
    </app-image-list>
  `
})
export class ProductImageListTab {
  productImageService = inject(ProductImageService);
  productQueries = inject(ProductQueries);

  product = input.required<Product>();
}
