import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from '@shared/api/product.types';
import { DetailPageLayout } from '@shared/layouts/detail-page-layout/detail-page-layout';
import { TabItems } from '@shared/layouts/layout.types';

@Component({
  imports: [DetailPageLayout, RouterOutlet],
  selector: 'app-product-detail-page',
  template: `
    <app-detail-page-layout
      width="wide"
      [heading]="product().name"
      [tabItems]="tabItems">
      <router-outlet />
    </app-detail-page-layout>
  `
})
export class ProductDetailPage {
  product = input.required<Product>();

  tabItems: TabItems = [
    {
      label: 'Details',
      path: 'details'
    },
    {
      label: 'Images',
      path: 'images'
    }
  ];
}
