import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'students',
    loadChildren: () =>
      import('./students/students.module').then(m => m.StudentsModule),
    canActivate: [AuthGuard]
  },

  {
    path: 'student',
    loadChildren: () =>
      import('./student-portal/student-portal.module')
        .then(m => m.StudentPortalModule)
  },

  { path: '',   redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },  // ← ALWAYS last
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }