import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

export type Credentials = {
  email: string;
  password: string;
};

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  template: ` <router-outlet></router-outlet> `,
})
export class App {}
