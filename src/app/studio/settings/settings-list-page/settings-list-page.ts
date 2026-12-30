import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '@core/services/auth.service';
import { TranslocoDirective } from '@jsverse/transloco';
import { LANGAUGES } from '@shared/api/language.types';
import { MODES, THEMES } from '@shared/api/theme.types';
import { ConfirmDialog, ConfirmDialogData } from '@shared/components/confirm-dialog';
import { ListPageLayout } from '@shared/layouts/list-page-layout/list-page-layout';
import { LocalizationService } from '@shared/services/localization.service';
import { ThemeService } from '@shared/services/theme.service';
import { toSortedOptions } from '@shared/utils/options';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [ListPageLayout, MatButtonModule, MatFormFieldModule, MatIconModule, MatSelectModule, TranslocoDirective],
  selector: 'app-settings-list-page',
  styleUrl: './settings-list-page.scss',
  templateUrl: './settings-list-page.html'
})
export class SettingsListPage {
  private dialog = inject(MatDialog);
  protected authService = inject(AuthService);
  protected localizationService = inject(LocalizationService);
  protected themeService = inject(ThemeService);

  modes = toSortedOptions(MODES);
  themes = toSortedOptions(THEMES);
  languages = toSortedOptions(LANGAUGES);

  selectedTheme = computed(() => this.themes.find((option) => option.value === this.themeService.theme()));

  async signOut() {
    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data: {
        title: 'SignOut',
        message: 'SignOutConfirm',
        confirmLabel: 'SignOut'
      }
    });

    const confirmed = await firstValueFrom(dialogRef.afterClosed());
    if (!confirmed) return;

    this.authService.signOut();
  }
}
