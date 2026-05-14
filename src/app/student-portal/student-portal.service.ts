// src/app/student-portal/student-portal.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StudentPortalService {
  
  private api = 'http://127.0.0.1:8000/api/student';

  constructor(private http: HttpClient) {}

  private headers() {
  return new HttpHeaders({
    Authorization: `Bearer ${localStorage.getItem('student_token')}` // ← must be 'student_token'
  });
}
  register(data: any): Observable<any> {
  return this.http.post(`${this.api}/register`, data);
}
  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.api}/login`, data);
  }

  logout(): Observable<any> {
    return this.http.post(`${this.api}/logout`, {}, { headers: this.headers() });
  }

 getProfile(): Observable<any> {
  return this.http.get(`${this.api}/profile`, { headers: this.headers() });
}

  raiseTicket(data: any): Observable<any> {
    return this.http.post(`${this.api}/tickets`, data, { headers: this.headers() });
  }

  saveToken(token: string)  { localStorage.setItem('student_token', token); }
  clearToken()               { localStorage.removeItem('student_token'); }
  getToken()                 { return localStorage.getItem('student_token'); }
}