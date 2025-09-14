import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteWarnModalComponent } from './delete-warn-modal.component';

describe('DeleteWarnModalComponent', () => {
  let component: DeleteWarnModalComponent;
  let fixture: ComponentFixture<DeleteWarnModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteWarnModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteWarnModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
