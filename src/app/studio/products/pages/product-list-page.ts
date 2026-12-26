import { Component, inject } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { ProductQueries } from '@studio/products/_data-access/product.queries';
import { injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [MatAnchor],
  selector: 'app-product-list-page',
  template: ` <button matButton="filled">Create product</button> `
})
export class ProductListPage {
  private productQueries = inject(ProductQueries);

  list = injectQuery(() => this.productQueries.list());
}
