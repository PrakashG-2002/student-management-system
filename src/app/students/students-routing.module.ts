import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent }         from './layout/layout.component';
import { StudentListComponent }    from './student-list/student-list.component';
import { StudentFormComponent }    from './student-form/student-form.component';
import { StudentDetailComponent }  from './student-detail/student-detail.component';
import { TicketPageComponent }     from './ticket-page/ticket-page.component';
import { SolverSettingsComponent } from './solver-settings/solver-settings.component';
import { SolverDetailComponent }   from './solver-detail/solver-detail.component';

const routes: Routes = [
  {
    path: '', component: LayoutComponent,   // ✅ Layout wraps all children
    children: [
      { path: '',            redirectTo: 'list', pathMatch: 'full' },
      { path: 'list',        component: StudentListComponent },
      { path: 'add',         component: StudentFormComponent },
      { path: 'edit/:id',    component: StudentFormComponent },
      { path: 'detail/:id',  component: StudentDetailComponent },
      { path: 'tickets',     component: TicketPageComponent },
      { path: 'solvers',     component: SolverSettingsComponent },
      { path: 'solvers/:id', component: SolverDetailComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentsRoutingModule {}