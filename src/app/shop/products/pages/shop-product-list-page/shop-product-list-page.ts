import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ShopProductImageService } from '@shop/products/_data-access/shop-product-image.service';
import { ShopProductQueries } from '@shop/products/_data-access/shop-product.queries';
import { injectQuery } from '@tanstack/angular-query';
import { orderBy } from 'lodash-es';

const CATEGORIES = { all: undefined, bags: 'bag', accessories: 'accessory', decor: 'decor' } as const;

@Component({
  imports: [
    TranslocoDirective,
    TitleCasePipe,
    RouterLink,
    RouterLinkActive,
    NgOptimizedImage,
    MatFormFieldModule,
    MatSelectModule
  ],
  selector: 'app-shop-product-list-page',
  styleUrl: './shop-product-list-page.scss',
  templateUrl: './shop-product-list-page.html'
})
export class ShopProductListPage {
  private shopProductQueries = inject(ShopProductQueries);
  protected imageService = inject(ShopProductImageService);

  category = input.required<'all' | 'bags' | 'accessories' | 'decor'>();
  sort = signal('Newest');

  list = injectQuery(() => this.shopProductQueries.list(CATEGORIES[this.category()]));

  products = computed(() => {
    const products = this.list.data() ?? [];

    switch (this.sort()) {
      case 'PriceLowToHigh':
        return orderBy(products, 'price', 'asc');
      case 'PriceHighToLow':
        return orderBy(products, 'price', 'desc');
      default:
        return products;
    }
  });

  links = ['all', 'bags', 'accessories', 'decor'] as const;
  sortOptions = ['Newest', 'PriceLowToHigh', 'PriceHighToLow'] as const;
}
