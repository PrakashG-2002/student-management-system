import { Component, Input, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ticket-modal',
  templateUrl: './ticket-modal.component.html',
})
export class TicketModalComponent {
  @Input() studentId!: number;
  @Input() studentName!: string;
  @Output() closed    = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<void>();

  form = { subject: '', description: '' };
  loading = false;
  error   = '';

  constructor(private http: HttpClient) {}

  submit() {
    if (!this.form.subject || !this.form.description) {
      this.error = 'Both fields are required.';
      return;
    }
    this.loading = true;
    this.http.post('http://127.0.0.1:8000/api/admin/tickets', {
      student_id:  this.studentId,
      subject:     this.form.subject,
      description: this.form.description,
    }).subscribe({
      next: () => {
        this.loading = false;
        this.submitted.emit();
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to raise ticket.';
      }
    });
  }

  close() { this.closed.emit(); }
}