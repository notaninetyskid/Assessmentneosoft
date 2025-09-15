import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TruncatePipe } from "./pipes/truncate.pipe";
import { filterPipeLeaves } from "./pipes/filterPipeforleaves";
import { StaffInfoComponent } from "../components/staff-info/staff-info.component";
import { DeleteWarnModalComponent } from "../components/delete-warn-modal/delete-warn-modal.component";
import { LeaveDetailsComponent } from "../components/leave-details/leave-details.component";
import { AddRequestComponent } from "../components/add-request/add-request.component";

const imports = [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,


]


@NgModule({
    declarations: [
        TruncatePipe,
        StaffInfoComponent,
        filterPipeLeaves,
        LeaveDetailsComponent,
        DeleteWarnModalComponent,
        AddRequestComponent

    ],
    imports: [

        ...imports

    ],
    exports: [

        ...imports,
        TruncatePipe,
        filterPipeLeaves

    ]
}) export class SharedModule { }