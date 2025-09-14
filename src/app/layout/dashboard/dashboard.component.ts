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


  Employees = []

  getEmployees() {

    this.employeeServcie.getEmployees().subscribe((res: any) => {
      console.log(res);
      this.Employees = res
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
      ]
    })

  }


  getLeaves() {
    this.employeeServcie.getLeaves().subscribe((res: any) => {
      console.log(res);
      // this.Leaves = res
      this.Leaves = res.filter((leave: any) => leave.staff_info.username == JSON.parse(localStorage.getItem('userData') || '{}').username);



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
      ]
    })

  }
}
