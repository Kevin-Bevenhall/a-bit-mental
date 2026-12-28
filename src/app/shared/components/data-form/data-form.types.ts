import { SelectOption } from '@shared/utils/options';

export type DataFieldValue = string | number | null;

// prettier-ignore
export type DataField<T> = {
  key: keyof T & string;
  label?: string;
  required?: boolean | ((model: T) => boolean);
  readonly?: boolean | ((model: T) => boolean);
  disabled?: boolean | ((model: T) => boolean);
} & (
  | { kind: 'text' }
  | { kind: 'textarea', maxLength?: number }
  | { kind: 'number', prefix?: string; suffix?: string; }
  | { kind: 'select', options: SelectOption[] }
);

export type DataSection<T> = {
  title: string;
  fields: DataField<T>[];
};

export type DataFormLayout<T> = DataSection<T>[];
