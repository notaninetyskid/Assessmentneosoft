import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-request',
  templateUrl: './add-request.component.html',
  styleUrls: ['./add-request.component.scss']
})
export class AddRequestComponent implements OnInit {

  constructor(
    private fb: FormBuilder,
    private activeModal: NgbActiveModal,
  ) { }

  form: FormGroup = new FormGroup({});

  ngOnInit() {
    this.form = this.fb.group({
      From_Date: ['', Validators.required],
      To_Date: ['', Validators.required],
      Reason: ['', Validators.required]
    })
  }

  submitRequest() {
    console.log(this.form.value);
    if (this.form.valid) {
      this.activeModal.close({...this.form.value, status: 'Pending'});
      this.form.reset();
    } else {
      this.form.markAllAsTouched();
    }
  }

}
