import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatDrawerMode, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import {
  GuardsCheckEnd,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { TranslocoDirective } from '@jsverse/transloco';
import { ConfirmDialog, ConfirmDialogData } from '@shared/components/confirm-dialog';
import { TRANSLATIONS } from '@shared/services/localization.service';
import { filter, firstValueFrom, map } from 'rxjs';

type MenuItem = { label: keyof typeof TRANSLATIONS; route: string; icon: string };
type SidenavState = 'expanded' | 'collapsed' | 'pinned';

@Component({
  imports: [
    MatSidenavModule,
    TranslocoDirective,
    MatListModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
    MatToolbarModule
  ],
  selector: 'app-studio-layout',
  host: {
    class: 'studio',
    '[attr.data-sidenav-state]': 'state()'
  },
  styles: `
    @use '@angular/material' as mat;

    :host {
      display: flex;
      flex-direction: column;
      height: 100%;

      @include mat.sidenav-overrides(
        (
          container-background-color: var(--mat-sys-surface-container-low),
          content-background-color: var(--mat-sys-surface),
          container-shape: var(--mat-sys-corner-none),
          container-elevation-shadow: var(--mat-sys-level1),
          container-divider-color: var(--mat-sys-outline-variant),
          container-width: 56px,
          scrim-color: transparent
        )
      );
    }

    :host([data-sidenav-state='expanded']),
    :host([data-sidenav-state='pinned']) {
      @include mat.sidenav-overrides(
        (
          container-width: 300px
        )
      );
    }

    :host([data-sidenav-state='pinned']) {
      mat-sidenav-content {
        margin-left: 300px !important;
      }
    }

    .loading-bar {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 10;
      width: 100%;
      height: 4px;
      background-color: var(--mat-sys-primary);
      transform-origin: left;
      transform: scaleX(0.9);
      transition: transform 10s cubic-bezier(0.1, 0.7, 0.1, 1);

      @starting-style {
        transform: scaleX(0);
      }

      &.done {
        transform: scaleX(1);
        opacity: 0;
        transition:
          transform 200ms ease-out,
          opacity 200ms 200ms;
      }
    }

    mat-toolbar {
      display: flex;
      flex-direction: row;
      justify-content: space-between;

      > div {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      flex-shrink: 0;
      border-bottom: 1px solid var(--mat-sys-outline-variant);
      padding-left: 8px;

      @include mat.toolbar-overrides(
        (
          container-background-color: var(--mat-sys-primary-container),
          container-text-color: var(--mat-sys-on-primary-container)
        )
      );

      @include mat.icon-button-overrides(
        (
          icon-color: var(--mat-sys-on-primary-container)
        )
      );
    }

    .sidenav-body {
      display: flex;
      flex-direction: column;
      min-height: 100%;
    }

    mat-nav-list {
      display: flex;
      flex-direction: column;
      flex: 1 0 auto;
      padding-top: 0px;
      padding-bottom: 0px;

      .bottom {
        margin-top: auto;
      }
    }

    mat-sidenav-content {
      margin-left: 56px !important;
    }

    mat-sidenav-container {
      flex: 1;
      min-height: 0;

      &.mat-drawer-transition mat-sidenav {
        transition:
          transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1),
          width 250ms cubic-bezier(0.25, 0.8, 0.25, 1);

        @media (prefers-reduced-motion: reduce) {
          transition: none;
        }
      }

      &.mat-drawer-transition mat-sidenav-content {
        transition-duration: 250ms;

        @media (prefers-reduced-motion: reduce) {
          transition: none;
        }
      }
    }

    .actions {
      min-height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;

      @include mat.form-field-overrides(
        (
          filled-container-shape: 0
        )
      );

      .search-button {
        width: 100%;

        @include mat.icon-button-overrides(
          (
            container-shape: 0,
            state-layer-size: 56px
          )
        );
      }

      .search-field {
        width: 100%;
      }

      .pin-button {
        margin-right: 3px;
        mat-icon {
          color: var(--mat-sys-on-surface-variant);
          transition:
            color 200ms,
            font-variation-settings 200ms;

          @media (prefers-reduced-motion: reduce) {
            transition: none;
          }

          :host([data-sidenav-state='pinned']) & {
            color: var(--mat-sys-primary);
            font-variation-settings: 'FILL' 1;
          }
        }
      }
    }
  `,
  template: `
    <ng-container *transloco="let t">
      @if (isNavigating()) {
        <div
          class="loading-bar"
          role="progressbar"
          animate.leave="done"
          [attr.aria-label]="t('Loading')"></div>
      }
      <mat-toolbar>
        <div>
          <button
            [matTooltip]="state() === 'collapsed' ? t('OpenMenu') : t('CloseMenu')"
            matIconButton
            (click)="toggle()">
            <mat-icon>menu</mat-icon>
          </button>
          <span>Studio</span>
        </div>
        <div>
          <button
            matIconButton
            (click)="signOut()"
            [attr.aria-label]="t('SignOut')"
            [matTooltip]="t('SignOut')">
            <mat-icon>logout</mat-icon>
          </button>
        </div>
      </mat-toolbar>
      <mat-sidenav-container
        (backdropClick)="collapse()"
        (keydown.escape)="collapse()">
        <mat-sidenav
          disableClose
          opened
          [mode]="mode()">
          <div class="sidenav-body">
            <div class="actions">
              @if (state() === 'collapsed') {
                <button
                  matIconButton
                  class="search-button"
                  [matTooltip]="t('Search')"
                  (click)="expand()">
                  <mat-icon>search</mat-icon>
                </button>
              } @else {
                <mat-form-field
                  class="search-field"
                  subscriptSizing="dynamic"
                  appearance="fill"
                  floatLabel="auto">
                  <mat-label>{{ t('Search') }}</mat-label>
                  <input
                    matInput
                    #searchInput
                    [value]="searchTerm()"
                    (keydown.escape)="onSearchEscape($event)"
                    (input)="searchTerm.set(searchInput.value)" />
                  @if (searchTerm()) {
                    <button
                      matIconButton
                      matSuffix
                      (click)="clearSearch()">
                      <mat-icon>close</mat-icon>
                    </button>
                  }
                  <button
                    matSuffix
                    matIconButton
                    class="pin-button"
                    [matTooltip]="state() === 'pinned' ? t('UnpinMenu') : t('PinMenu')"
                    (click)="togglePinned($event)">
                    <mat-icon>{{ state() === 'pinned' ? 'keep' : 'keep_off' }}</mat-icon>
                  </button>
                </mat-form-field>
              }
            </div>
            <mat-nav-list>
              @for (item of menuItems(); track item.route) {
                <a
                  mat-list-item
                  [routerLink]="item.route"
                  routerLinkActive
                  #link="routerLinkActive"
                  [activated]="link.isActive"
                  [class.bottom]="item.label === 'Settings'"
                  ariaCurrentWhenActive="page">
                  <mat-icon
                    matListItemIcon
                    [matTooltip]="state() === 'collapsed' ? t(item.label) : null">
                    {{ item.icon }}
                  </mat-icon>
                  <span matListItemTitle>{{ t(item.label) }}</span>
                </a>
              }
            </mat-nav-list>
          </div>
        </mat-sidenav>
        <mat-sidenav-content>
          <router-outlet />
        </mat-sidenav-content>
      </mat-sidenav-container>
    </ng-container>
  `
})
export class StudioLayout {
  private router = inject(Router);
  private authService = inject(AuthService);
  private dialog = inject(MatDialog);

  state = signal<SidenavState>(localStorage.getItem('studio-sidenav') === 'pinned' ? 'pinned' : 'collapsed');
  mode = computed<MatDrawerMode>(() => (this.state() === 'expanded' ? 'over' : 'side'));

  searchTerm = signal('');

  isNavigating = toSignal(
    this.router.events.pipe(
      filter(
        (event) =>
          event instanceof GuardsCheckEnd ||
          event instanceof NavigationEnd ||
          event instanceof NavigationCancel ||
          event instanceof NavigationError
      ),
      map((event) => event instanceof GuardsCheckEnd)
    ),
    { initialValue: false }
  );
  private readonly _menuItems: MenuItem[] = [
    { label: 'Products', route: 'products', icon: 'shopping_bag' },
    { label: 'Orders', route: 'orders', icon: 'receipt_long' },
    { label: 'Shop', route: 'content', icon: 'storefront' },
    { label: 'Settings', route: 'settings', icon: 'settings' }
  ];

  menuItems = computed(() => {
    const searchTerm = this.searchTerm().toLowerCase();
    return this._menuItems.filter((item) => {
      const labels = [item.label, ...Object.values(TRANSLATIONS[item.label])];
      return labels.some((label) => label.toLowerCase().includes(searchTerm));
    });
  });

  constructor() {
    effect(() => {
      localStorage.setItem('studio-sidenav', this.state());
    });

    effect(() => {
      if (this.authService.isSignedOut()) {
        this.router.navigate(['/studio/login']);
      }
    });
  }

  toggle() {
    if (this.state() === 'collapsed') {
      this.expand();
    } else {
      this.state.set('collapsed');
      this.clearSearch();
    }
  }

  togglePinned(event: Event) {
    event.stopPropagation();
    this.state.update((state) => (state === 'pinned' ? 'expanded' : 'pinned'));
  }

  collapse() {
    if (this.state() === 'expanded') {
      this.state.set('collapsed');
      this.clearSearch();
    }
  }

  expand() {
    this.state.set('expanded');
  }

  clearSearch() {
    this.searchTerm.set('');
  }

  onSearchEscape(event: Event) {
    if (this.searchTerm()) {
      this.clearSearch();
      event.stopPropagation();
    }
  }

  async signOut() {
    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data: {
        title: 'SignOut',
        message: 'SignOutConfirm',
        confirmLabel: 'SignOut',
        kind: 'neutral'
      }
    });

    const confirmed = await firstValueFrom(dialogRef.afterClosed());

    if (!confirmed) return;

    this.authService.signOut();
  }
}
