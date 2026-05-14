import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { SolverService } from '../solver.service';
import { TicketAdminService } from '../ticket-admin.service';

@Component({
  selector: 'app-ticket-page',
  templateUrl: './ticket-page.component.html',
  styleUrls: ['./ticket-page.component.css']
})
export class TicketPageComponent implements OnInit {
  students: any[] = [];
  solvers:  any[] = [];
  filteredStudents: any[] = [];
  searchTerm = '';

  // Modal state
  showModal      = false;
  selectedStudent: any = null;

  form = {
    subject:     '',
    description: '',
    category:    '',
    priority:    'medium',
    solver_id:   null as number | null,
  };

  categories = ['Payment Issue', 'Login Problem', 'Course Issue', 'Technical Issue', 'Other'];
  priorities = [
    { value: 'low',    label: '🟢 Low' },
    { value: 'medium', label: '🟡 Medium' },
    { value: 'high',   label: '🔴 High' },
  ];

  loading = false;
  success = false;
  error   = '';

  constructor(
    private studentSvc: StudentService,
    private solverSvc:  SolverService,
    private ticketSvc:  TicketAdminService,
  ) {}

  ngOnInit() {
    this.studentSvc.getStudents().subscribe((data: any[]) => {
      this.students = data;
      this.filteredStudents = data;
    });
    this.solverSvc.getSolvers().subscribe(data => this.solvers = data);
  }

  search() {
    const term = this.searchTerm.toLowerCase();
    this.filteredStudents = this.students.filter(s =>
      s.name.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term)
    );
  }

  openModal(student: any) {
    this.selectedStudent = student;
    this.form = { subject: '', description: '', category: '', priority: 'medium', solver_id: null };
    this.success = false;
    this.error   = '';
    this.showModal = true;
  }

  closeModal() { this.showModal = false; }

  submitTicket() {
    if (!this.form.subject || !this.form.description) {
      this.error = 'Subject and description are required.';
      return;
    }
    this.error   = '';
    this.loading = true;

    this.ticketSvc.raiseTicket({
      student_id:  this.selectedStudent.id,
      ...this.form
    }).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        setTimeout(() => this.closeModal(), 1200);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to raise ticket.';
      }
    });
  }
}