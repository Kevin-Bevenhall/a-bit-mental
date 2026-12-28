import { inject } from '@angular/core';
import { BaseDataService, ListParams } from '@shared/services/base-data.service';
import { keepPreviousData, mutationOptions, QueryClient, queryOptions } from '@tanstack/angular-query';

export abstract class BaseDataQueries<
  T extends { id: number },
  TCreate extends object = Partial<T>,
  TUpdate extends object = Partial<T>
> {
  private queryClient = inject(QueryClient);

  protected abstract dataService: BaseDataService<T, TCreate, TUpdate>;
  protected abstract queryKey: string;
  protected abstract entityName: string;

  // queries

  list = (params: ListParams = {}) => {
    return queryOptions({
      queryKey: [this.queryKey, 'list', params] as const,
      queryFn: () => this.dataService.getAll(params),
      placeholderData: keepPreviousData,
      meta: { errorMessage: 'LoadFailed', entityName: this.entityName }
    });
  };

  detail = (id: number) => {
    return queryOptions({
      queryKey: [this.queryKey, 'detail', id] as const,
      queryFn: () => this.dataService.getById(id),
      meta: { errorMessage: 'LoadFailed', entityName: this.entityName }
    });
  };

  // mutations

  create = () => {
    return mutationOptions({
      mutationFn: (payload: TCreate) => this.dataService.create(payload),
      onSuccess: () => this.queryClient.invalidateQueries({ queryKey: [this.queryKey, 'list'] }),
      meta: { errorMessage: 'CreateFailed', entityName: this.entityName }
    });
  };

  update = () => {
    return mutationOptions({
      mutationFn: ({ id, payload }: { id: number; payload: TUpdate }) => this.dataService.update(id, payload),
      onSuccess: (updated, { id }) => {
        this.queryClient.setQueryData(this.detail(id).queryKey, updated);
        return this.queryClient.invalidateQueries({ queryKey: [this.queryKey, 'list'] });
      },
      meta: { errorMessage: 'SaveFailed', entityName: this.entityName }
    });
  };

  delete = () => {
    return mutationOptions({
      mutationFn: (ids: number[]) => this.dataService.delete(ids),
      onSuccess: (_, ids) => {
        for (const id of ids) {
          this.queryClient.removeQueries({ queryKey: this.detail(id).queryKey });
        }
        return this.queryClient.invalidateQueries({ queryKey: [this.queryKey, 'list'] });
      },
      meta: { errorMessage: 'DeleteFailed', entityName: this.entityName }
    });
  };
}
