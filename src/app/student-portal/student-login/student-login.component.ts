// src/app/student-portal/student-login/student-login.component.ts

import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentPortalService } from '../student-portal.service';

@Component({
  selector: 'app-student-login',
  templateUrl: './student-login.component.html',
  styleUrls:  ['./student-login.component.css']
})
export class StudentLoginComponent {

  form = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  isLoading = false;
  errorMsg  = '';

  constructor(
    private fb:         FormBuilder,
    private router:     Router,
    private studentSvc: StudentPortalService,
  ) {}  

  login() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    this.isLoading = true;
    this.errorMsg  = '';

    this.studentSvc.login(this.form.value as any).subscribe({
      next: (res) => {
        this.studentSvc.saveToken(res.token);
        this.router.navigate(['/student/profile']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMsg  = err?.error?.message || 'Login failed. Check your credentials.';
      }
    });
  }
}