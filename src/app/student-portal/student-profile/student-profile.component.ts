// src/app/student-portal/student-profile/student-profile.component.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentPortalService } from '../student-portal.service';

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls:  ['./student-profile.component.css']
})
export class StudentProfileComponent implements OnInit {

  student: any   = null;
  tickets: any[] = [];
  isLoading      = true;

  // Ticket modal
  showModal  = false;
  ticketForm = {
    subject:     '',
    description: '',
    category:    '',
    priority:    'medium',
  };
  categories   = ['Payment Issue', 'Login Problem', 'Course Issue', 'Technical Issue', 'Other'];
  priorities   = [
    { value: 'low',    label: '🟢 Low' },
    { value: 'medium', label: '🟡 Medium' },
    { value: 'high',   label: '🔴 High' },
  ];
  ticketLoading = false;
  ticketSuccess = false;
  ticketError   = '';

  // Ticket status colors
  statusColors: any = {
    open:        { bg: '#e3f2fd', color: '#1565c0', label: 'Open' },
    in_progress: { bg: '#fff8e1', color: '#f57f17', label: 'In Progress' },
    on_hold:     { bg: '#fce4ec', color: '#c62828', label: 'On Hold' },
    resolved:    { bg: '#e8f5e9', color: '#2e7d32', label: 'Resolved' },
    closed:      { bg: '#f5f5f5', color: '#616161', label: 'Closed' },
  };

  constructor(
    private studentSvc: StudentPortalService,
    private router:     Router,
  ) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
  this.isLoading = true;
  this.studentSvc.getProfile().subscribe({
    next: (res) => {
      this.student   = res.student;
      this.tickets   = res.tickets;
      this.isLoading = false;
    },
    error: () => {
      this.isLoading = false;
      this.router.navigate(['/student/login']);
    }
  });
}

  // ── TICKET MODAL ──────────────────────────────────
  openModal() {
    this.ticketForm   = { subject: '', description: '', category: '', priority: 'medium' };
    this.ticketSuccess = false;
    this.ticketError   = '';
    this.showModal     = true;
  }

  closeModal() { this.showModal = false; }

  submitTicket() {
    if (!this.ticketForm.subject || !this.ticketForm.description) {
      this.ticketError = 'Subject and description are required.';
      return;
    }
    this.ticketError   = '';
    this.ticketLoading = true;

    this.studentSvc.raiseTicket({
      student_id:  this.student.id,
      ...this.ticketForm,
    }).subscribe({
      next: () => {
        this.ticketLoading = false;
        this.ticketSuccess = true;
        setTimeout(() => {
          this.closeModal();
          this.loadProfile(); // refresh ticket list
        }, 1200);
      },
      error: (err) => {
        this.ticketLoading = false;
        this.ticketError   = err?.error?.message || 'Failed to raise ticket.';
      }
    });
  }
  // ─────────────────────────────────────────────────

  logout() {
    this.studentSvc.logout().subscribe();
    this.studentSvc.clearToken();
    this.router.navigate(['/student/login']);
  }

  getStatus(status: string) {
    return this.statusColors[status] || { bg: '#eee', color: '#333', label: status };
  }

  photoUrl(photo: string) {
    return `http://127.0.0.1:8000/storage/${photo}`;
  }
}