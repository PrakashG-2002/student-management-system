// src/app/student/ticket.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private api = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  raise(data: any): Observable<any> {
    return this.http.post(`${this.api}/tickets`, data);
  }
}