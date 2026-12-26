import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { applyEach, disabled, form, FormRoot, readonly, required, SchemaPathTree } from '@angular/forms/signals';
import { MatAnchor } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { DataFieldValue, DataFormLayout } from '@shared/components/form/components/data-form/data-form.types';
import { TextField } from '@shared/components/form/fields/text-field';
import { TextareaField } from '@shared/components/form/fields/textarea-field';
import { NumberField } from '../../fields/number-field';

@Component({
  imports: [FormRoot, TranslocoDirective, MatExpansionModule, TextField, TextareaField, NumberField, MatAnchor],
  selector: 'app-data-form',
  styleUrl: './data-form.scss',
  templateUrl: './data-form.html'
})
export class DataForm<T> {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  formLayout = input.required<DataFormLayout<T>>();
  baseData = input<Partial<T>>({});
  mode = input.required<'create' | 'detail'>();

  fields = computed(() => this.formLayout().flatMap((section) => section.fields));

  private model = linkedSignal<Record<string, DataFieldValue>>(() => this.initializeModel());

  protected form = form(this.model, (schemaPath) => this.applySchema(schemaPath), {
    submission: {
      action: async (form) => {
        console.log(form().value);
      }
    }
  });

  cancel() {}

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
