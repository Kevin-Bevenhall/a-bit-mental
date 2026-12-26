import { Component } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BaseField } from '@shared/form/fields/base-field';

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
      <textarea
        matInput
        cdkTextareaAutosize
        cdkAutosizeMinRows="1"
        cdkAutosizeMaxRows="10"
        [formField]="field()"
        [attr.cdkFocusInitial]="focusInitial() ? '' : null">
      </textarea>
    </mat-form-field>
  `
})
export class TextareaField extends BaseField<string> {}
