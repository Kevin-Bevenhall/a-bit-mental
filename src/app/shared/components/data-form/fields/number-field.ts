import { Component, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BaseField } from '@shared/components/data-form/fields/base-field';

@Component({
  imports: [FormField, MatFormFieldModule, MatInputModule],
  selector: 'app-number-field',
  styles: `
    mat-form-field {
      width: 100%;

      input {
        appearance: textfield;
        &::-webkit-outer-spin-button,
        &::-webkit-inner-spin-button {
          display: none;
        }
      }
    }
  `,
  template: `
    <mat-form-field>
      <mat-label>{{ label() }}</mat-label>
      <input
        type="number"
        inputmode="numeric"
        matInput
        [attr.cdkFocusInitial]="focusInitial() ? '' : null"
        [formField]="field()" />
      @if (prefix(); as prefix) {
        <span matTextPrefix>{{ prefix }}</span>
      }
      @if (suffix(); as suffix) {
        <span matTextSuffix>{{ suffix }}</span>
      }
    </mat-form-field>
  `
})
export class NumberField extends BaseField<number | null> {
  prefix = input<string>();
  suffix = input<string>();
}
