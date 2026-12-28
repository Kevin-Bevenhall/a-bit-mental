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
          key: 'name',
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
          options: toSortedOptions(PRODUCT_STATUSES)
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
