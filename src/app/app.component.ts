import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'student-management-system';
  solversOpen = false;
  solvers: any[] = [];

  // ✅ REMOVED studentService — AppComponent doesn't need students data
  // Students are loaded inside StudentListComponent, not here

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadSolvers();
    // ✅ REMOVED loadStudents() — was crashing because studentService was null
  }

  loadSolvers() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/admin/solvers').subscribe({
      next:  (data) => this.solvers = data,
      error: ()     => this.solvers = []
    });
  }

  toggleSolvers() {
    this.solversOpen = !this.solversOpen;
    if (this.solversOpen) this.loadSolvers();
  }

  toggleDark() {
    document.body.classList.toggle('dark-theme');
  }
}