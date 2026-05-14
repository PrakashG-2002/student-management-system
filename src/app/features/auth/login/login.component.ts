// src/app/features/auth/login/login.component.ts

import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { StudentPortalService } from 'src/app/student-portal/student-portal.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  activeTab: 'admin' | 'student' = 'admin';

  // Admin form
  adminForm = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  adminLoading = false;
  adminError   = '';

  // Student form
  studentForm = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  studentLoading = false;
  studentError   = '';

  constructor(
    private fb:         FormBuilder,
    private router:     Router,
    private authSvc:    AuthService,
    private studentSvc: StudentPortalService,
  ) {}

  switchTab(tab: 'admin' | 'student') {
    this.activeTab   = tab;
    this.adminError  = '';
    this.studentError = '';
  }

  // ── Admin Login ───────────────────────────────────
  adminLogin() {
    if (this.adminForm.invalid) { this.adminForm.markAllAsTouched(); return; }

    this.adminLoading = true;
    this.adminError   = '';

    this.authSvc.login(this.adminForm.value).subscribe({
      next: (res: any) => {
        this.authSvc.saveToken(res.token);
        this.router.navigate(['/students']);
      },
      error: (err) => {
        this.adminLoading = false;
        this.adminError   = err?.error?.message || 'Login failed. Check your credentials.';
      }
    });
  }

  // ── Student Login ─────────────────────────────────
  studentLogin() {
    if (this.studentForm.invalid) { this.studentForm.markAllAsTouched(); return; }

    this.studentLoading = true;
    this.studentError   = '';

    this.studentSvc.login(this.studentForm.value as any).subscribe({
      next: (res: any) => {
        this.studentSvc.saveToken(res.token);
        this.router.navigate(['/student/profile']);
      },
      error: (err) => {
        this.studentLoading = false;
        this.studentError   = err?.error?.message || 'Login failed. Check your credentials.';
      }
    });
  }
}