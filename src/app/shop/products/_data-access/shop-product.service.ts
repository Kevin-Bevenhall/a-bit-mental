import { inject, Service } from '@angular/core';
import { SupabaseService } from '@core/services/supabase.service';
import { Product, ProductCategory } from '@shared/api/product.types';
import { toCamelCase } from '@shared/utils/case';

@Service()
export class ShopProductService {
  private readonly client = inject(SupabaseService).client;

  async getAll(category?: ProductCategory): Promise<Product[]> {
    let query = this.client.from('products').select('*').eq('status', 'published').eq('is_active', true);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query.order('id', { ascending: false });
    if (error) throw error;

    return data.map((row) => toCamelCase<Product>(row));
  }

  async getById(id: number): Promise<Product> {
    const { data, error } = await this.client
      .from('products')
      .select('*')
      .eq('id', id)
      .eq('status', 'published')
      .eq('is_active', true)
      .single();

    if (error) throw error;

    return toCamelCase<Product>(data);
  }
}
