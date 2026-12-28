import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocalizationService } from '@shared/services/localization.service';
import { ThemeService } from '@shared/services/theme.service';

export type Credentials = {
  email: string;
  password: string;
};

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  template: ` <router-outlet></router-outlet> `
})
export class App {
  // initialize theme and localization
  private themeService = inject(ThemeService);
  private localizationService = inject(LocalizationService);
}
