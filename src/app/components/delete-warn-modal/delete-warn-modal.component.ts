import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-delete-warn-modal',
  templateUrl: './delete-warn-modal.component.html',
  styleUrls: ['./delete-warn-modal.component.scss']
})
export class DeleteWarnModalComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal) { }

  @Input() itemType: string = '';

  ngOnInit(): void {
  }

  delete() {
    this.activeModal.close('confirm');
  }

}
