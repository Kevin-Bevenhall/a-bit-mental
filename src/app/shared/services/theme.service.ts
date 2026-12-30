import { effect, inject, Service, signal } from '@angular/core';
import { Mode, Theme } from '@shared/api/theme.types';
import { LocalStorageService } from '@shared/services/local-storage.service';

@Service()
export class ThemeService {
  private storage = inject(LocalStorageService);

  readonly mode = signal<Mode>(this.storage.get<Mode>('mode') ?? 'system');
  readonly theme = signal<Theme>(this.storage.get<Theme>('theme') ?? 'azure');

  constructor() {
    effect(() => {
      document.documentElement.dataset['mode'] = this.mode();
      this.storage.set('mode', this.mode());
    });

    effect(() => {
      document.documentElement.dataset['theme'] = this.theme();
      this.storage.set('theme', this.theme());
    });
  }
}
