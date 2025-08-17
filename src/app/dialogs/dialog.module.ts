import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeleteDialogComponent } from './delete-dialog/delete-dialog.component';
import { FileUploadDialogComponent } from './file-upload-dialog/file-upload-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { SelectProductImageComponent } from './select-product-image/select-product-image.component';
import { FileUploadModule } from "src/app/services/common/fileupload/fileupload.module";

@NgModule({
  declarations: [
    DeleteDialogComponent,
    FileUploadDialogComponent,
    SelectProductImageComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    FileUploadModule
],
  exports: [
    DeleteDialogComponent,
    FileUploadDialogComponent,
    SelectProductImageComponent,
    MatDialogModule,
    MatButtonModule
  ]
})
export class DialogModule { }
