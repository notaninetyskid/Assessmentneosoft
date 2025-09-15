import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { AddEditStaffModalComponent } from 'src/app/components/add-edit-staff-modal/add-edit-staff-modal.component';
import { DeleteWarnModalComponent } from 'src/app/components/delete-warn-modal/delete-warn-modal.component';
import { StaffInfoComponent } from 'src/app/components/staff-info/staff-info.component';
import { EmployeeService } from 'src/app/shared/services/employeeService';

@Component({
  selector: 'staff-management-table',
  templateUrl: './staff-management-table.component.html',
  styleUrls: ['./staff-management-table.component.scss']
})
export class StaffManagementComponent implements OnInit {

  searchedTerm: string = '';
  currentTab: string = '';
  page: number = 1;
  pageSize: number = 10;
  Employees: any = [];

  constructor(
    private employeeServcie: EmployeeService,
    private ngbModal: NgbModal,
    private toast: ToastrService
  ) { }


  ngOnInit(): void {
    this.getEmployees();
  }



  getEmployees() {
    const localEmployees = this.employeeServcie.getEmployeesFromLocalStorage();

    if (localEmployees.length > 0) {
      this.Employees = localEmployees;
    } else {
      this.employeeServcie.getEmployees().subscribe((res: any) => {
        this.Employees = res;
        this.employeeServcie.saveEmployeesToLocalStorage(res);
      });
    }
  }



  info(data: any) {
    const modalRef = this.ngbModal.open(StaffInfoComponent, { size: 'lg' });
    modalRef.componentInstance.employee = data;
  }

  delete(data: any) {

    const modalRef = this.ngbModal.open(DeleteWarnModalComponent, { size: 'md' });
    modalRef.componentInstance.itemType = 'Staff Member';

    modalRef.result.then((result) => {
      if (result === 'confirm') {
        this.Employees = this.Employees.filter((emp: any) => emp !== data);
        this.employeeServcie.saveEmployeesToLocalStorage(this.Employees);
        this.toast.success('Staff Member Deleted Successfully', 'Success');
      }

    })
  }


  addStaff() {
    const modalref = this.ngbModal.open(AddEditStaffModalComponent, { size: 'lg' });

    modalref.result.then((result) => {
      if (result) {
        let index = this.Employees.findIndex((item: any) => result.phone.trim() === item.phone.trim());
        console.log(this.Employees)
        console.log(result)
        console.log(index)
        if (index > -1) {
          this.toast.warning('Staff Member Already Exist!!', "Warning!!");
        } else {
          this.Employees.unshift(result);
          this.employeeServcie.saveEmployeesToLocalStorage(this.Employees);
          this.toast.success('Staff Member Added Successfully', 'Success');
        }
      }
    });

  }


  get filteredEmployees() {
    return this.Employees.filter((emp: any) => {
      const matchesTab = this.currentTab ? emp.department === this.currentTab : true;
      const matchesSearch = this.searchedTerm
        ? emp.name.toLowerCase().includes(this.searchedTerm.toLowerCase())
        : true;
      return matchesTab && matchesSearch;
    });
  }

  get paginatedEmployees() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredEmployees.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.filteredEmployees.length / this.pageSize);
  }

  changePage(newPage: number) {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.page = newPage;
    }
  }

}
