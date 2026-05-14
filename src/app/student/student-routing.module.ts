import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentDashboardComponent } from './student-dashboard/student-dashboard.component';
import { StudentAuthGuard } from '../students/student-auth.guard';
import { StudentLoginComponent } from '../student-portal/student-login/student-login.component';

const routes: Routes = [
  { path: 'login',     component: StudentLoginComponent },
 
  { path: 'dashboard', component: StudentDashboardComponent, canActivate: [StudentAuthGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentRoutingModule { }
