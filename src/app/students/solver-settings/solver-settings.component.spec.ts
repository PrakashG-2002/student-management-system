import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolverSettingsComponent } from './solver-settings.component';

describe('SolverSettingsComponent', () => {
  let component: SolverSettingsComponent;
  let fixture: ComponentFixture<SolverSettingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SolverSettingsComponent]
    });
    fixture = TestBed.createComponent(SolverSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
