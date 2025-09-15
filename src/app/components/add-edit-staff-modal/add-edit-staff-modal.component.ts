import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../../shared/services/employeeService';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-edit-staff-modal',
  templateUrl: './add-edit-staff-modal.component.html',
  styleUrls: ['./add-edit-staff-modal.component.scss']
})
export class AddEditStaffModalComponent implements OnInit {
  @Input() staffData: any = null;

  form: FormGroup;
  departments = ['Teaching Staff', 'Cleaning Staff', 'Management Staff', 'Operation Staff'];

  constructor(
    private fb: FormBuilder,
    public activeModal: NgbActiveModal
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      password: ['1234', Validators.required],
      department: ['', Validators.required],
      image: ['']
    });
  }

  ngOnInit(): void {
    if (this.staffData) {
      this.form.patchValue(this.staffData);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const formData = this.form.value;
      this.activeModal.close(formData);
      this.form.reset();
    }
  }

  onCancel(): void {
    this.form.reset();
  }


onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.form.patchValue({
          image: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  }
}
