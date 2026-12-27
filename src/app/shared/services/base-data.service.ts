import { inject } from '@angular/core';
import { SupabaseService } from '@core/services/supabase.service';
import { Database } from '@shared/api/_database.types';
import { SupabaseClient } from '@supabase/supabase-js';
import { SortingState } from '@tanstack/angular-table';

type TableName = keyof Database['public']['Tables'];

export type ListParams = {
  sorting?: SortingState;
  includeInactive?: boolean;
  filters?: Record<string, string>;
  optionFilters?: Record<string, string[]>;
};

export abstract class BaseDataService<
  T extends { id: number },
  TCreate extends object = Partial<T>,
  TUpdate extends object = Partial<T>
> {
  protected readonly client = inject(SupabaseService).client;

  private readonly db: SupabaseClient = this.client;

  protected abstract tableName: TableName;

  async getAll({ sorting = [], includeInactive = false, filters = {}, optionFilters = {} }: ListParams = {}): Promise<
    T[]
  > {
    let query = this.db.from(this.tableName).select('*');

    if (!includeInactive) {
      query = query.eq('is_active', true);
    }

    for (const [column, text] of Object.entries(filters)) {
      if (text.trim()) {
        query = query.ilike(column, `%${text.trim()}%`);
      }
    }

    for (const [column, options] of Object.entries(optionFilters)) {
      if (options.length) {
        query = query.in(column, options);
      }
    }

    for (const { id, desc } of sorting) {
      query = query.order(id, { ascending: !desc, nullsFirst: false });
    }

    const { data, error } = await query.order('id', { ascending: false });

    if (error) throw error;

    return data;
  }

  async getById(id: number): Promise<T> {
    const { data, error } = await this.db.from(this.tableName).select('*').eq('id', id).single();
    if (error) throw error;

    return data;
  }

  async create(payload: TCreate): Promise<T> {
    const { data, error } = await this.db.from(this.tableName).insert(payload).select('*').single();
    if (error) throw error;

    return data;
  }

  async update(id: number, payload: TUpdate): Promise<T> {
    const { data, error } = await this.db.from(this.tableName).update(payload).eq('id', id).select().single();

    if (error) throw error;

    return data;
  }

  async delete(id: number): Promise<void> {
    const { error } = await this.db.from(this.tableName).delete().eq('id', id);
    if (error) throw error;
  }
}
