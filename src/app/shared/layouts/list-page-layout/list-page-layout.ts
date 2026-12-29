import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabLink, MatTabNav, MatTabNavPanel, MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TabItems } from '@shared/layouts/layout.types';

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
  selector: 'app-list-page-layout',
  styleUrl: './list-page-layout.scss',
  templateUrl: './list-page-layout.html'
})
export class ListPageLayout {
  heading = input.required<string>();
  tabItems = input<TabItems>([]);
}
