import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Eye,
  EyeOff,
  Lock,
  CheckCircle2
} from 'lucide-angular';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './reset-password.html'
})
export class ResetPasswordComponent {

  private fb = inject(FormBuilder);

  readonly Eye = Eye;
  readonly EyeOff = Eye;
  readonly Lock = Lock;
  readonly CheckCircle2 = CheckCircle2;

  showPassword = false;
  showConfirmPassword = false;

  resetForm = this.fb.nonNullable.group(
    {
      password: ['', [
        Validators.required,
        Validators.minLength(8)
      ]],

      confirmPassword: ['', [
        Validators.required
      ]]
    },
    {
      validators: this.passwordMatchValidator
    }
  );

  passwordMatchValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const password = control.get('password')?.value;
    const confirmPassword =
      control.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword =
      !this.showConfirmPassword;
  }

  onSubmit(): void {

    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    console.log(
      this.resetForm.getRawValue()
    );
  }
}