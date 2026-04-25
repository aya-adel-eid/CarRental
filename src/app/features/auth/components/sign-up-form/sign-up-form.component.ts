import { Component, inject } from '@angular/core';
import { ReusableInputComponent } from '../reusable-input/reusable-input.component';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sign-up-form',
  imports: [ReusableInputComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './sign-up-form.component.html',
  styleUrl: './sign-up-form.component.css',
})
export class SignUpFormComponent {
  // inject services
  private readonly fb = inject(FormBuilder);
  private readonly authServices = inject(AuthService);
  registerForm!: FormGroup;
  ngOnInit(): void {
    this.signUpForm();
  }
  signUpForm() {
    this.registerForm = this.fb.group(
      {
        name: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
        email: [null, [Validators.required, Validators.email]],
        password: [
          null,
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$/,
            ),
          ],
        ],
        password_confirmation: [null, [Validators.required]],
      },
      { validators: this.confirmPassword },
    );
  }
  confirmPassword(control: AbstractControl) {
    if (control.get('password')?.value === control.get('password_confirmation')?.value) {
      return null;
    } else {
      return { mismatch: true };
    }
  }
  signUp() {
    if (this.registerForm.valid) {
      this.authServices.signUp(this.registerForm.value).subscribe({
        next: () => {
          console.log('success');
        },
        error: (error: HttpErrorResponse) => {
          console.log(error);
        },
      });
    }
    console.log(this.registerForm.value);
  }
}
