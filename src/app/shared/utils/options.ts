import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ProductCategory, ProductStatus } from '@shared/api/product.types';
import { Theme } from '@shared/api/theme.types';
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
  decor: { icon: 'chair', color: 'oklch(0.66 0.21 354)' },

  azure: { icon: 'circle', color: 'oklch(0.62 0.19 255)', filled: true },
  blue: { icon: 'circle', color: 'oklch(0.53 0.25 270)', filled: true },
  cyan: { icon: 'circle', color: 'oklch(0.74 0.12 200)', filled: true },
  'spring-green': { icon: 'circle', color: 'oklch(0.74 0.17 158)', filled: true },
  green: { icon: 'circle', color: 'oklch(0.68 0.20 142)', filled: true },
  chartreuse: { icon: 'circle', color: 'oklch(0.78 0.20 128)', filled: true },
  yellow: { icon: 'circle', color: 'oklch(0.80 0.16 95)', filled: true },
  orange: { icon: 'circle', color: 'oklch(0.70 0.19 50)', filled: true },
  red: { icon: 'circle', color: 'oklch(0.63 0.24 27)', filled: true },
  rose: { icon: 'circle', color: 'oklch(0.62 0.24 5)', filled: true },
  magenta: { icon: 'circle', color: 'oklch(0.65 0.27 328)', filled: true },
  violet: { icon: 'circle', color: 'oklch(0.56 0.26 293)', filled: true }
} satisfies Record<ProductStatus | ProductCategory | Theme, OptionIcon>;

export function toOptions(values: readonly string[]): SelectOption[] {
  return values.map((value) => ({ value, label: upperFirst(camelCase(value)), ...OPTION_ICONS[value] }));
}

export function toSortedOptions(values: readonly string[]) {
  const transloco = inject(TranslocoService);

  return toOptions(values).sort((a, b) =>
    transloco.translate(a.label).localeCompare(transloco.translate(b.label), 'sv')
  );
}
