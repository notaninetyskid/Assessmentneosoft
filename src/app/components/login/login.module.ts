import { NgModule } from "@angular/core";
import { LoginComponent } from "./login.component";
import { SharedModule } from "src/app/shared/shared.modules";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
    {
        path: '', component: LoginComponent
    }
]

@NgModule({
    declarations: [LoginComponent],
    imports: [
        SharedModule,
        RouterModule.forChild(routes)
    ],
    exports: []
}) export class logInmodule { }