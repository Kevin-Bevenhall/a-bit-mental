import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  provideRouter,
  Router,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
  withViewTransitions
} from '@angular/router';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { provideTranslocoPersistLang } from '@jsverse/transloco-persist-lang';
import { LANGAUGES } from '@shared/api/language.types';
import { MutationCache, provideTanStackQuery, QueryCache, QueryClient } from '@tanstack/angular-query';
import { withDevtools } from '@tanstack/angular-query-devtools';
import { routes } from './app.routes';
import { TranslocoHttpLoader } from './core/services/transloco-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withRouterConfig({ paramsInheritanceStrategy: 'always' }),
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      withViewTransitions({
        onViewTransitionCreated: ({ transition }) => {
          const router = inject(Router);
          const targetUrl = router.currentNavigation()?.finalUrl?.toString() ?? '';

          const current = router.url.split(/[/?#]/).slice(0, 3);
          const target = targetUrl.split(/[/?#]/).slice(0, 3);

          if (current.join() === target.join()) {
            transition.skipTransition();
          }
        }
      })
    ),
    //provideClientHydration(),
    provideHttpClient(),
    provideTransloco({
      config: {
        availableLangs: [...LANGAUGES],
        defaultLang: 'en',
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: true,
        prodMode: !isDevMode()
      },
      loader: TranslocoHttpLoader
    }),
    provideTranslocoPersistLang({
      getLangFn: ({ cachedLang, browserLang, defaultLang }) =>
        cachedLang ?? (browserLang === 'sv' ? 'sv' : defaultLang),
      storage: {
        useFactory: () => globalThis.localStorage
      }
    }),
    provideTanStackQuery(() => {
      const snackbar = inject(MatSnackBar);
      const transloco = inject(TranslocoService);

      const showError = ({ errorMessage = 'SomethingWentWrong', entityName = '' } = {}) => {
        const entity = transloco.translate(entityName).toLowerCase();
        snackbar.open(transloco.translate(errorMessage, { entity }), transloco.translate('Close'), {
          panelClass: 'error',
          duration: 10000
        });
      };

      return new QueryClient({
        queryCache: new QueryCache({
          onError: (error, query) => showError(query.meta)
        }),
        mutationCache: new MutationCache({
          onError: (error, variables, onMutateResult, mutation) => showError(mutation.meta)
        }),
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: false,
            staleTime: 60_000
          }
        }
      });
    }, withDevtools())
  ]
};

declare module '@tanstack/angular-query' {
  interface Register {
    queryMeta: { errorMessage?: string; entityName?: string };
    mutationMeta: { errorMessage?: string; successMessage?: string; entityName?: string };
  }
}
