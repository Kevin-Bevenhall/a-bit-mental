import { Component } from '@angular/core';
import { ProductCreate } from '@shared/api/product.types';
import { DataForm } from '@shared/components/form/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/form/components/data-form/data-form.types';

@Component({
  imports: [DataForm],
  selector: 'app-product-create-page',
  template: `
    <app-data-form
      mode="create"
      [formLayout]="formLayout"
      [baseData]="baseData">
    </app-data-form>
  `
})
export class ProductCreatePage {
  baseData: Partial<ProductCreate> = {
    price: 500
  };

  formLayout: DataFormLayout<ProductCreate> = [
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
