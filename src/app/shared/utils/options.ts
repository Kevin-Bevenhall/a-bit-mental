import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ProductCategory, ProductStatus } from '@shared/api/product.types';
import { camelCase, upperFirst } from 'lodash-es';

type OptionIcon = { icon: string; color: string; filled?: boolean };
export type SelectOption = { value: string; label: string } & Partial<OptionIcon>;

const OPTION_ICONS: Record<string, OptionIcon> = {
  draft: { icon: 'square', color: 'oklch(0.55 0.04 257)', filled: true }, // slate-500
  published: { icon: 'square', color: 'oklch(0.72 0.19 150)', filled: true }, // green-500
  sold: { icon: 'square', color: 'oklch(0.63 0.23 304)', filled: true }, // purple-500
  discontinued: { icon: 'square', color: 'oklch(0.64 0.21 25)', filled: true }, // red-500

  bag: { icon: 'shopping_bag', color: 'oklch(0.70 0.19 48)' },
  accessory: { icon: 'diamond', color: 'oklch(0.70 0.15 162)' },
  decor: { icon: 'chair', color: 'oklch(0.66 0.21 354)' }
} satisfies Record<ProductStatus | ProductCategory, OptionIcon>;

export function toOptions(values: readonly string[]): SelectOption[] {
  return values.map((value) => ({ value, label: upperFirst(camelCase(value)), ...OPTION_ICONS[value] }));
}

export function toSortedOptions(values: readonly string[]) {
  const transloco = inject(TranslocoService);

  return toOptions(values).sort((a, b) =>
    transloco.translate(a.label).localeCompare(transloco.translate(b.label), 'sv')
  );
}
