import { MatDialogRef } from "@angular/material/dialog";
import { DeleteDialogComponent } from "../delete-dialog/delete-dialog.component";

export class BaseDialog<DialogComponen> {
    constructor(public dialogRef : MatDialogRef<DialogComponen>) {}

    close() {
        this.dialogRef.close();
    }
}
