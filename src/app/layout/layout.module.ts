import { NgModule } from "@angular/core";
import { LayoutComponent } from "./layout.component";
import { RouterModule, Routes } from "@angular/router";
import { HeaderComponent } from "../components/header/header.component";
import { SharedModule } from "../shared/shared.modules";
import { SidebarComponent } from './sidebar/sidebar.component';
import { CommonModule } from "@angular/common";
import { StaffGuard } from "../shared/guards/staff.guard";

const routes: Routes = [
    {
        path: '', component: LayoutComponent, children: [
            {
                path: 'dashboard', loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
            },
            {
                path: 'staff-management', loadChildren: () => import('./staff-management-table/staff-management-table.module').then(m => m.StaffManagementModule),
                canActivate: [StaffGuard]
            },
            {
                path: 'leave-management', loadChildren: () => import('./leave-management/leave-management.module').then(m => m.LeaveManagementModule)
            },
            {
                path: '', redirectTo: 'dashboard', pathMatch: 'full'
            }
        ]
    },

]


@NgModule({
    declarations: [
        LayoutComponent,
        HeaderComponent,
        SidebarComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(routes)
    ],
    exports: []
}) export class LayoutModule { }