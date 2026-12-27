import { Component, inject } from '@angular/core';
import { Product } from '@shared/api/product.types';
import { DataForm } from '@shared/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/data-form/data-form.types';
import { CreatePageLayout } from '@shared/layouts/create-page-layout/create-page-layout';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [DataForm, CreatePageLayout],
  selector: 'app-product-create-page',
  template: `
    <app-create-page-layout heading="CreateProduct">
      <app-data-form
        mode="create"
        [queries]="productQueries"
        [formLayout]="formLayout"
        [baseData]="baseData">
      </app-data-form>
    </app-create-page-layout>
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
    },
    {
      title: 'Descriptions',
      fields: [
        {
          key: 'fromDescriptionSv',
          label: 'FromDescriptionSv',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'toDescriptionSv',
          label: 'ToDescriptionSv',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'fromDescriptionEn',
          label: 'FromDescriptionEn',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'toDescriptionEn',
          label: 'ToDescriptionEn',
          kind: 'textarea',
          maxLength: 500
        }
      ]
    }
  ];
}
