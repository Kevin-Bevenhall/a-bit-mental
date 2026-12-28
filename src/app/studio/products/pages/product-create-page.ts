import { Component, inject } from '@angular/core';
import { Product, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '@shared/api/product.types';
import { DataForm } from '@shared/components/data-form/data-form';
import { DataFormLayout } from '@shared/components/data-form/data-form.types';
import { CreatePageLayout } from '@shared/layouts/create-page-layout/create-page-layout';
import { toSortedOptions } from '@shared/utils/options';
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
          kind: 'text',
          required: true
        },
        {
          key: 'nameEn',
          kind: 'text',
          required: true
        },
        {
          key: 'price',
          kind: 'number',
          suffix: 'SEK',
          required: true
        },
        {
          key: 'status',
          kind: 'select',
          options: toSortedOptions(PRODUCT_STATUSES),
          disabled: true
        },
        {
          key: 'category',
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
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'toDescriptionSv',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'fromDescriptionEn',
          kind: 'textarea',
          maxLength: 500
        },
        {
          key: 'toDescriptionEn',
          kind: 'textarea',
          maxLength: 500
        }
      ]
    },
    {
      title: 'Measurements',
      fields: [
        {
          key: 'length',
          kind: 'number',
          suffix: 'cm'
        },
        {
          key: 'width',
          kind: 'number',
          suffix: 'cm'
        },
        {
          key: 'height',
          kind: 'number',
          suffix: 'cm'
        },
        {
          key: 'depth',
          kind: 'number',
          suffix: 'cm'
        }
      ]
    },
    {
      title: 'MeasurementNotes',
      fields: [
        {
          key: 'lengthNoteSv',
          kind: 'text'
        },
        {
          key: 'lengthNoteEn',
          kind: 'text'
        },
        {
          key: 'widthNoteSv',
          kind: 'text'
        },
        {
          key: 'widthNoteEn',
          kind: 'text'
        },
        {
          key: 'heightNoteSv',
          kind: 'text'
        },
        {
          key: 'heightNoteEn',
          kind: 'text'
        },
        {
          key: 'depthNoteSv',
          kind: 'text'
        },
        {
          key: 'depthNoteEn',
          kind: 'text'
        }
      ]
    }
  ];
}
