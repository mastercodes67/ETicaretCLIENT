import { Component, Inject } from '@angular/core';
import { BaseDialog } from '../base/base-dialog';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FileUploadComponent, FileUploadOptions } from 'src/app/services/common/fileupload/fileupload.component';

@Component({
  selector: 'app-select-product-image',
  templateUrl: './select-product-image.component.html',
  styleUrls: ['./select-product-image.component.css']
})
export class SelectProductImageComponent extends BaseDialog<SelectProductImageComponent> {

 constructor(dialogRef : MatDialogRef<SelectProductImageComponent>,
  @Inject(MAT_DIALOG_DATA) public data : SelectProductImageState | string,
 ) {
  super(dialogRef);
 }
   
   options : Partial<FileUploadOptions> = {
    accept : ".png , .jpg , .jpeg , .gif",
    action : "upload",
    controllers : "products",
    explanation : "Ürün resmini seçin veya buraya sürükleyin...",
    isAdminPage : true,
    //queryString : `id=${this.data}` 
 };
 
}
export enum SelectProductImageState{
  close
 }