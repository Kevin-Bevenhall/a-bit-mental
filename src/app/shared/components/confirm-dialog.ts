import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { TranslocoDirective } from '@jsverse/transloco';

export type ConfirmDialogData = {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
};

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatDialogModule],
  selector: 'app-confirm-dialog',
  template: `
    <ng-container *transloco="let t">
      <h2 mat-dialog-title>{{ t(data.title) }}</h2>
      <mat-dialog-content>{{ t(data.message) }}</mat-dialog-content>
      <mat-dialog-actions>
        <button
          matButton="text"
          [mat-dialog-close]="false">
          {{ t(data.cancelLabel ?? 'Cancel') }}
        </button>
        <button
          matButton="filled"
          [mat-dialog-close]="true">
          {{ t(data.confirmLabel ?? 'Yes') }}
        </button>
      </mat-dialog-actions>
    </ng-container>
  `
})
export class ConfirmDialog {
  protected data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
}
