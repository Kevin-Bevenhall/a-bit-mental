import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { LayoutWidth } from '@shared/layouts/layout-widths';

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatIconModule],
  selector: 'app-create-page-layout',
  styleUrl: './create-page-layout.scss',
  templateUrl: './create-page-layout.html',
  host: {
    '[attr.data-width]': 'width()'
  }
})
export class CreatePageLayout {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  heading = input.required<string>();
  width = input<LayoutWidth>('narrow');

  close() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
