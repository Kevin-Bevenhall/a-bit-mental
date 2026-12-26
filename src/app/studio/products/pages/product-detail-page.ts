import { Component, inject, input } from '@angular/core';
import { Product } from '@shared/api/product.types';
import { DataForm } from '@shared/components/form/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/form/components/data-form/data-form.types';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [DataForm],
  selector: 'app-product-detail-page',
  template: `
    <app-data-form
      mode="detail"
      [queries]="productQueries"
      [formLayout]="formLayout"
      [baseData]="product()">
    </app-data-form>
  `
})
export class ProductDetailPage {
  protected productQueries = inject(ProductQueries);

  product = input.required<Product>();

  formLayout: DataFormLayout<Product> = [
    {
      title: 'Information',
      fields: [
        {
          key: 'name_sv',
          label: 'Name (sv)',
          kind: 'text'
        },
        {
          key: 'name_en',
          label: 'Name (en)',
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
