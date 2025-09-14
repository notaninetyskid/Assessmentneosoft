import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard.component";
import { SharedModule } from "src/app/shared/shared.modules";
// import { TabInDashboardComponent } from './tab-in-dashboard/tab-in-dashboard.component';
// import { LeaesTableComponent } from './leaes-table/leaes-table.component';

const routes: Routes = [
    {
        path: '', component: DashboardComponent
    }
]

@NgModule({
    declarations: [
        DashboardComponent,
        // TabInDashboardComponent,
        // LeaesTableComponent
    ],

    imports: [
        SharedModule,
        RouterModule.forChild(routes)
    ],
    exports: [
        DashboardComponent
    ]
}) export class DashboardModule { }