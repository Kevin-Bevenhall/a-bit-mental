import { Component, computed, inject, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { isActive, Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatIconModule, RouterLink],
  selector: 'app-shop-header',
  styleUrl: './shop-header.scss',
  templateUrl: './shop-header.html',
  host: {
    '[attr.data-header-variant]': 'variant()'
  }
})
export class ShopHeader {
  private router = inject(Router);

  menuClicked = output<void>();
  cartClicked = output<void>();

  private readonly isHome = isActive('/', this.router, { paths: 'exact' });

  variant = computed(() => (this.isHome() ? 'hero' : 'compact'));
}
