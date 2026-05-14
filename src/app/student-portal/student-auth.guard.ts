// src/app/student-portal/student-auth.guard.ts

import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class StudentAuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('student_token');
    if (token) return true;
    this.router.navigate(['/student/login']);
    return false;
  }
}