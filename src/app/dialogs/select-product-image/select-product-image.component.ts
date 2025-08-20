import { Component, Inject, OnInit } from '@angular/core';
import { BaseDialog } from '../base/base-dialog';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FileUploadComponent, FileUploadOptions } from 'src/app/services/common/fileupload/fileupload.component';
import { ProductService } from 'src/app/services/common/models/product.service';
import { List_Product } from 'src/app/contracts/list_product';
import { List_Product_Image } from 'src/app/contracts/list_product_image';
import { DialogService } from 'src/app/services/common/dialog.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';
import { AlertifyService, MessageType, Position } from 'src/app/services/admin/alertify.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from 'src/app/base/base.component';

@Component({
  selector: 'app-select-product-image',
  templateUrl: './select-product-image.component.html',
  styleUrls: ['./select-product-image.component.css']
})
export class SelectProductImageComponent extends BaseDialog<SelectProductImageComponent> implements OnInit {

 constructor(dialogRef : MatDialogRef<SelectProductImageComponent>,
  @Inject(MAT_DIALOG_DATA) public data : SelectProductImageState | string,
  private productService : ProductService,
  private dialogService: DialogService,
  private alertifyService: AlertifyService,
  private spinner: NgxSpinnerService
 ) {
  super(dialogRef);
 }
 images : List_Product_Image[];
  async ngOnInit() {
    this.images = await this.productService.readImages(this.data as string)
  }
   
   options : Partial<FileUploadOptions> = {
    accept : ".png , .jpg , .jpeg , .gif",
    action : "upload",
    controllers : "products",
    explanation : "Ürün resmini seçin veya buraya sürükleyin...",
    isAdminPage : true,
    queryString : { id: this.data as string }
 };
 
  async reloadImages() {
    this.images = await this.productService.readImages(this.data as string)
  }
 
  async deleteImage(imageId: string): Promise<void> {
    const dialogRef = this.dialogService.openDialog({
      componentType: DeleteDialogComponent,
      data: { message: 'Bu resmi silmek istediğinize emin misiniz?' },
      width: '300px'
    });
 
    dialogRef.afterClosed().subscribe(async (result: boolean) => {
      if (!result) return;
      this.spinner.show(SpinnerType.BallAtom);
      try {
        await this.productService.deleteImage(this.data as string, imageId);
        await this.reloadImages();
        this.alertifyService.message('Resim silindi.', {
          dismissOthers: true,
          messageType: MessageType.Success,
          position: Position.TopRight
        });
      } catch {
        this.alertifyService.message('Resim silinirken bir hata oluştu.', {
          dismissOthers: true,
          messageType: MessageType.Error,
          position: Position.TopRight
        });
      } finally {
        this.spinner.hide(SpinnerType.BallAtom);
      }
    });
  }
 
}
export enum SelectProductImageState{
  close
 }