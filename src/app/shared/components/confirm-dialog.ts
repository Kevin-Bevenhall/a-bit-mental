import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { TranslocoDirective } from '@jsverse/transloco';

export type ConfirmDialogData = {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  kind?: 'neutral' | 'destructive';
};

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatDialogModule],
  selector: 'app-confirm-dialog',
  styles: `
    mat-dialog-content {
      width: 400px;
      max-width: 100%;
      text-wrap: pretty;
    }
  `,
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
          [class.destructive]="data.kind === 'destructive'"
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
