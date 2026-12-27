import { camelCase, mapKeys, snakeCase } from 'lodash-es';

export function toCamelCase<T>(row: object) {
  return mapKeys(row, (_, key) => camelCase(key)) as T;
}

export function toSnakeCase(row: object) {
  return mapKeys(row, (_, key) => snakeCase(key));
}
