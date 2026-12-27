import { Component, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BaseField } from '@shared/components/data-form/fields/base-field';

@Component({
  imports: [FormField, MatFormFieldModule, MatInputModule],
  selector: 'app-textarea-field',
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
        cdkAutosizeMaxRows="20"
        [formField]="field()"
        [attr.cdkFocusInitial]="focusInitial() ? '' : null">
      </textarea>
      @if (maxLength()) {
        <mat-hint align="end"> {{ field()().value()?.length ?? 0 }} / {{ maxLength() }} </mat-hint>
      }
    </mat-form-field>
  `
})
export class TextareaField extends BaseField<string> {
  maxLength = input<number>();
}
