import { Component, inject, viewChild } from '@angular/core';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';

@Component({
  imports: [MatSidenavModule, RouterOutlet],
  selector: 'app-drawer-layout',
  templateUrl: './drawer-layout.html',
  styleUrl: './drawer-layout.scss',
  host: {
    '(document:keydown.escape)': 'onEscape($event)'
  }
})
export class DrawerLayout {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  drawer = viewChild.required(MatDrawer);

  onEscape(event: Event) {
    if (!this.drawer().opened || event.defaultPrevented) return;

    this.close();
  }

  close() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
