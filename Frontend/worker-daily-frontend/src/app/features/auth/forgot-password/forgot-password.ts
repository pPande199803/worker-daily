import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';
import {
  LucideAngularModule,
  Mail,
  ArrowLeft,
  Send
} from 'lucide-angular';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    RouterModule,
    LucideAngularModule
  ],
  templateUrl: './forgot-password.html'
})
export class ForgotPasswordComponent {

  private readonly fb = inject(FormBuilder);
  readonly router = inject(Router);

  readonly Mail = Mail;
  readonly ArrowLeft = ArrowLeft;
  readonly Send = Send;

  isSubmitted = false;
  isLoading = false;

  forgotPasswordForm = this.fb.nonNullable.group({
    email: ['', [
      Validators.required,
      Validators.email
    ]]
  });

  get email() {
    return this.forgotPasswordForm.controls.email;
  }

  onSubmit(): void {

    if (this.forgotPasswordForm.invalid) {
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const email = this.forgotPasswordForm.getRawValue().email;

    console.log('Forgot password email:', email);

    /*
     * Later:
     *
     * this.authService.forgotPassword(email).subscribe({
     *   next: () => {
     *      this.isLoading = false;
     *      this.isSubmitted = true;
     *   },
     *   error: () => {
     *      this.isLoading = false;
     *   }
     * });
     */

    // Temporary frontend simulation
    setTimeout(() => {
      this.isLoading = false;
      this.isSubmitted = true;
    }, 1000);
  }

  goBackToLogin(): void {
    this.router.navigate(['/login']);
  }
}