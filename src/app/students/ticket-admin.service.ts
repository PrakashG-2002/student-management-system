import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const BASE = 'http://127.0.0.1:8000/api/admin';

@Injectable({ providedIn: 'root' })
export class TicketAdminService {
  constructor(private http: HttpClient) {}

  getTickets()            { return this.http.get<any[]>(`${BASE}/tickets`); }
  raiseTicket(data: any)  { return this.http.post(`${BASE}/tickets`, data); }
  updateTicket(id: number, data: any) { return this.http.put(`${BASE}/tickets/${id}`, data); }
}