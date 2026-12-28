import { Constants, Enums, Tables, TablesInsert, TablesUpdate } from '@shared/api/_database.types';
import { CamelCasedProperties } from 'type-fest';

export type Product = CamelCasedProperties<Tables<'products'>>;
export type ProductCreate = CamelCasedProperties<TablesInsert<'products'>>;
export type ProductUpdate = CamelCasedProperties<TablesUpdate<'products'>>;

export type ProductStatus = Enums<'product_status'>;
export type ProductCategory = Enums<'product_category'>;

export const PRODUCT_STATUSES = Constants.public.Enums.product_status;
export const PRODUCT_CATEGORIES = Constants.public.Enums.product_category;
