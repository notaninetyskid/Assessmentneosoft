import { Injectable } from "@angular/core";
import { map, of } from "rxjs";
import { EmployeeService } from "./employeeService";

@Injectable({ providedIn: 'root' })
export class LoginService {


    constructor(private employeeservice: EmployeeService) { }

    login(data: any) {


        if (data.userName === 'admin' && data.password === 'admin') {

            localStorage.setItem('token', 'testing');
            localStorage.setItem('role', 'admin');
            return of(true);
        } else {

            return this.employeeservice.getEmployees().pipe(
                map((res: any[]) => {
                    let user = res.find(
                        (emp: any) => emp.username === data.userName && emp.password === data.password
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
        // return of(true);

    }

    register(data: any) {

        localStorage.setItem('token', 'testing');
        return of(true);


    }

}