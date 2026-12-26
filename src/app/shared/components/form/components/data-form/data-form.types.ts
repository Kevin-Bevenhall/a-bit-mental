export type DataFieldType = 'text' | 'textarea' | 'number';
export type DataFieldValue = string | number | null;

export type DataField<T> = {
  key: keyof T & string;
  label: string;
  type: DataFieldType;
  required?: boolean | ((value: (key: keyof T & string) => DataFieldValue) => boolean);
};

export type DataSection<T> = {
  title?: string;
  fields: DataField<T>[];
};

export type DataFormLayout<T> = DataSection<T>[];
