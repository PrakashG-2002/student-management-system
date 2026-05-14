import { Component, OnInit } from '@angular/core';
import { StudentAuthService } from '../student-auth.service';
import { TicketService } from '../ticket.service';

@Component({ selector: 'app-student-dashboard', templateUrl: './student-dashboard.component.html' })
export class StudentDashboardComponent implements OnInit {
  tab         = 'profile';
  student: any;
  tickets: any[] = [];
  ticketForm  = { subject: '', description: '' };
  success     = false;
  ticketError = '';

  constructor(private auth: StudentAuthService, private ticketSvc: TicketService) {}

  ngOnInit() {
    this.auth.profile().subscribe((s: any) => this.student = s);
    this.loadTickets();
  }

  loadTickets() {
    this.ticketSvc.myTickets().subscribe((t: any) => this.tickets = t);
  }

  submitTicket() {
    this.ticketSvc.raiseTicket(this.ticketForm).subscribe({
      next: () => {
        this.success = true;
        this.ticketForm = { subject: '', description: '' };
        this.loadTickets();
        setTimeout(() => { this.success = false; this.tab = 'tickets'; }, 1500);
      },
      error: (err) => this.ticketError = err.error.message || 'Failed to raise ticket'
    });
  }

  logout() { this.auth.logout(); }
}