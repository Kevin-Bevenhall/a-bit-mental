import { ColumnDef, columnSizingFeature, rowSortingFeature, tableFeatures } from '@tanstack/angular-table';

export const features = tableFeatures({
  rowSortingFeature,
  columnSizingFeature
});

export type DataGridColumn<T extends object> = ColumnDef<typeof features, T>;
