import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { StudentService } from '../student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: StudentService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      students: this.fb.array([this.createStudentForm()])
    });
  }


  createStudentForm(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      phone: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      photo: [null]
    });
  }

  get students(): FormArray {
    return this.form.get('students') as FormArray;
  }
 
  addStudentForm() {
    this.students.push(this.createStudentForm());
  }

  removeStudentForm(index: number) {
    this.students.removeAt(index);
  }

  onFileSelected(event: any, index: number) {
    const file = event.target.files[0];
    if (!file) return;

    this.students.at(index).patchValue({
      photo: file
    });
  }
 
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
       
    const students = this.form.value.students;

    students.forEach((student: any) => {

      const formData = new FormData();

      formData.append('name', student.name);
      formData.append('email', student.email);
      formData.append('course', student.course);
      formData.append('phone', student.phone);
      formData.append('dob', student.dob);
      formData.append('gender', student.gender);

      if (student.photo) {
        formData.append('photo', student.photo);
      }

      this.service.addStudent(formData).subscribe({
        next: () => console.log('Saved'),
        error: err => console.error(err)
      });

    });

    this.router.navigate(['/students']);
  }
}