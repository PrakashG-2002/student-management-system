import { Component, OnInit } from '@angular/core';
import { SolverService } from '../solver.service';

@Component({
  selector: 'app-solver-settings',
  templateUrl: './solver-settings.component.html',
  styleUrls: ['./solver-settings.component.css']
})
export class SolverSettingsComponent implements OnInit {
  solvers:   any[]   = [];
  showForm = false;
  editingId: number | null = null;

  form = { name: '', email: '', phone: '', course: '' };
  error   = '';
  success = '';
  courses = ['PHP', 'Python', 'Java', 'Angular', 'React',
           'Node.js', 'Laravel', 'Django', 'Spring Boot', 'Other'];

  constructor(private solverSvc: SolverService) {}

  ngOnInit() { this.load(); }

  load() {
    this.solverSvc.getSolvers().subscribe(data => this.solvers = data);
  }

  openAdd() {
    this.editingId = null;
    this.form = { name: '', email: '', phone: '', course: '' };
    this.error = ''; this.success = '';
    this.showForm = true;
  }

  openEdit(s: any) {
    this.editingId = s.id;
    this.form = { name: s.name, email: s.email, phone: s.phone || '', course: s.course || '' };
    this.error = ''; this.success = '';
    this.showForm = true;
  }

  save() {
    if (!this.form.name || !this.form.email) {
      this.error = 'Name and email are required.'; return;
    }
    const call = this.editingId
      ? this.solverSvc.updateSolver(this.editingId, this.form)
      : this.solverSvc.addSolver(this.form);

    call.subscribe({
      next: () => {
        this.success  = this.editingId ? 'Solver updated!' : 'Solver added!';
        this.showForm = false;
        this.load();
      },
      error: (err) => this.error = err.error?.message || 'Failed to save.'
    });
  }

  delete(id: number) {
    if (!confirm('Delete this solver?')) return;
    this.solverSvc.deleteSolver(id).subscribe(() => this.load());
  }
}