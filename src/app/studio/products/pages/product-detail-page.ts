import { Component, computed, inject, input } from '@angular/core';
import { Product } from '@shared/api/product.types';
import { DataForm } from '@shared/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/data-form/data-form.types';
import { DetailPageLayout } from '@shared/layouts/detail-page-layout/detail-page-layout';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [DataForm, DetailPageLayout],
  selector: 'app-product-detail-page',
  template: `
    <app-detail-page-layout [heading]="productName()">
      <app-data-form
        mode="detail"
        [queries]="productQueries"
        [formLayout]="formLayout"
        [baseData]="product()">
      </app-data-form>
    </app-detail-page-layout>
  `
})
export class ProductDetailPage {
  protected productQueries = inject(ProductQueries);

  product = input.required<Product>();

  productName = computed(() => this.product().nameSv);

  formLayout: DataFormLayout<Product> = [
    {
      title: 'Information',
      fields: [
        {
          key: 'nameSv',
          label: 'NameSv',
          kind: 'text'
        },
        {
          key: 'nameEn',
          label: 'NameEn',
          kind: 'text',
          required: true
        },
        {
          key: 'price',
          label: 'Price',
          kind: 'number',
          suffix: 'SEK',
          required: true
        }
      ]
    }
  ];
}
