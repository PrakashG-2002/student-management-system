import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StudentsRoutingModule } from './students-routing.module';
import { StudentListComponent } from './student-list/student-list.component';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentDetailComponent } from './student-detail/student-detail.component';
import { MaterialModule } from '../shared/material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { LayoutComponent } from './layout/layout.component';
import { TicketModalComponent } from '../student/ticket/ticket-modal.component';
import { TicketPageComponent } from './ticket-page/ticket-page.component';
import { SolverSettingsComponent } from './solver-settings/solver-settings.component';
import { SolverDetailComponent } from './solver-detail/solver-detail.component';

@NgModule({
  declarations: [
    StudentListComponent,
    StudentFormComponent,
    StudentDetailComponent,
    LayoutComponent,
    TicketModalComponent,
    TicketPageComponent,
    SolverSettingsComponent,
    SolverDetailComponent
  ],
  imports: [
    CommonModule,
    StudentsRoutingModule,
    MaterialModule,
    ReactiveFormsModule 
  ]
})
export class StudentsModule { }
