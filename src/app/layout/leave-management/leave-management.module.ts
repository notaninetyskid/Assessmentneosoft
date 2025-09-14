import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LeaveManagementComponent } from "./leave-management.component";
import { SharedModule } from "src/app/shared/shared.modules";




const routes: Routes = [
    {
        path: '', component: LeaveManagementComponent
    }
]

@NgModule({
    declarations: [
        LeaveManagementComponent
    ],

    imports: [
        SharedModule,
        RouterModule.forChild(routes)
    ],

    exports: []
}) export class LeaveManagementModule { }