import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

const API = 'http://your-api.com/api/student';

@Injectable({ providedIn: 'root' })
export class StudentAuthService {

  constructor(private http: HttpClient, private router: Router) {}

  register(data: any)  { return this.http.post(`${API}/register`, data); }
  login(data: any)     { return this.http.post(`${API}/login`, data); }
  profile()            { return this.http.get(`${API}/profile`); }
  logout()             { 
    this.http.post(`${API}/logout`, {}).subscribe();
    localStorage.removeItem('student_token');
    this.router.navigate(['/student/login']);
  }

  saveToken(token: string) { localStorage.setItem('student_token', token); }
  getToken()               { return localStorage.getItem('student_token'); }
  isLoggedIn()             { return !!this.getToken(); }
}