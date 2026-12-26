import { Component, inject } from '@angular/core';
import { Product } from '@shared/api/product.types';
import { DataForm } from '@shared/components/form/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/form/components/data-form/data-form.types';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [DataForm],
  selector: 'app-product-create-page',
  template: `
    <app-data-form
      mode="create"
      [queries]="productQueries"
      [formLayout]="formLayout"
      [baseData]="baseData">
    </app-data-form>
  `
})
export class ProductCreatePage {
  protected productQueries = inject(ProductQueries);

  baseData: Partial<Product> = {
    price: 500
  };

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
