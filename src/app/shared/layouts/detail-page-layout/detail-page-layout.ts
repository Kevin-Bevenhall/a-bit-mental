import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabLink, MatTabNav, MatTabNavPanel, MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { LayoutWidth } from '@shared/layouts/layout-widths';

export type TabItem = { label: string; path: string };
export type TabItems = TabItem[];

@Component({
  imports: [
    TranslocoDirective,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatTabNav,
    MatTabNavPanel,
    RouterLinkActive,
    RouterLink,
    NgTemplateOutlet,
    MatTabLink
  ],
  selector: 'app-detail-page-layout',
  styleUrl: './detail-page-layout.scss',
  templateUrl: './detail-page-layout.html',
  host: {
    '[attr.data-width]': 'width()'
  }
})
export class DetailPageLayout {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  heading = input.required<string>();
  width = input<LayoutWidth>('narrow');
  tabItems = input<TabItems>([]);

  close() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
