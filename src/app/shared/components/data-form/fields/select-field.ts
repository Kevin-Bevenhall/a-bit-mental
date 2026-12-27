import { Component, computed, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { TranslocoDirective } from '@jsverse/transloco';
import { BaseField } from '@shared/components/data-form/fields/base-field';
import { SelectOption } from '@shared/utils/options';

@Component({
  imports: [MatFormFieldModule, MatSelectModule, MatIconModule, TranslocoDirective, FormField, MatButtonModule],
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

    mat-select {
      display: flex;
    }

    mat-select-trigger {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .clear-button {
      margin-right: 6px;
    }
  `,
  template: `
    <mat-form-field *transloco="let t">
      <mat-label>{{ label() }}</mat-label>
      <mat-select
        #select
        [attr.cdkFocusInitial]="focusInitial() ? '' : null"
        [formField]="field()">
        <mat-select-trigger>
          @if (selectedOption(); as option) {
            @if (option.icon) {
              <mat-icon
                [class.filled]="option.filled"
                [style.color]="option.color">
                {{ option.icon }}
              </mat-icon>
            }
            {{ t(option.label) }}
          }
        </mat-select-trigger>
        @for (option of options(); track option.value) {
          <mat-option [value]="option.value">
            @if (option.icon) {
              <mat-icon
                [class.filled]="option.filled"
                [style.color]="option.color">
                {{ option.icon }}
              </mat-icon>
            }
            {{ t(option.label) }}
          </mat-option>
        }
      </mat-select>
      @if (field()().value() && !field()().required() && !field()().disabled()) {
        <button
          class="clear-button"
          matIconButton
          matSuffix
          type="button"
          (click)="clear(); select.focus(); $event.stopPropagation()"
          [attr.aria-label]="t('Clear')">
          <mat-icon>close</mat-icon>
        </button>
      }
    </mat-form-field>
  `
})
export class SelectField extends BaseField<string | null> {
  options = input.required<SelectOption[]>();
  selectedOption = computed(() => this.options().find((option) => option.value === this.field()().value()));

  clear() {
    const field = this.field()();
    field.value.set(null);
    field.markAsDirty();
  }
}
