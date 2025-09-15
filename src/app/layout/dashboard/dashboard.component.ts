import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/shared/services/employeeService';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor(private employeeServcie: EmployeeService) { }

  role: string = 'staff'
  Leaves: any = []

  Cards: any = []
  userData: any = JSON.parse(localStorage.getItem('userData') || '{}');

  ngOnInit(): void {


    this.role = localStorage.getItem('role') || 'staff';

    this.setCards()
  }


  setCards() {
    if (this.role === 'staff') {

      this.getLeaves();
    } else {

      this.getEmployees();

    }
  }


  Employees: any[] = []

  getEmployees() {
    const localEmployees = this.employeeServcie.getEmployeesFromLocalStorage();

    if (localEmployees.length > 0) {
      this.Employees = localEmployees;
      this.setEmployeeCards();
    } else {
      this.employeeServcie.getEmployees().subscribe((res: any) => {
        this.Employees = res;
        this.setEmployeeCards();
        this.employeeServcie.saveEmployeesToLocalStorage(res);
      });
    }
  }

  setEmployeeCards() {
    this.Cards = [
      {
        title: 'Teaching Staff',
        count: this.Employees.filter((emp: any) => emp.department === 'Teaching Staff')?.length,
      },
      {
        title: 'Cleaning Staff',
        count: this.Employees.filter((emp: any) => emp.department === 'Cleaning Staff')?.length,
      },
      {
        title: 'Operation Staff',
        count: this.Employees.filter((emp: any) => emp.department === 'Operation Staff')?.length,
      },
      {
        title: 'Management Staff',
        count: this.Employees.filter((emp: any) => emp.department === 'Management Staff')?.length,
      },
    ];
  }


  getLeaves() {
    const localLeaves = this.employeeServcie.getLeavesFromLocalStorage();

    if (localLeaves.length > 0) {
      this.Leaves = localLeaves.filter((leave: any) => leave.staff_info.username == JSON.parse(localStorage.getItem('userData') || '{}').username);
      this.setLeaveCards();
    } else {
      this.employeeServcie.getLeaves().subscribe((res: any) => {
        console.log(res)
        this.Leaves = res.filter((leave: any) => leave.staff_info.username == JSON.parse(localStorage.getItem('userData') || '{}').username);
        console.log(this.Leaves)
      
        this.setLeaveCards();
        this.employeeServcie.saveLeavesToLocalStorage(res);
      });
    }
  }

  setLeaveCards() {
    this.Cards = [
      {
        title: 'Total Leaves',
        count: this.Leaves.length,
      },
      {
        title: 'Approval Pending',
        count: this.Leaves.filter((leave: any) => leave.status === 'Pending')?.length,
      },
      {
        title: 'Leaves Approved',
        count: this.Leaves.filter((leave: any) => leave.status === 'Approved')?.length,
      },
      {
        title: 'Leaves Rejected',
        count: this.Leaves.filter((leave: any) => leave.status === 'Rejected')?.length,
      },
    ];
  }
}
