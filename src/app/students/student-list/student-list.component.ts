import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { Student } from '../student.model';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/features/auth/login/auth.service';
import { SolverService } from '../solver.service';
import { TicketAdminService } from '../ticket-admin.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {

  displayedColumns: string[] = ['photo', 'name', 'email', 'course', 'actions'];
  dataSource = new MatTableDataSource<Student>();
  isLoading = false;

  // ── TICKET MODAL ─────────────────────────────────
  showTicketModal     = false;
  selectedStudentId   = 0;
  selectedStudentName = '';

  solvers: any[] = [];

  ticketForm = {
    subject:     '',
    description: '',
    category:    '',
    priority:    'medium',
    solver_id:   null as number | null,
  };

  categories = ['Payment Issue', 'Login Problem', 'Course Issue', 'Technical Issue', 'Other'];
  priorities = [
    { value: 'low',    label: '🟢 Low'    },
    { value: 'medium', label: '🟡 Medium' },
    { value: 'high',   label: '🔴 High'   },
  ];

  ticketLoading = false;
  ticketSuccess = false;
  ticketError   = '';
  // ─────────────────────────────────────────────────

  constructor(
    private studentService: StudentService,
    private auth:           AuthService,
    private router:         Router,
    private solverSvc:      SolverService,
    private ticketSvc:      TicketAdminService,
  ) {}

  ngOnInit() {
    this.loadStudents();
    this.loadSolvers();

    this.dataSource.filterPredicate = (data: Student, filter: string) =>
      (data.name   || '').toLowerCase().includes(filter) ||
      (data.email  || '').toLowerCase().includes(filter) ||
      (data.course || '').toLowerCase().includes(filter);
  }

  // ── STUDENTS ─────────────────────────────────────
  loadStudents() {
    this.isLoading = true;
    this.studentService.getStudents().subscribe({
      next:  (res: Student[]) => { this.dataSource.data = res; this.isLoading = false; },
      error: (err)            => { console.error(err);         this.isLoading = false; }
    });
  }

  applyFilter(event: Event) {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  deleteStudent(id: number) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    this.studentService.deleteStudent(id).subscribe({
      next:  () =>  this.loadStudents(),
      error: (err) => console.error(err)
    });
  }

  // ── AUTH ──────────────────────────────────────────
  logout() {
    this.auth.clearToken();
    this.router.navigate(['/login']);
  }

  // ── SOLVERS ───────────────────────────────────────
  loadSolvers() {
    this.solverSvc.getSolvers().subscribe({
      next:  (data) => this.solvers = data,
      error: ()     => this.solvers = []
    });
  }

  // ── TICKET MODAL ──────────────────────────────────
  openTicket(student: Student) {
    this.selectedStudentId   = student.id!;
    this.selectedStudentName = student.name;
    this.ticketForm = {
      subject: '', description: '', category: '', priority: 'medium', solver_id: null
    };
    this.ticketSuccess = false;
    this.ticketError   = '';
    this.showTicketModal = true;
  }

  closeTicket() {
    this.showTicketModal     = false;
    this.selectedStudentId   = 0;
    this.selectedStudentName = '';
    this.ticketError         = '';
    this.ticketSuccess       = false;
  }

  submitTicket() {
    if (!this.ticketForm.subject || !this.ticketForm.description) {
      this.ticketError = 'Subject and description are required.';
      return;
    }
    this.ticketError   = '';
    this.ticketLoading = true;

    this.ticketSvc.raiseTicket({
      student_id:  this.selectedStudentId,
      subject:     this.ticketForm.subject,
      description: this.ticketForm.description,
      category:    this.ticketForm.category,
      priority:    this.ticketForm.priority,
      solver_id:   this.ticketForm.solver_id,
    }).subscribe({
      next: () => {
        this.ticketLoading = false;
        this.ticketSuccess = true;
        setTimeout(() => this.closeTicket(), 1500);
      },
      error: (err) => {
        this.ticketLoading = false;
        this.ticketError   = err.error?.message || 'Failed to raise ticket.';
      }
    });
  }
  // ─────────────────────────────────────────────────
}