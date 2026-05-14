import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const BASE = 'http://127.0.0.1:8000/api/admin';

@Injectable({ providedIn: 'root' })
export class SolverService {
  constructor(private http: HttpClient) {}

  getSolvers()               { return this.http.get<any[]>(`${BASE}/solvers`); }
  addSolver(data: any)       { return this.http.post(`${BASE}/solvers`, data); }
  updateSolver(id: number, data: any) { return this.http.put(`${BASE}/solvers/${id}`, data); }
  deleteSolver(id: number)   { return this.http.delete(`${BASE}/solvers/${id}`); }
  getSolverTickets(id: number) { return this.http.get<any>(`${BASE}/solvers/${id}/tickets`); }
}