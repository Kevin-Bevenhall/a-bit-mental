import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, input, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoDirective } from '@jsverse/transloco';
import { UnsavedChangesService } from '@shared/services/unsaved-changes.service';
import { tryCatch } from '@shared/utils/try-catch';
import { ContentQueries } from '@studio/content/_data-access/content.queries';
import { injectMutation, injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [
    TranslocoDirective,
    FormRoot,
    MatFormFieldModule,
    MatButtonModule,
    FormField,
    MatProgressSpinnerModule,
    MatInputModule,
    TitleCasePipe
  ],
  selector: 'app-content-text-form',
  styleUrl: './content-text-form.scss',
  templateUrl: './content-text-form.html'
})
export class ContentTextForm {
  private unsavedChangesService = inject(UnsavedChangesService);
  private contentQueries = inject(ContentQueries);

  name = input.required<string>();

  private list = injectQuery(() => this.contentQueries.list({ includeInactive: true }));
  private update = injectMutation(() => this.contentQueries.update());

  content = computed(() => this.list.data()?.find((content) => content.name === this.name()));

  textSv = computed(() => this.content()?.textSv ?? '');
  textEn = computed(() => this.content()?.textEn ?? '');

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

  private async save() {
    const content = this.content();
    const formData = this.form().value();
    if (!content) return;

    const { error } = await tryCatch(this.update.mutateAsync({ id: content.id, payload: formData }));
    if (error) return;

    this.form().reset();
  }
}
