import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef, MatDialogConfig } from '@angular/material/dialog';
import { ComponentType } from '@angular/cdk/portal';

export interface DialogConfig {
  componentType: ComponentType<any>;
  data?: any;
  afterClosed?: () => void;
  width?: string;
  height?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  constructor(private dialog: MatDialog) {}

  openDialog(config: DialogConfig): MatDialogRef<any> {
    const dialogConfig: MatDialogConfig = {
      width: config.width || '250px',
      height: config.height,
      data: config.data
    };

    const dialogRef = this.dialog.open(config.componentType, dialogConfig);

    if (config.afterClosed) {
      dialogRef.afterClosed().subscribe(() => {
        config.afterClosed!();
      });
    }

    return dialogRef;
  }
}
