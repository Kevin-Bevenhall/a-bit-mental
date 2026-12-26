import { inject, Type } from '@angular/core';
import { ActivatedRouteSnapshot, createUrlTreeFromSnapshot, RedirectCommand, ResolveFn } from '@angular/router';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { tryCatch } from '@shared/utils/try-catch';
import { QueryClient } from '@tanstack/angular-query';

export const detailResolver = <T extends { id: number }>(
  entityQueries: Type<BaseDataQueries<T, never, never>>,
  paramName: string
): ResolveFn<T> => {
  return async (route: ActivatedRouteSnapshot) => {
    const queryClient = inject(QueryClient);
    const queries = inject(entityQueries);

    const detailId = Number(route.paramMap.get(paramName));

    if (!detailId) {
      return new RedirectCommand(createUrlTreeFromSnapshot(route, ['../']));
    }

    const { data, error } = await tryCatch(queryClient.query(queries.detail(detailId)));

    if (error) {
      return new RedirectCommand(createUrlTreeFromSnapshot(route, ['../']));
    }

    return data;
  };
};
