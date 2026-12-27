import { Component, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoDirective } from '@jsverse/transloco';
import { BaseField } from '@shared/components/data-form/fields/base-field';
import { SelectOption } from '@shared/utils/options';

@Component({
  imports: [MatFormFieldModule, MatSelectModule, TranslocoDirective, FormField],
  selector: 'app-select-field',
  styles: `
    @use '@angular/material' as mat;

    mat-form-field {
      width: 100%;

      @include mat.form-field-overrides(
        (
          outlined-disabled-label-text-color: var(--mat-sys-on-surface-variant),
          outlined-disabled-outline-color: var(--mat-sys-outline-variant)
        )
      );
    }
  `,
  template: `
    <mat-form-field *transloco="let t">
      <mat-label>{{ label() }}</mat-label>
      <mat-select
        [attr.cdkFocusInitial]="focusInitial() ? '' : null"
        [formField]="field()">
        @if (!field()().required()) {
          <mat-option [value]="null">{{ t('None') }}</mat-option>
        }
        @for (option of options(); track option.value) {
          <mat-option [value]="option.value">{{ t(option.label) }}</mat-option>
        }
      </mat-select>
    </mat-form-field>
  `
})
export class SelectField extends BaseField<string> {
  options = input.required<SelectOption[]>();
}
