import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { AddRequestComponent } from 'src/app/components/add-request/add-request.component';
import { LeaveDetailsComponent } from 'src/app/components/leave-details/leave-details.component';
import { EmployeeService } from 'src/app/shared/services/employeeService';

@Component({
  selector: 'app-leave-management',
  templateUrl: './leave-management.component.html',
  styleUrls: ['./leave-management.component.scss']
})
export class LeaveManagementComponent implements OnInit {



  currentDepartment: string = 'All';
  currentTab: string = 'All';
  Leaves: any;
  searchedTerm: string = '';
  role: string = localStorage.getItem('role') || 'staff';
  constructor(
    private employeeServcie: EmployeeService,
    private ngbMOdal: NgbModal,
    private toast: ToastrService
  ) { }



  ngOnInit(): void {
    console.log(this.currentTab);
    this.getLeaves();
  }

  getLeaves() {

    this.employeeServcie.getLeaves().subscribe((res: any) => {

      console.log(res);
      this.Leaves = res;
      if (this.role === 'staff') {
        this.Leaves = this.Leaves.filter((leave: any) => leave.staff_info.username == JSON.parse(localStorage.getItem('userData') || '{}').username);

      }

    })

  }


  raiseRequest() {

    const modalref = this.ngbMOdal.open(AddRequestComponent, { size: 'md' });

    modalref.closed.subscribe((result) => {
      console.log(result)
      if (result) {

        this.Leaves = [result, ...this.Leaves];

        this.toast.success('Leave request raised successfully', 'Success');
      
      }
    })


  }

  toggleLeaveStatus(leave: any) {
    if (leave.status === 'Approved') {
      leave.status = 'Rejected';
    } else {
      leave.status = 'Approved';
    }

    this.toast.info('Leave status updated successfully', 'Success');

  }


  info(data: any) {

    const modalaRef = this.ngbMOdal.open(LeaveDetailsComponent, { size: 'md' });


    modalaRef.componentInstance.leave = data;

  }


}
