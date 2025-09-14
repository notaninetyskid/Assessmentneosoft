import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SharedModule } from "src/app/shared/shared.modules";
import { StaffManagementComponent } from "./staff-management-table.component";

const routes: Routes = [
    {
        path: '', component: StaffManagementComponent
    }
]

@NgModule({
    declarations: [StaffManagementComponent],
    imports: [
        SharedModule,
        RouterModule.forChild(routes)
    ],
    exports: [],

}) export class StaffManagementModule { }