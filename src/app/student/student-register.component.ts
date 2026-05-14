// src/app/student-portal/student-register/student-register.component.ts

import { Component } from '@angular/core';
import { FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentPortalService } from '../student-portal/student-portal.service';

@Component({
  selector: 'app-student-register',
  templateUrl: './student-register.component.html',
  styleUrls:  ['./student-register.component.css']
})
export class StudentRegisterComponent {

  form = this.fb.group({
    name:                  ['', Validators.required],
    email:                 ['', [Validators.required, Validators.email]],
    password:              ['', [Validators.required, Validators.minLength(6)]],
    password_confirmation: ['', Validators.required],
    course:                ['', Validators.required],
    phone:                 ['', Validators.required],
    dob:                   ['', Validators.required],
  }, { validators: this.passwordMatch });

  isLoading = false;
  errorMsg  = '';
  successMsg= '';

  courses = ['PHP', 'Python', 'Java', 'Angular', 'React',
             'Node.js', 'Laravel', 'Django', 'Spring Boot', 'Other'];

  constructor(
    private fb:         FormBuilder,
    private router:     Router,
    private studentSvc: StudentPortalService,
  ) {}

  passwordMatch(group: AbstractControl): ValidationErrors | null {
    const pw  = group.get('password')?.value;
    const cpw = group.get('password_confirmation')?.value;
    return pw === cpw ? null : { mismatch: true };
  }

  register() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    this.isLoading = true;
    this.errorMsg  = '';

    this.studentSvc.register(this.form.value as any).subscribe({
      next: () => {
        this.isLoading  = false;
        this.successMsg = 'Registered successfully! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        this.isLoading = false;
        const errors   = err?.error?.errors;
        this.errorMsg  = errors
          ? Object.values(errors).flat().join(' | ')
          : err?.error?.message || 'Registration failed.';
      }
    });
  }
}