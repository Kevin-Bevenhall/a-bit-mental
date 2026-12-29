import { Component, computed, DestroyRef, inject, linkedSignal, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslocoDirective } from '@jsverse/transloco';
import { UnsavedChangesService } from '@shared/services/unsaved-changes.service';
import { tryCatch } from '@shared/utils/try-catch';
import { ContentQueries } from '@studio/content/_data-access/content.queries';
import { injectMutation, injectQuery } from '@tanstack/angular-query';

@Component({
  imports: [FormRoot, TranslocoDirective, MatButtonModule, FormField, MatFormFieldModule, MatInputModule],
  selector: 'app-about-tab',
  styleUrl: './about-tab.scss',
  templateUrl: './about-tab.html'
})
export class AboutTab {
  private contentQueries = inject(ContentQueries);
  private unsavedChangesService = inject(UnsavedChangesService);

  private list = injectQuery(() => this.contentQueries.list({ includeInactive: true }));
  private update = injectMutation(() => this.contentQueries.update());

  language = signal<'textSv' | 'textEn'>('textSv');
  content = computed(() => this.list.data()?.find((content) => content.name === 'about'));

  model = linkedSignal(() => ({
    textSv: this.content()?.textSv ?? '',
    textEn: this.content()?.textEn ?? ''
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
}
