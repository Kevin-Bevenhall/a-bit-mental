import {
  ColumnDef,
  columnResizingFeature,
  columnSizingFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures
} from '@tanstack/angular-table';

export const features = tableFeatures({
  rowSortingFeature,
  columnSizingFeature,
  rowSelectionFeature,
  columnResizingFeature
});

export type DataGridColumn<T extends object> = ColumnDef<typeof features, T>;
