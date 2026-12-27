import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [TranslocoDirective, MatButtonModule, MatIconModule],
  selector: 'app-detail-page-layout',
  styleUrl: './detail-page-layout.scss',
  templateUrl: './detail-page-layout.html'
})
export class DetailPageLayout {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  heading = input.required<string>();

  close() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
