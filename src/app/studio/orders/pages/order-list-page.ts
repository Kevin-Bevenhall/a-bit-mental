import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';

@Component({
  imports: [JsonPipe],
  selector: 'app-order-list-page',
  template: `
    @if (authService.user(); as user) {
      <pre>
      {{ user | json }}
    </pre>
    }
  `
})
export class OrderListPage {
  protected authService = inject(AuthService);
}
