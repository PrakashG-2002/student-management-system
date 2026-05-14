import { Injectable } from '@angular/core';
import { Student } from './student.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
@Injectable({
  providedIn: 'root'

})

export class StudentService {
  deleteStudentFromServer(id: number) {
    throw new Error('Method not implemented.');
  }
  getStudentsFromServer() {
    return this.http.get<any[]>('/api/students');
  }
   
  // private students: Student[] = [
  //   { id: 1, name: 'John Doe', email: 'john@gmail.com', course: 'CS', dob: '2000-01-01' },
  //   { id: 2, name: 'Jane Smith', email: 'jane@gmail.com', course: 'Math', dob: '1999-05-15' },
  //   { id: 3, name: 'Bob Johnson', email: 'bob@gmail.com', course: 'Physics', dob: '1998-12-10'},
  //   { id: 4, name: 'Spencer Johnson', email: 'spencer@gmail.com', course: 'chemistry', dob: '2001-08-20' }
  // ];
   
  
 

  constructor(private http: HttpClient) {}

 
   getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(environment.apiUrl);
  }

addStudent(data: FormData) {
  return this.http.post(environment.apiUrl, data);
}

updateStudent(data: FormData) {
  return this.http.put(`${environment.apiUrl}/${data.get('id')}`, data);
}

deleteStudent(id: number) {
  return this.http.delete(`${environment.apiUrl}/${id}`);
}

getStudentById(id: number) {
  return this.http.get(`${environment.apiUrl}/${id}`);
}



   

  
  
}
