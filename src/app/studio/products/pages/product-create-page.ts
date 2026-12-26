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
          label: 'NameSv',
          kind: 'text'
        },
        {
          key: 'name_en',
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
    },
    {
      title: 'Descriptions',
      fields: [
        {
          key: 'from_description_sv',
          label: 'FromDescriptionSv',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'to_description_sv',
          label: 'ToDescriptionSv',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'from_description_en',
          label: 'FromDescriptionEn',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'to_description_en',
          label: 'ToDescriptionEn',
          kind: 'textarea',
          maxLength: 500
        }
      ]
    }
  ];
}
