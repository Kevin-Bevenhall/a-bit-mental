import { Component, input, model, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatSlideToggleModule, MatIconModule],
  selector: 'app-data-grid-toolbar',
  styles: `
    :host {
      display: flex;
      gap: 6px;
    }

    mat-slide-toggle {
      margin-left: auto;
    }
  `,
  template: `
    <ng-container *transloco="let t">
      <button
        matButton="filled"
        (click)="createClicked.emit()">
        {{ t('Create') }}
        <mat-icon>add</mat-icon>
      </button>
      <button
        matButton="text"
        (click)="openClicked.emit()"
        [disabled]="selectionCount() !== 1">
        {{ t('Edit') }}
        <mat-icon>edit</mat-icon>
      </button>
      <button
        matButton="text"
        (click)="refreshClicked.emit()"
        [disabled]="isFetching()">
        {{ t('Refresh') }}
        <mat-icon>refresh</mat-icon>
      </button>
      <button
        matButton="text"
        class="destructive"
        [disabled]="selectionCount() < 1"
        (click)="deleteClicked.emit()">
        {{ t('Delete') }}
        <mat-icon>delete</mat-icon>
      </button>

      @if (useIncludeInactive()) {
        <mat-slide-toggle
          [checked]="includeInactive()"
          (change)="includeInactive.set($event.checked)"
          >{{ t('IncludeInactive') }}
        </mat-slide-toggle>
      }
    </ng-container>
  `
})
export class DataGridToolbar {
  selectionCount = input.required<number>();
  isFetching = input.required<boolean>();
  useIncludeInactive = input<boolean>(false);

  includeInactive = model<boolean>(false);

  createClicked = output<void>();
  refreshClicked = output<void>();
  deleteClicked = output<void>();
  openClicked = output<void>();
}
