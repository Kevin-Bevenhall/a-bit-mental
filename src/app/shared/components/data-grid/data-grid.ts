import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DataGridColumn, features } from '@shared/components/data-grid/data-grid.types';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { injectQuery } from '@tanstack/angular-query';
import { FlexRender, injectTable, SortingState } from '@tanstack/angular-table';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [FlexRender, MatIconModule, TranslocoDirective],
  selector: 'app-data-grid',
  styleUrl: './data-grid.scss',
  templateUrl: './data-grid.html'
})
export class DataGrid<T extends { id: number }, TCreate extends object, TUpdate extends object> {
  queries = input.required<BaseDataQueries<T, TCreate, TUpdate>>();
  columns = input.required<DataGridColumn<T>[]>();

  sorting = signal<SortingState>([]);
  list = injectQuery(() => this.queries().list(this.sorting()));

  table = injectTable(() => ({
    features: features,
    columns: this.columns(),
    data: this.list.data() ?? [],
    manualSorting: true,
    state: { sorting: this.sorting() },
    onSortingChange: (next) => (typeof next === 'function' ? this.sorting.update(next) : this.sorting.set(next))
  }));
}
