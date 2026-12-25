import { Constants, Enums, Tables, TablesInsert, TablesUpdate } from './_database.types';

export type Product = Tables<'products'>;
export type ProductCreate = TablesInsert<'products'>;
export type ProductUpdate = TablesUpdate<'products'>;

export type ProductStatus = Enums<'product_status'>;
export type ProductCategory = Enums<'product_category'>;

export const PRODUCT_STATUSES = Constants.public.Enums.product_status;
export const PRODUCT_CATEGORIES = Constants.public.Enums.product_category;
