import { Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [TranslocoDirective],
  selector: 'app-list-page-layout',
  styleUrl: './list-page-layout.scss',
  templateUrl: './list-page-layout.html'
})
export class ListPageLayout {
  heading = input.required<string>();
}
