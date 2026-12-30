import { Component, computed, inject } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ImageList } from '@shared/components/image-list/image-list';
import { ContentImageService } from '@studio/content/_data-access/content-image.service';
import { ContentQueries } from '@studio/content/_data-access/content.queries';
import { injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [ImageList, TranslocoDirective],
  selector: 'app-gallery-tab',
  styles: `
    h2 {
      font: var(--mat-sys-title-large);
      margin-block-end: 16px;
    }
  `,
  template: `
    <h2 *transloco="let t">{{ t('Gallery') }}</h2>
    @if (content(); as content) {
      <app-image-list
        [detailData]="content"
        [queries]="contentQueries"
        [imageService]="contentImageService">
      </app-image-list>
    }
  `
})
export class GalleryTab {
  protected contentQueries = inject(ContentQueries);
  protected contentImageService = inject(ContentImageService);

  private list = injectQuery(() => this.contentQueries.list({ includeInactive: true }));

  content = computed(() => this.list.data()?.find((content) => content.name === 'gallery'));
}
