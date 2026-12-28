import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '@core/services/auth.service';
import { TranslocoDirective } from '@jsverse/transloco';
import { LANGAUGES } from '@shared/api/language.types';
import { THEMES } from '@shared/api/theme.types';
import { ListPageLayout } from '@shared/layouts/list-page-layout/list-page-layout';
import { LocalizationService } from '@shared/services/localization.service';
import { ThemeService } from '@shared/services/theme.service';
import { toSortedOptions } from '@shared/utils/options';

@Component({
  imports: [ListPageLayout, MatButtonModule, MatFormFieldModule, MatIconModule, MatSelectModule, TranslocoDirective],
  selector: 'app-settings-list-page',
  styleUrl: './settings-list-page.scss',
  templateUrl: './settings-list-page.html'
})
export class SettingsListPage {
  protected authService = inject(AuthService);
  protected localizationService = inject(LocalizationService);
  protected themeService = inject(ThemeService);

  themes = toSortedOptions(THEMES);
  languages = toSortedOptions(LANGAUGES);

  selectedTheme = computed(() => this.themes.find((option) => option.value === this.themeService.theme()));
}
