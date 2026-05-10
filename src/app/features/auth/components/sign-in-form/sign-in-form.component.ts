import { Component, inject, signal } from '@angular/core';
import { ReusableInputComponent } from '../reusable-input/reusable-input.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { STORED_KEYS } from '../../../../core/constants/Stored_Keys';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sign-in-form',
  imports: [ReusableInputComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './sign-in-form.component.html',
  styleUrl: './sign-in-form.component.css',
})
export class SignInFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authServices = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toaster = inject(ToastrService);
  selectedRole = signal<'customer' | 'admin'>('customer');
  loginForm!: FormGroup;
  ngOnInit(): void {
    this.signInForm();
  }
  signInForm() {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required]],
    });
  }
  signIn() {
    if (this.loginForm.valid) {
      this.authServices.signIn(this.loginForm.value, this.selectedRole()).subscribe({
        next: (resp) => {
          // this.authServices.currentUser.set(resp.user.name);
          console.log(resp);
          localStorage.setItem(STORED_KEYS.token, resp.token);
          console.log(resp.token);
          this.toaster.success(resp.message, '', {
            progressBar: true,
            timeOut: 4000,
          });
          localStorage.setItem(STORED_KEYS.role, resp.user.role);

          this.authServices.decodeToken(resp.token);
          if (resp.user.role === 'customer') {
            this.router.navigateByUrl('/ShowCars');
          }
          if (resp.user.role === 'admin') {
            this.router.navigateByUrl('/userPage');
          }
        },
        error: (error: HttpErrorResponse) => {
          console.log(error);
          this.toaster.error(error.error.message, '', {
            progressBar: true,
            timeOut: 4000,
          });
        },
      });
    }
    console.log(this.loginForm.value);
  }
}
