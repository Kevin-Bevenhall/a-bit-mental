import { Component, input, model, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatSlideToggleModule, MatIconModule, MatMenuModule, MatTooltipModule],
  selector: 'app-data-grid-toolbar',
  styles: `
    :host {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: space-between;
    }

    .grid-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .grid-configuration {
      display: flex;
      gap: 6px;
      justify-content: center;
      align-items: center;

      mat-slide-toggle {
        margin-left: auto;
      }
    }
  `,
  template: `
    <ng-container *transloco="let t">
      <div class="grid-actions">
        <button
          matButton="filled"
          (click)="createClicked.emit()">
          {{ t('Create') }}
          <mat-icon>add</mat-icon>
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
          (click)="openClicked.emit()"
          [disabled]="selectionCount() !== 1">
          {{ t('Edit') }}
          <mat-icon>edit</mat-icon>
        </button>
        <button
          matButton="text"
          class="destructive"
          [disabled]="selectionCount() < 1"
          (click)="deleteClicked.emit()">
          {{ t('Delete') }}
          <mat-icon>delete</mat-icon>
        </button>
      </div>

      <div class="grid-configuration">
        @if (useIncludeInactive()) {
          <mat-slide-toggle
            [checked]="includeInactive()"
            (change)="includeInactive.set($event.checked)"
            >{{ t('IncludeInactive') }}
          </mat-slide-toggle>
        }
        <button
          matIconButton
          [matTooltip]="t('ChooseColumns')"
          [attr.aria-label]="t('ChooseColumns')"
          [matMenuTriggerFor]="columnMenu">
          <mat-icon>view_column</mat-icon>
        </button>

        <mat-menu
          #columnMenu="matMenu"
          class="grid-column-menu">
          @for (column of sortedColumns(t); track column.accessorKey) {
            <button
              mat-menu-item
              role="menuitemcheckbox"
              (click)="columnToggled.emit(column.accessorKey); $event.stopPropagation()"
              [attr.aria-checked]="columnVisibility()[column.accessorKey]">
              <span>{{ t(column.header) }}</span>
              <mat-icon>{{
                columnVisibility()[column.accessorKey] ? 'check_box' : 'check_box_outline_blank'
              }}</mat-icon>
            </button>
          }
        </mat-menu>
      </div>
    </ng-container>
  `
})
export class DataGridToolbar {
  selectionCount = input.required<number>();
  isFetching = input.required<boolean>();
  useIncludeInactive = input<boolean>(false);

  columns = input.required<{ accessorKey: string; header: string }[]>();
  columnVisibility = input.required<Record<string, boolean>>();

  includeInactive = model<boolean>(false);

  createClicked = output<void>();
  refreshClicked = output<void>();
  deleteClicked = output<void>();
  openClicked = output<void>();
  columnToggled = output<string>();

  sortedColumns(t: (key: string) => string) {
    return [...this.columns()].sort((a, b) => t(a.header).localeCompare(t(b.header), 'sv'));
  }
}
