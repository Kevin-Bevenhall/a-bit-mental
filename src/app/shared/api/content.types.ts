import { Tables, TablesInsert, TablesUpdate } from '@shared/api/_database.types';
import { CamelCasedProperties } from 'type-fest';

export type Content = CamelCasedProperties<Tables<'content'>>;
export type ContentCreate = CamelCasedProperties<TablesInsert<'content'>>;
export type ContentUpdate = CamelCasedProperties<TablesUpdate<'content'>>;
