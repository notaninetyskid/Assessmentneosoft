import { Injectable } from "@angular/core";
import { map, of } from "rxjs";
import { EmployeeService } from "./employeeService";

@Injectable({ providedIn: 'root' })
export class LoginService {


    constructor(private employeeservice: EmployeeService) { }

    login(data: any) {


        if (data.username === 'admin' && data.password === 'admin') {

            localStorage.setItem('token', 'testing');
            localStorage.setItem('role', 'admin');
            return of(true);
        } else {

            return this.employeeservice.getEmployees().pipe(
                map((res: any[]) => {
                    console.log(res)
                    const registeredUsers = JSON.parse(localStorage.getItem('employeesData') || '[]');
                    const allUsers = [...res, ...registeredUsers];
                    console.log(allUsers)
                    console.log(data)
                    
                    let user = allUsers.find(
                        (emp: any) => emp.username === data.username && emp.password === data.password
                    );
                    console.log(user);
                    if (user) {
                        localStorage.setItem('token', 'testing');
                        localStorage.setItem('role', 'staff');
                        localStorage.setItem('userData', JSON.stringify(user));
                        return true;
                    } else {
                        console.log('invalid credentials');
                        localStorage.removeItem('token');
                        localStorage.removeItem('role');
                        return false;
                    }

                })
            )
        }

    }

    register(data: any) {
        let employees = JSON.parse(localStorage.getItem('employeesData') || '[]');
        employees.push(data);
        localStorage.setItem('employeesData', JSON.stringify(employees));
        
        localStorage.setItem('token', 'testing');
        localStorage.setItem('role', 'staff');
        localStorage.setItem('userData', JSON.stringify(data));
        return of(true);
    }

}