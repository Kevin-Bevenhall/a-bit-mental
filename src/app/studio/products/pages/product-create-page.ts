import { Component, inject } from '@angular/core';
import { Product, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '@shared/api/product.types';
import { DataForm } from '@shared/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/data-form/data-form.types';
import { CreatePageLayout } from '@shared/layouts/create-page-layout/create-page-layout';
import { toOptions, toSortedOptions } from '@shared/utils/options';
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
    status: 'draft'
  };

  formLayout: DataFormLayout<Product> = [
    {
      title: 'Information',
      fields: [
        {
          key: 'nameSv',
          label: 'NameSv',
          kind: 'text',
          required: true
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
          options: toOptions(PRODUCT_STATUSES),
          disabled: true
        },
        {
          key: 'category',
          label: 'Category',
          kind: 'select',
          options: toSortedOptions(PRODUCT_CATEGORIES)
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
