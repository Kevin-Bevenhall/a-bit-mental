import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [TranslocoDirective, MatProgressSpinnerModule],
  selector: 'app-data-grid-load-panel',
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: color-mix(in srgb, var(--mat-sys-scrim) 32%, transparent);
      animation: fade-in 150ms ease 200ms backwards;
    }

    .panel {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      min-width: 260px;
      padding: 16px;
      color: var(--mat-sys-on-surface);
      font: var(--mat-sys-body-large);
      background-color: var(--mat-sys-surface-container-high);
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: var(--mat-sys-corner-small);
      box-shadow: var(--mat-sys-level3);
    }
  `,
  template: `
    <div
      class="panel"
      role="status"
      *transloco="let t">
      <mat-spinner
        diameter="30"
        aria-hidden="true"
        mode="indeterminate">
      </mat-spinner>
      {{ t('Loading') }}...
    </div>
  `
})
export class DataGridLoadPanel {}
