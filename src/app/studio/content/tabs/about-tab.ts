import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoDirective } from '@jsverse/transloco';
import { tryCatch } from '@shared/utils/try-catch';
import { ContentImageService } from '@studio/content/_data-access/content-image.service';
import { ContentQueries } from '@studio/content/_data-access/content.queries';
import { ContentTextForm } from '@studio/content/components/content-text-form/content-text-form';
import { injectMutation, injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [
    ContentTextForm,
    TranslocoDirective,
    NgOptimizedImage,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  selector: 'app-about-tab',
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 24px;
    }

    app-content-text-form {
      flex: 1 1 500px;
    }

    .image-column {
      display: flex;
      flex: 0 1 300px;
      flex-direction: column;
      gap: 16px;

      .image {
        position: relative;
        display: grid;
        place-items: center;
        overflow: hidden;
        aspect-ratio: 4 / 5;
        color: var(--mat-sys-on-surface-variant);
        background-color: var(--mat-sys-surface-container-high);
        border-radius: var(--mat-sys-corner-extra-small);

        img {
          object-fit: cover;
        }
      }
    }
  `,
  template: `
    @if (content()) {
      <app-content-text-form name="about" />
      <div
        class="image-column"
        *transloco="let t">
        <div class="image">
          @if (imageUrl(); as url) {
            <img
              [ngSrc]="url"
              priority
              fill
              [alt]="t('AboutMe')" />
          } @else {
            <mat-icon>image</mat-icon>
          }
        </div>
        <input
          #fileInput
          type="file"
          hidden
          accept="image/*"
          (change)="saveImage(fileInput)" />
        <button
          matButton="outlined"
          type="button"
          [showProgress]="upload.isPending()"
          (click)="fileInput.click()"
          [disabled]="upload.isPending()">
          {{ t(imageUrl() ? 'ChangeImage' : 'AddImage') }}
          <mat-progress-spinner
            progressIndicator
            mode="indeterminate"
            diameter="20"
            [aria-label]="t('Loading')">
          </mat-progress-spinner>
        </button>
      </div>
    }
  `
})
export class AboutTab {
  private contentQueries = inject(ContentQueries);
  private imageService = inject(ContentImageService);

  private list = injectQuery(() => this.contentQueries.list({ includeInactive: true }));
  private update = injectMutation(() => this.contentQueries.update());
  private upload = injectMutation(() => ({
    mutationFn: (file: File) => this.imageService.upload(file),
    meta: { errorMessage: 'UploadFailed' }
  }));

  content = computed(() => this.list.data()?.find((content) => content.name === 'about'));

  imageUrl = computed(() => {
    const path = this.content()?.imagePaths[0];
    return path ? this.imageService.getUrl(path, 'small') : null;
  });

  async saveImage(input: HTMLInputElement) {
    const file = input.files?.[0];
    const content = this.content();
    input.value = '';
    if (!file || !content) return;

    const oldPaths = content.imagePaths;

    const { data, error: uploadError } = await tryCatch(this.upload.mutateAsync(file));
    if (uploadError) return;

    const id = content.id;
    const payload = { imagePaths: [data] };

    const { error: saveError } = await tryCatch(this.update.mutateAsync({ id, payload }));
    if (saveError) return;

    await this.imageService.delete(oldPaths);
  }
}
