import { SelectOption } from '@shared/utils/options';
import {
  ColumnDef,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures
} from '@tanstack/angular-table';

export const features = tableFeatures({
  rowSortingFeature,
  columnSizingFeature,
  rowSelectionFeature,
  columnResizingFeature,
  columnVisibilityFeature
});

export type DataGridColumn<T extends object> = ColumnDef<typeof features, T> & {
  accessorKey: keyof T & string;
  header: string;
  visible?: boolean;
  allowFiltering?: boolean;
  options?: SelectOption[];
};
