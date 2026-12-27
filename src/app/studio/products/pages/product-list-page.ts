import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Product, PRODUCT_STATUSES } from '@shared/api/product.types';
import { DataGrid } from '@shared/components/data-grid/data-grid';
import { DataGridColumn } from '@shared/components/data-grid/data-grid.types';
import { toOptions } from '@shared/utils/options';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [MatButtonModule, DataGrid],
  selector: 'app-product-list-page',
  template: `
    <app-data-grid
      [queries]="productQueries"
      [columns]="columns"
      [useIncludeInactive]="true">
    </app-data-grid>
  `
})
export class ProductListPage {
  protected productQueries = inject(ProductQueries);

  columns: DataGridColumn<Product>[] = [
    {
      accessorKey: 'nameSv',
      header: 'NameSv',
      size: 300
    },
    {
      accessorKey: 'price',
      header: 'Price',
      size: 200,
      allowFiltering: false
    },
    {
      accessorKey: 'status',
      header: 'Status',
      size: 150,
      options: toOptions(PRODUCT_STATUSES)
    },
    {
      accessorKey: 'fromDescriptionEn',
      header: 'FromDescriptionEn',
      size: 300,
      visible: false
    }
  ];
}
