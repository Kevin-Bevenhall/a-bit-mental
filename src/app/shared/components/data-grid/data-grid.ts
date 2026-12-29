import { Component, computed, debounced, inject, input, signal } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ConfirmDialog, ConfirmDialogData } from '@shared/components/confirm-dialog';
import { DataGridColumn, features } from '@shared/components/data-grid/data-grid.types';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { tryCatch } from '@shared/utils/try-catch';
import { injectMutation, injectQuery } from '@tanstack/angular-query';
import { FlexRender, injectTable, SortingState } from '@tanstack/angular-table';
import { pickBy } from 'lodash-es';
import { firstValueFrom } from 'rxjs';
import { DataGridLoadPanel } from './components/data-grid-load-panel';
import { DataGridToolbar } from './components/data-grid-toolbar';

@Component({
  imports: [
    FlexRender,
    MatIconModule,
    TranslocoDirective,
    MatCheckboxModule,
    DataGridToolbar,
    MatMenuModule,
    DataGridLoadPanel
  ],
  selector: 'app-data-grid',
  styleUrl: './data-grid.scss',
  templateUrl: './data-grid.html'
})
export class DataGrid<T extends { id: number }, TCreate extends object, TUpdate extends object> {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private dialog = inject(MatDialog);

  queries = input.required<BaseDataQueries<T, TCreate, TUpdate>>();
  columns = input.required<DataGridColumn<T>[]>();
  useIncludeInactive = input(false);

  private deleteMutation = injectMutation(() => this.queries().delete());

  includeInactive = signal(false);
  sorting = signal<SortingState>([]);
  optionFilters = signal<Record<string, string[]>>({});
  filters = signal<Record<string, string>>({});
  debouncedFilters = debounced(this.filters, 300);

  list = injectQuery(() =>
    this.queries().list({
      includeInactive: this.includeInactive(),
      sorting: this.sorting(),
      filters: this.debouncedFilters.value(),
      optionFilters: this.optionFilters()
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
    this.list.refetch({ cancelRefetch: false });
  }

  create() {
    this.router.navigate(['create'], { relativeTo: this.route.parent });
  }

  async deleteSelection() {
    const ids = this.selectedIds();
    if (!ids.length) return;

    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data: {
        title: 'DeleteSelectedObjects',
        message: 'DeleteSelectedObjectsConfirm',
        confirmLabel: 'Delete',
        kind: 'destructive'
      }
    });

    const confirmed = await firstValueFrom(dialogRef.afterClosed());
    if (!confirmed) return;

    const { error } = await tryCatch(this.deleteMutation.mutateAsync(ids));
    if (error) return;

    this.table.setRowSelection({});
  }

  getColumn(id: string) {
    return this.columns().find((c) => c.accessorKey === id);
  }

  setFilter(column: string, text: string) {
    this.filters.update((filters) => pickBy({ ...filters, [column]: text }, (value) => value.length));
    this.table.setRowSelection({});
  }

  setOptionFilter(column: string, options: string[]) {
    this.optionFilters.update((filters) => pickBy({ ...filters, [column]: options }, (value) => value.length));
    this.table.setRowSelection({});
  }

  toggleOption(column: string, option: string) {
    const selected = this.optionFilters()[column] ?? [];

    this.setOptionFilter(
      column,
      selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option].sort()
    );
  }

  toggleColumn(column: string) {
    this.table.getColumn(column)?.toggleVisibility();
    if (this.filters()[column]) this.setFilter(column, '');
    if (this.optionFilters()[column]?.length) this.setOptionFilter(column, []);
  }

  getOption(column: string, value: unknown) {
    return this.getColumn(column)?.options?.find((option) => option.value === value);
  }
}
