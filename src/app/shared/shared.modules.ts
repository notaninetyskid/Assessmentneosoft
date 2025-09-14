import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { FilterPipe } from "./pipes/filterPipe";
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
        FilterPipe,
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
        FilterPipe,
        TruncatePipe,
        filterPipeLeaves

    ]
}) export class SharedModule { }