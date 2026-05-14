import { Component, Input, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-ticket-modal',
  templateUrl: './ticket-modal.component.html',
  styleUrls: ['./ticket-modal.component.css']
})
export class TicketModalComponent {
  @Input() studentId!: number;
  @Input() studentName!: string;
  @Output() closed    = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<void>();

  form = {
    subject:     '',
    description: '',
    category:    '',
    priority:    ''
  };

  categories = ['Payment Issue', 'Login Problem', 'Course Issue', 'Other'];
  priorities = [
    { value: 'low',    label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high',   label: 'High' },
  ];

  loading = false;
  error   = '';
  success = false;

  constructor(private http: HttpClient) {}

  submit() {
    if (!this.form.subject || !this.form.description) {
      this.error = 'Subject and description are required.';
      return;
    }
    this.error   = '';
    this.loading = true;

    this.http.post('http://127.0.0.1:8000/api/admin/tickets', {
      student_id:  this.studentId,
      subject:     this.form.subject,
      description: this.form.description,
      category:    this.form.category,
      priority:    this.form.priority,
    }).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        setTimeout(() => this.submitted.emit(), 1000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to submit ticket.';
      }
    });
  }

  close() { this.closed.emit(); }
}