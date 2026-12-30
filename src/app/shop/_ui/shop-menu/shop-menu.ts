import { Component, inject, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { LANGAUGES } from '@shared/api/language.types';
import { LocalizationService } from '@shared/services/localization.service';

@Component({
  imports: [MatIconModule, TranslocoDirective, MatButtonModule, RouterLink],
  selector: 'app-shop-menu',
  styleUrl: './shop-menu.scss',
  templateUrl: './shop-menu.html'
})
export class ShopMenu {
  protected localizationService = inject(LocalizationService);

  languages = LANGAUGES;

  menuClosed = output<void>();
}
