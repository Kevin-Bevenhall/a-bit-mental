import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Product, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '@shared/api/product.types';
import { DataGrid } from '@shared/components/data-grid/data-grid';
import { DataGridColumn } from '@shared/components/data-grid/data-grid.types';
import { ListPageLayout } from '@shared/layouts/list-page-layout/list-page-layout';
import { formatPrice } from '@shared/utils/format';
import { toSortedOptions } from '@shared/utils/options';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [MatButtonModule, DataGrid, ListPageLayout],
  selector: 'app-product-list-page',
  template: `
    <app-list-page-layout heading="Products">
      <app-data-grid
        [queries]="productQueries"
        [columns]="columns"
        [useIncludeInactive]="true">
      </app-data-grid>
    </app-list-page-layout>
  `
})
export class ProductListPage {
  protected productQueries = inject(ProductQueries);

  columns: DataGridColumn<Product>[] = [
    {
      accessorKey: 'nameSv',
      header: 'NameSv',
      size: 250
    },
    {
      accessorKey: 'nameEn',
      header: 'NameEn',
      size: 250
    },
    {
      accessorKey: 'status',
      header: 'Status',
      options: toSortedOptions(PRODUCT_STATUSES)
    },
    {
      accessorKey: 'category',
      header: 'Category',
      options: toSortedOptions(PRODUCT_CATEGORIES)
    },
    {
      accessorKey: 'price',
      header: 'Price',
      allowFiltering: false,
      cell: (i) => formatPrice(i.getValue<number>())
    },
    {
      accessorKey: 'fromDescriptionSv',
      header: 'FromDescriptionSv',
      visible: false
    },
    {
      accessorKey: 'fromDescriptionEn',
      header: 'FromDescriptionEn',
      visible: false
    },
    {
      accessorKey: 'toDescriptionSv',
      header: 'ToDescriptionSv',
      visible: false
    },
    {
      accessorKey: 'toDescriptionEn',
      header: 'ToDescriptionEn',
      visible: false
    },
    {
      accessorKey: 'length',
      header: 'Length',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'lengthNoteSv',
      header: 'LengthNoteSv',
      visible: false
    },
    {
      accessorKey: 'lengthNoteEn',
      header: 'LengthNoteEn',
      visible: false
    },
    {
      accessorKey: 'width',
      header: 'Width',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'widthNoteSv',
      header: 'WidthNoteSv',
      visible: false
    },
    {
      accessorKey: 'widthNoteEn',
      header: 'WidthNoteEn',
      visible: false
    },
    {
      accessorKey: 'height',
      header: 'Height',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'heightNoteSv',
      header: 'HeightNoteSv',
      visible: false
    },
    {
      accessorKey: 'heightNoteEn',
      header: 'HeightNoteEn',
      visible: false
    },
    {
      accessorKey: 'depth',
      header: 'Depth',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'depthNoteSv',
      header: 'DepthNoteSv',
      visible: false
    },
    {
      accessorKey: 'depthNoteEn',
      header: 'DepthNoteEn',
      visible: false
    },

    {
      accessorKey: 'imageCount',
      header: 'ImageCount',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'isActive',
      header: 'Active',
      size: 60,
      visible: false,
      options: [
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' }
      ]
    },
    {
      accessorKey: 'createdAt',
      header: 'CreatedAt',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'modifiedAt',
      header: 'ModifiedAt',
      visible: false,
      allowFiltering: false
    },
    {
      accessorKey: 'id',
      header: 'Id',
      visible: false,
      allowFiltering: false
    }
  ];
}
