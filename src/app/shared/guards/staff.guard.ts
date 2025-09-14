import { Injectable } from "@angular/core";
import { Router } from "@angular/router";

@Injectable({ providedIn: 'root' }) export class StaffGuard {

    constructor(private router: Router) { }
    canActivate(): boolean {

        let role = localStorage.getItem('role');
        if (role === 'admin') {
            return true;
        } else {
            alert('Only Admins can access this page!!.');
            this.router.navigate(['/layout/dashboard']);
            return false;
        }
    }
}