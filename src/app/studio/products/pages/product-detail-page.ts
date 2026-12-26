import { Component, input } from '@angular/core';
import { Product } from '@shared/api/product.types';

@Component({
  imports: [],
  selector: 'app-product-detail-page',
  template: ` <p>product-detail-page works!</p> `
})
export class ProductDetailPage {
  product = input.required<Product>();
}
