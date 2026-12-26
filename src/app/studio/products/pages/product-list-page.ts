import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductQueries } from '@studio/products/_data-access/product.queries';
import { injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [MatButtonModule],
  selector: 'app-product-list-page',
  template: `
    <button
      matButton="filled"
      (click)="routex()">
      Create product
    </button>
  `
})
export class ProductListPage {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private productQueries = inject(ProductQueries);

  list = injectQuery(() => this.productQueries.list());

  routex() {
    this.router.navigate(['create'], { relativeTo: this.route.parent });
  }
}
