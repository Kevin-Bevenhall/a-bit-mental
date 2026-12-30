import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@shared/guards/unsaved-changes.guard';
import { ContentListPage } from '@studio/content/pages/content-list-page';
import { AboutTab } from '@studio/content/tabs/about-tab/about-tab';
import { GalleryTab } from '@studio/content/tabs/gallery-tab/gallery-tab';
import { PrivacyTab } from '@studio/content/tabs/privacy-tab/privacy-tab';
import { ReturnsTab } from '@studio/content/tabs/returns-tab/returns-tab';
import { ShippingTab } from '@studio/content/tabs/shipping-tab/shipping-tab';

export const contentRoutes: Routes = [
  {
    path: '',
    component: ContentListPage,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'about'
      },
      {
        path: 'about',
        component: AboutTab,
        canDeactivate: [unsavedChangesGuard]
      },
      {
        path: 'gallery',
        component: GalleryTab,
        canDeactivate: [unsavedChangesGuard]
      },
      {
        path: 'shipping',
        component: ShippingTab,
        canDeactivate: [unsavedChangesGuard]
      },
      {
        path: 'returns',
        component: ReturnsTab,
        canDeactivate: [unsavedChangesGuard]
      },
      {
        path: 'privacy',
        component: PrivacyTab,
        canDeactivate: [unsavedChangesGuard]
      }
    ]
  }
];
