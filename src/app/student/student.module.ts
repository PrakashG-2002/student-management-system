import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';                    // ✅ for [(ngModel)]
import { MaterialModule } from '../shared/material/material.module'; // ✅ for mat-select, mat-option
import { StudentRoutingModule } from './student-routing.module';
import { StudentLoginComponent } from '../student-portal/student-login/student-login.component';
import { StudentDashboardComponent } from './student-dashboard/student-dashboard.component';
import { TicketModalComponent } from './ticket/ticket-modal.component';

@NgModule({
  declarations: [
    StudentLoginComponent,
    StudentDashboardComponent,
    TicketModalComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,        // ✅ fixes [(ngModel)] on input/select/textarea
    MaterialModule,     // ✅ fixes mat-select, mat-option, mat-form-field
    StudentRoutingModule,
  ]
})
export class StudentModule { } 