// src/app/features/auth/register/register.component.ts

import { Component } from '@angular/core';
import { FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  form = this.fb.group(
    {
      name:                  ['', Validators.required],
      email:                 ['', [Validators.required, Validators.email]],
      password:              ['', [Validators.required, Validators.minLength(6)]],
      password_confirmation: ['', Validators.required],
    },
    { validators: this.passwordMatch }
  );

  isLoading = false;
  errorMsg  = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  passwordMatch(group: AbstractControl): ValidationErrors | null {
    const pw  = group.get('password')?.value;
    const cpw = group.get('password_confirmation')?.value;
    return pw === cpw ? null : { mismatch: true };
  }

  register() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    this.errorMsg  = '';

    this.http.post('http://127.0.0.1:8000/api/register', this.form.value).subscribe({
      next: () => {
        this.isLoading = false;
        alert('Registration successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: err => {
        this.isLoading = false;
        const errors = err?.error?.errors;
        this.errorMsg = errors
          ? Object.values(errors).flat().join(' | ')
          : err?.error?.message || 'Registration failed.';
      }
    });
  }
}