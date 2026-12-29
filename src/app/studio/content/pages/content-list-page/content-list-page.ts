import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TabItems } from '@shared/layouts/layout.types';
import { ListPageLayout } from '@shared/layouts/list-page-layout/list-page-layout';

@Component({
  imports: [ListPageLayout, RouterOutlet],
  selector: 'app-content-list-page',
  styleUrl: './content-list-page.scss',
  templateUrl: './content-list-page.html'
})
export class ContentListPage {
  tabItems: TabItems = [
    {
      label: 'AboutMe',
      path: 'about'
    },
    {
      label: 'Gallery',
      path: 'gallery'
    },
    {
      label: 'Shipping',
      path: 'shipping'
    },
    {
      label: 'Returns',
      path: 'returns'
    },
    {
      label: 'Privacy',
      path: 'privacy'
    }
  ];
}
