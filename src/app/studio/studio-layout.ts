import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';

@Component({
  imports: [MatSidenavModule],
  selector: 'app-studio-layout',
  template: ` <mat-sidenav-container> </mat-sidenav-container> `,
})
export class StudioLayout {}
