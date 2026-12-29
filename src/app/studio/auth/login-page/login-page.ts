import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  imports: [
    FormField,
    FormRoot,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    TranslocoDirective
  ],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
  host: {
    class: 'studio'
  }
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  showPassword = signal(false);
  errorMessage = signal('');

  private credentials = signal({ email: '', password: '' });

  protected form = form(this.credentials, {
    submission: {
      action: () => this.signIn()
    }
  });

  private async signIn(): Promise<void> {
    this.errorMessage.set('');

    const error = await this.authService.signIn(this.credentials());

    if (error) {
      this.errorMessage.set(error.status === 400 ? 'WrongEmailOrPassword' : 'SomethingWentWrong');
      return;
    }

    await this.router.navigate(['/studio']);
  }
}
