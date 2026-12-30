import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { ShopMenu } from './_ui/shop-menu/shop-menu';

@Component({
  imports: [RouterOutlet, MatSidenavModule, ShopMenu],
  selector: 'app-shop-layout',
  host: {
    class: 'shop'
  },
  styles: `
    @use '@angular/material' as mat;

    :host {
      display: block;

      @include mat.sidenav-overrides(
        (
          container-width: 380px,
          container-background-color: var(--mat-sys-surface),
          container-text-color: var(--mat-sys-on-surface),
          container-divider-color: var(--mat-sys-outline-variant),
          content-background-color: transparent,
          scrim-color: rgb(5 5 6 / 0.74),
          container-shape: var(--mat-sys-corner-none),
          content-text-color: var(--mat-sys-on-surface)
        )
      );
    }

    mat-sidenav-container {
      min-height: 100vh;
    }

    mat-sidenav-content {
      overflow: visible;
    }
  `,
  template: `
    <mat-sidenav-container>
      <mat-sidenav
        opened
        #menu
        autoFocus="dialog"
        mode="over"
        fixedInViewport>
        <app-shop-menu (closed)="menu.close()" />
      </mat-sidenav>

      <mat-sidenav
        #cart
        autoFocus="dialog"
        mode="over"
        position="end"
        fixedInViewport>
        <div>CART LATER</div>
      </mat-sidenav>

      <mat-sidenav-content>
        <div>HEADER LATER</div>
        <main>
          <router-outlet />
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `
})
export class ShopLayout {}
