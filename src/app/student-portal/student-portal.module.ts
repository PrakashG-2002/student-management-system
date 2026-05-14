// src/app/student-portal/student-portal.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MaterialModule } from '../shared/material/material.module';
import { StudentRegisterComponent } from '../student/student-register.component';

import { StudentLoginComponent }   from './student-login/student-login.component';
import { StudentProfileComponent } from './student-profile/student-profile.component';
import { StudentAuthGuard }        from './student-auth.guard';

const routes: Routes = [
  { path: 'login',   component: StudentLoginComponent },
  { path: 'profile', component: StudentProfileComponent, canActivate: [StudentAuthGuard] },
  { path: 'register', component: StudentRegisterComponent },
  { path: '',        redirectTo: 'login', pathMatch: 'full' },
];

@NgModule({
  declarations: [
    StudentLoginComponent,
    StudentProfileComponent,
    StudentRegisterComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterModule.forChild(routes),
  ],
  providers: [StudentAuthGuard],
})
export class StudentPortalModule {}