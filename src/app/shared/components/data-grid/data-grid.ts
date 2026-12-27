import { Component, computed, inject, input, signal } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { DataGridColumn, features } from '@shared/components/data-grid/data-grid.types';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { injectMutation, injectQuery } from '@tanstack/angular-query';
import { FlexRender, injectTable, SortingState } from '@tanstack/angular-table';
import { DataGridToolbar } from './components/data-grid-toolbar';

@Component({
  imports: [FlexRender, MatIconModule, TranslocoDirective, MatCheckboxModule, DataGridToolbar],
  selector: 'app-data-grid',
  styleUrl: './data-grid.scss',
  templateUrl: './data-grid.html'
})
export class DataGrid<T extends { id: number }, TCreate extends object, TUpdate extends object> {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  queries = input.required<BaseDataQueries<T, TCreate, TUpdate>>();
  columns = input.required<DataGridColumn<T>[]>();
  useIncludeInactive = input(false);

  private deleteMutation = injectMutation(() => this.queries().delete());

  includeInactive = signal(false);
  sorting = signal<SortingState>([]);

  list = injectQuery(() =>
    this.queries().list({
      sorting: this.sorting(),
      includeInactive: this.includeInactive()
    })
  );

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

  selectedIds = computed(() => this.table.getSelectedRowIds().map(Number));

  openSelected(id?: number) {
    if (id === undefined && this.selectedIds().length !== 1) return;

    const target = id ?? this.selectedIds()[0];

    this.router.navigate([target], { relativeTo: this.route.parent });
  }

  refetch() {
    this.list.refetch();
  }

  create() {
    this.router.navigate(['create'], { relativeTo: this.route.parent });
  }

  deleteSelection() {
    // delete selection later
  }
}
