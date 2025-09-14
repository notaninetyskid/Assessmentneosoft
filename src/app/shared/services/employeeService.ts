import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, BehaviorSubject } from "rxjs";
import { map } from "rxjs/operators";

export interface StaffMember {
    name: string;
    username: string;
    email: string;
    phone: string;
    department: string;
    image: string;
}

@Injectable({ providedIn: 'root' }) 
export class EmployeeService {
    private employeesSubject = new BehaviorSubject<StaffMember[]>([]);
    public employees$ = this.employeesSubject.asObservable();

    constructor(private http: HttpClient) {
    }

    getEmployees(): Observable<StaffMember[]> {
        return this.http.get<StaffMember[]>('assets/storage/employees.json');
    }


    getLeaves() {
        return this.http.get('assets/storage/Leaves.json');
    }
}