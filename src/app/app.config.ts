import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, inject, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  Router,
  withComponentInputBinding,
  withRouterConfig,
  withViewTransitions
} from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { provideTranslocoPersistLang } from '@jsverse/transloco-persist-lang';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query';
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
        availableLangs: ['en', 'sv'],
        defaultLang: 'sv',
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: true,
        prodMode: !isDevMode()
      },
      loader: TranslocoHttpLoader
    }),
    provideTranslocoPersistLang({
      storage: {
        useFactory: () => globalThis.localStorage
      }
    }),
    provideTanStackQuery(
      () =>
        new QueryClient({
          defaultOptions: {
            queries: {
              staleTime: 60_000,
              retry: false
            }
          }
        }),
      withDevtools()
    )
  ]
};
