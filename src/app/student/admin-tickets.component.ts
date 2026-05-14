import { Component, OnInit } from '@angular/core';
import { TicketService } from '../student/ticket.service';

@Component({ selector: 'app-admin-tickets', templateUrl: './admin-tickets.component.html' })
export class AdminTicketsComponent implements OnInit {
  tickets: any[] = [];

  constructor(private ticketSvc: TicketService) {}

  ngOnInit() {
    // Use allTickets() for super admin, adminTickets() for regular admin
    const isSuperAdmin = /* your role check logic */ false;
    const call = isSuperAdmin ? this.ticketSvc.allTickets() : this.ticketSvc.adminTickets();
    call.subscribe((t: any) => {
      this.tickets = t.map((ticket: any) => ({
        ...ticket,
        _status: ticket.status,
        _note:   ticket.admin_note || ''
      }));
    });
  }

  update(ticket: any) {
    this.ticketSvc.updateTicket(ticket.id, {
      status:     ticket._status,
      admin_note: ticket._note
    }).subscribe(() => alert('Ticket updated!'));
  }
}