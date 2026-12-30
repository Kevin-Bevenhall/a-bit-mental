import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatButtonModule],
  selector: 'app-home-page',
  styles: ``,
  template: ` <button matButton="filled">Test</button> `
})
export class HomePage {}
