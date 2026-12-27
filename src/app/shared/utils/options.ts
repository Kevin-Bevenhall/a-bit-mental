import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { camelCase, upperFirst } from 'lodash-es';

export type SelectOption = { value: string; label: string };

export function toOptions(values: readonly string[]): SelectOption[] {
  return values.map((value) => ({ value, label: upperFirst(camelCase(value)) }));
}

export function toSortedOptions(values: readonly string[]) {
  const transloco = inject(TranslocoService);

  return toOptions(values).sort((a, b) =>
    transloco.translate(a.label).localeCompare(transloco.translate(b.label), 'sv')
  );
}
