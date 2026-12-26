import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import {
  applyEach,
  disabled,
  form,
  FormRoot,
  readonly,
  required,
  SchemaPathTree,
  submit
} from '@angular/forms/signals';
import { MatAnchor } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { DataFieldValue, DataFormLayout } from '@shared/components/form/components/data-form/data-form.types';
import { TextField } from '@shared/components/form/fields/text-field';
import { TextareaField } from '@shared/components/form/fields/textarea-field';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { tryCatch } from '@shared/utils/try-catch';
import { injectMutation } from '@tanstack/angular-query';
import { NumberField } from '../../fields/number-field';

@Component({
  imports: [FormRoot, TranslocoDirective, MatExpansionModule, TextField, TextareaField, NumberField, MatAnchor],
  selector: 'app-data-form',
  styleUrl: './data-form.scss',
  templateUrl: './data-form.html'
})
export class DataForm<T extends { id: number }, TCreate extends object, TUpdate extends object> {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  formLayout = input.required<DataFormLayout<T>>();
  baseData = input<Partial<T>>({});
  queries = input.required<BaseDataQueries<T, TCreate, TUpdate>>();
  mode = input.required<'create' | 'detail'>();

  private create = injectMutation(() => this.queries().create());
  private update = injectMutation(() => this.queries().update());

  fields = computed(() => this.formLayout().flatMap((section) => section.fields));

  private model = linkedSignal<Record<string, DataFieldValue>>(() => this.initializeModel());

  protected form = form(this.model, (schemaPath) => this.applySchema(schemaPath), {
    submission: {
      action: async () => this.save()
    }
  });

  private async save(): Promise<void> {
    switch (this.mode()) {
      case 'create':
        {
          const changes = Object.entries(this.model()).filter(([key, value]) => value !== '' && value !== null);
          const payload = Object.fromEntries(changes) as TCreate;

          const { data, error } = await tryCatch(this.create.mutateAsync(payload));
          if (error) return;

          this.router.navigate(['../', data.id], { relativeTo: this.route });
        }
        break;
      case 'detail': {
        if (!this.form().dirty()) return;

        const { id } = this.baseData();
        if (id === undefined) return;

        const changes = Object.entries(this.model())
          .filter(([key]) => this.form[key]?.().dirty())
          .map(([key, value]) => [key, value === '' ? null : value]);
        const payload = Object.fromEntries(changes) as TUpdate;

        const { error } = await tryCatch(this.update.mutateAsync({ id, payload }));
        if (error) return;

        this.form().reset();
      }
    }
  }

  async saveAndClose() {
    await submit(this.form);
    this.close();
  }

  close() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  private initializeModel() {
    const defaultValues = Object.fromEntries(
      this.fields().map((field) => [field.key, field.kind === 'number' ? null : ''])
    );

    const baseData = this.baseData();

    return {
      ...defaultValues,
      ...baseData
    };
  }

  private applySchema(schemaPath: SchemaPathTree<Record<string, DataFieldValue>>) {
    applyEach(schemaPath, (field) => {
      required(field, {
        message: 'Required',
        when: ({ key }) => {
          const field = this.fields().find((field) => field.key === key());
          const required = field?.required;

          if (typeof required === 'function') {
            return required(this.model() as T);
          }

          return !!required;
        }
      });

      readonly(field, {
        when: ({ key }) => {
          const field = this.fields().find((field) => field.key === key());
          const readonly = field?.readonly;

          if (typeof readonly === 'function') {
            return readonly(this.model() as T);
          }

          return !!readonly;
        }
      });

      disabled(field, {
        when: ({ key }) => {
          const field = this.fields().find((field) => field.key === key());
          const disabled = field?.disabled;

          if (typeof disabled === 'function') {
            return disabled(this.model() as T);
          }

          return !!disabled;
        }
      });
    });
  }
}
