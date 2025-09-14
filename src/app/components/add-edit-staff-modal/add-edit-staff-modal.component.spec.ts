import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditStaffModalComponent } from './add-edit-staff-modal.component';

describe('AddEditStaffModalComponent', () => {
  let component: AddEditStaffModalComponent;
  let fixture: ComponentFixture<AddEditStaffModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditStaffModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditStaffModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
