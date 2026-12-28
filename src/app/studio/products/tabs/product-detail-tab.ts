import { Component, inject, input } from '@angular/core';
import { Product, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '@shared/api/product.types';
import { DataForm } from '@shared/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/data-form/data-form.types';
import { toSortedOptions } from '@shared/utils/options';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [DataForm],
  selector: 'app-product-detail-tab',
  styles: ``,
  template: `
    <app-data-form
      mode="detail"
      [queries]="productQueries"
      [formLayout]="formLayout"
      [baseData]="product()">
    </app-data-form>
  `
})
export class ProductDetailTab {
  protected productQueries = inject(ProductQueries);

  product = input.required<Product>();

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
        },
        {
          key: 'status',
          label: 'Status',
          kind: 'select',
          required: true,
          options: toSortedOptions(PRODUCT_STATUSES)
        },
        {
          key: 'category',
          label: 'Category',
          kind: 'select',
          options: toSortedOptions(PRODUCT_CATEGORIES)
        }
      ]
    }
  ];
}
