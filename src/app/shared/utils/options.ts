import { camelCase, upperFirst } from 'lodash-es';

export type SelectOption = { value: string; label: string };

export function toOptions(values: readonly string[]): SelectOption[] {
  return values.map((value) => ({ value, label: upperFirst(camelCase(value)) }));
}
