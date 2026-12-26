import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '@shared/api/product.types';
import { DataGrid } from '@shared/components/data-grid/data-grid';
import { DataGridColumn } from '@shared/components/data-grid/data-grid.types';
import { ProductQueries } from '@studio/products/_data-access/product.queries';

@Component({
  imports: [MatButtonModule, DataGrid],
  selector: 'app-product-list-page',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
  `,
  template: `
    <app-data-grid
      [queries]="productQueries"
      [columns]="columns">
    </app-data-grid>
  `
})
export class ProductListPage {
  protected productQueries = inject(ProductQueries);

  columns: DataGridColumn<Product>[] = [
    {
      accessorKey: 'name_sv',
      header: 'NameSv',
      size: 300
    },
    {
      accessorKey: 'price',
      header: 'Price',
      size: 200
    },
    {
      accessorKey: 'status',
      header: 'Status',
      size: 150
    }
  ];
}
