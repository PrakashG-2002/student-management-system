import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolverDetailComponent } from './solver-detail.component';

describe('SolverDetailComponent', () => {
  let component: SolverDetailComponent;
  let fixture: ComponentFixture<SolverDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SolverDetailComponent]
    });
    fixture = TestBed.createComponent(SolverDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
