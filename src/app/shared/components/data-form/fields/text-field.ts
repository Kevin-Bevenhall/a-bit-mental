import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BaseField } from '@shared/components/data-form/fields/base-field';

@Component({
  imports: [FormField, MatFormFieldModule, MatInputModule],
  selector: 'app-text-field',
  styles: `
    mat-form-field {
      width: 100%;
    }
  `,
  template: `
    <mat-form-field>
      <mat-label>{{ label() }}</mat-label>
      <input
        type="text"
        matInput
        [attr.cdkFocusInitial]="focusInitial() ? '' : null"
        [formField]="field()" />
    </mat-form-field>
  `
})
export class TextField extends BaseField<string> {}
