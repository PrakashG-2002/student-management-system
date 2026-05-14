import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const BASE = 'http://your-api.com/api';

@Injectable({ providedIn: 'root' })
export class TicketService {
  raise(arg0: any) {
      throw new Error('Method not implemented.');
  }
  constructor(private http: HttpClient) {}

  // Student
  raiseTicket(data: any)  { return this.http.post(`${BASE}/student/tickets`, data); }
  myTickets()             { return this.http.get(`${BASE}/student/tickets`); }

  // Admin
  adminTickets()          { return this.http.get(`${BASE}/admin/tickets`); }
  updateTicket(id: number, data: any) {
    return this.http.put(`${BASE}/admin/tickets/${id}`, data);
  }

  // Super Admin
  allTickets()            { return this.http.get(`${BASE}/superadmin/tickets`); }
}