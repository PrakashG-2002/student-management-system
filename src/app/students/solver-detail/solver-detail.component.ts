import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SolverService } from '../solver.service';
import { TicketAdminService } from '../ticket-admin.service';

@Component({
  selector: 'app-solver-detail',
  templateUrl: './solver-detail.component.html',
  styleUrls: ['./solver-detail.component.css']
})
export class SolverDetailComponent implements OnInit {
  solver:  any = null;
  tickets: any[] = [];

  constructor(
    private route:     ActivatedRoute,
    private solverSvc: SolverService,
    private ticketSvc: TicketAdminService,
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.solverSvc.getSolverTickets(id).subscribe(res => {
      this.solver  = res.solver;
      this.tickets = res.tickets;
    });
  }

  updateStatus(ticket: any) {
    this.ticketSvc.updateTicket(ticket.id, {
      status:     ticket._status,
      admin_note: ticket._note,
    }).subscribe(() => ticket.status = ticket._status);
  }

  statusClass(status: string) {
    return { open: 'badge-open', in_progress: 'badge-progress', resolved: 'badge-resolved' }[status] || '';
  }
}