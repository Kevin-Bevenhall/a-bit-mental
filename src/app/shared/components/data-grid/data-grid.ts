import { Component, inject, input, signal } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { DataGridColumn, features } from '@shared/components/data-grid/data-grid.types';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { injectQuery } from '@tanstack/angular-query';
import { FlexRender, injectTable, SortingState } from '@tanstack/angular-table';

@Component({
  imports: [FlexRender, MatIconModule, TranslocoDirective, MatCheckboxModule],
  selector: 'app-data-grid',
  styleUrl: './data-grid.scss',
  templateUrl: './data-grid.html'
})
export class DataGrid<T extends { id: number }, TCreate extends object, TUpdate extends object> {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  queries = input.required<BaseDataQueries<T, TCreate, TUpdate>>();
  columns = input.required<DataGridColumn<T>[]>();

  sorting = signal<SortingState>([]);
  list = injectQuery(() => this.queries().list(this.sorting()));

  table = injectTable(() => ({
    features: features,
    columns: this.columns(),
    data: this.list.data() ?? [],
    manualSorting: true,
    columnResizeMode: 'onChange',
    defaultColumn: { minSize: 80 },
    getRowId: (row) => String(row.id),
    state: { sorting: this.sorting() },
    onSortingChange: (next) => (typeof next === 'function' ? this.sorting.update(next) : this.sorting.set(next)),
    initialState: {
      columnVisibility: Object.fromEntries(this.columns().map((c) => [c.accessorKey, c.visible ?? true]))
    }
  }));

  open(id: number) {
    this.router.navigate([id], { relativeTo: this.route.parent });
  }
}
