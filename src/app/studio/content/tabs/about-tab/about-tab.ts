import { NgOptimizedImage } from '@angular/common';
import { Component, computed, DestroyRef, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoDirective } from '@jsverse/transloco';
import { UnsavedChangesService } from '@shared/services/unsaved-changes.service';
import { tryCatch } from '@shared/utils/try-catch';
import { ContentImageService } from '@studio/content/_data-access/content-image.service';
import { ContentQueries } from '@studio/content/_data-access/content.queries';
import { injectMutation, injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [
    FormRoot,
    TranslocoDirective,
    MatButtonModule,
    FormField,
    MatFormFieldModule,
    MatInputModule,
    NgOptimizedImage,
    MatIcon,
    MatProgressSpinnerModule
  ],
  selector: 'app-about-tab',
  styleUrl: './about-tab.scss',
  templateUrl: './about-tab.html'
})
export class AboutTab {
  private unsavedChangesService = inject(UnsavedChangesService);
  private contentQueries = inject(ContentQueries);
  private imageService = inject(ContentImageService);

  private list = injectQuery(() => this.contentQueries.list({ includeInactive: true }));
  private update = injectMutation(() => this.contentQueries.update());
  protected upload = injectMutation(() => ({
    mutationFn: (file: File) => this.imageService.upload(file),
    meta: { errorMessage: 'UploadFailed' }
  }));

  content = computed(() => this.list.data()?.find((content) => content.name === 'about'));

  textSv = computed(() => this.content()?.textSv ?? '');
  textEn = computed(() => this.content()?.textEn ?? '');
  imageUrl = computed(() => {
    const path = this.content()?.imagePaths[0];
    return path ? this.imageService.getUrl(path, 'small') : null;
  });

  model = linkedSignal(() => ({
    textSv: this.textSv(),
    textEn: this.textEn()
  }));

  form = form(this.model, {
    submission: {
      action: () => this.save()
    }
  });

  constructor() {
    const hasUnsavedChanges = () => this.form().dirty();
    this.unsavedChangesService.register(hasUnsavedChanges);
    inject(DestroyRef).onDestroy(() => this.unsavedChangesService.unregister(hasUnsavedChanges));
  }

  async save() {
    const content = this.content();
    if (!content) return;

    const { error } = await tryCatch(this.update.mutateAsync({ id: content.id, payload: this.form().value() }));
    if (error) return;

    this.form().reset();
  }

  async changeImage(input: HTMLInputElement) {
    const file = input.files?.[0];
    const content = this.content();
    input.value = '';
    if (!file || !content) return;

    const oldPaths = content.imagePaths;

    const { data, error } = await tryCatch(this.upload.mutateAsync(file));
    if (error) return;

    const { error: saveError } = await tryCatch(
      this.update.mutateAsync({ id: content.id, payload: { imagePaths: [data] } })
    );

    if (saveError) return;

    await this.imageService.delete(oldPaths);
  }
}
