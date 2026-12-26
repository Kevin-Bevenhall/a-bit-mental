import { Directive, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

@Directive()
export class BaseField<T> {
  field = input.required<FieldTree<T>>();
  label = input.required<string>();
  focusInitial = input(false);
}
