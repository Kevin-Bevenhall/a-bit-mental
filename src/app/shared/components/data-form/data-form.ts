import { Component, computed, DestroyRef, inject, input, linkedSignal } from '@angular/core';
import {
  applyEach,
  disabled,
  form,
  FormRoot,
  maxLength,
  PathKind,
  readonly,
  required,
  SchemaPath,
  SchemaPathRules,
  SchemaPathTree,
  submit
} from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { DataFieldValue, DataFormLayout } from '@shared/components/data-form/data-form.types';
import { NumberField } from '@shared/components/data-form/fields/number-field';
import { TextField } from '@shared/components/data-form/fields/text-field';
import { TextareaField } from '@shared/components/data-form/fields/textarea-field';
import { DrawerLayout } from '@shared/layouts/drawer-layout/drawer-layout';
import { BaseDataQueries } from '@shared/queries/base-data.queries';
import { UnsavedChangesService } from '@shared/services/unsaved-changes.service';
import { tryCatch } from '@shared/utils/try-catch';
import { injectMutation } from '@tanstack/angular-query';
import { isNil, omitBy, upperFirst } from 'lodash-es';
import { SelectField } from './fields/select-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [
    FormRoot,
    TranslocoDirective,
    MatExpansionModule,
    TextField,
    TextareaField,
    NumberField,
    MatButtonModule,
    SelectField,
    MatProgressSpinnerModule
  ],
  selector: 'app-data-form',
  styleUrl: './data-form.scss',
  templateUrl: './data-form.html'
})
export class DataForm<T extends { id: number }, TCreate extends object, TUpdate extends object> {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private unsavedChangesService = inject(UnsavedChangesService);
  private destroyRef = inject(DestroyRef);
  private drawerLayout = inject(DrawerLayout, { optional: true });

  protected upperFirst = upperFirst;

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
      action: async () => {
        switch (this.mode()) {
          case 'create':
            return this.createItem();
          case 'detail':
            return this.updateItem();
        }
      }
    }
  });

  async createItem(): Promise<void> {
    const payload = Object.fromEntries(
      Object.entries(this.model()).filter(([, value]) => value !== '' && value !== null)
    ) as TCreate;

    const { data, error } = await tryCatch(this.create.mutateAsync(payload));
    if (error) return;

    this.form().reset();
    this.router.navigate(['../', data.id], { relativeTo: this.route });
  }

  async updateItem({ close = false } = {}): Promise<void> {
    const { id } = this.baseData();
    if (id === undefined) return;

    const payload = Object.fromEntries(
      Object.entries(this.model())
        .filter(([key]) => this.form[key]?.().dirty())
        .map(([key, value]) => [key, value === '' ? null : value])
    ) as TUpdate;

    const { error } = await tryCatch(this.update.mutateAsync({ id, payload }));
    if (error) return;

    this.form().reset();
    if (close) this.close();
  }

  saveAndClose() {
    return submit(this.form, {
      action: () => this.updateItem({ close: true })
    });
  }

  hasUnsavedChanges = () => this.form().dirty();

  constructor() {
    this.unsavedChangesService.register(this.hasUnsavedChanges);
    this.destroyRef.onDestroy(() => this.unsavedChangesService.unregister(this.hasUnsavedChanges));
  }

  close() {
    if (this.drawerLayout) {
      this.drawerLayout.close();
    }
  }

  private initializeModel() {
    const defaultValues = Object.fromEntries(
      this.fields().map((field) => [field.key, field.kind === 'number' || field.kind === 'select' ? null : ''])
    );

    const baseData = this.baseData();

    return {
      ...defaultValues,
      ...omitBy(baseData, isNil)
    };
  }

  private applySchema(schemaPath: SchemaPathTree<Record<string, DataFieldValue>>) {
    applyEach(schemaPath, (field) => {
      required(field, {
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

      maxLength(field as SchemaPath<string, SchemaPathRules.Supported, PathKind.Item>, ({ key }) => {
        const field = this.fields().find((field) => field.key === key());
        return field?.kind === 'textarea' ? field.maxLength : undefined;
      });
    });
  }
}
