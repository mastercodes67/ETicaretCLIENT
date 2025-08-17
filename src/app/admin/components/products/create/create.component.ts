import { Component, EventEmitter, OnInit, Output, ViewChild, ElementRef } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { Create_Product } from 'src/app/contracts/create_product';
import { AlertifyService, MessageType, Position } from 'src/app/services/admin/alertify.service';
import { FileUploadOptions } from 'src/app/services/common/fileupload/fileupload.component';
import { ProductService } from 'src/app/services/common/models/product.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent extends BaseComponent implements OnInit {
  @Output() createdProduct: EventEmitter<Create_Product> = new EventEmitter();
  @Output() fileUploadOptions : Partial<FileUploadOptions> = {
    action : "upload",
    controllers : "products",
    explanation : "Resimleri sürükle veya seç",
    isAdminPage : true,
    //accept : ""
  };
  constructor(
    spinner: NgxSpinnerService,
    private productService: ProductService,
    private alertify: AlertifyService
  ) {
    super(spinner);
  }

  ngOnInit(): void {}

  create(name: HTMLInputElement, stock: HTMLInputElement, price: HTMLInputElement): void {
    this.showSpinner(SpinnerType.BallAtom);

    const create_product: Create_Product = new Create_Product();
    create_product.name = name.value;
    create_product.stock = parseInt(stock.value);
    create_product.price = parseFloat(price.value);

    this.productService.create(create_product, () => {
      this.hideSpinner(SpinnerType.BallAtom);
      this.alertify.message("Ürün başarıyla eklenmiştir!", {
        dismissOthers: true,
        position: Position.TopRight,
        messageType: MessageType.Success
      });
      
      // Formu temizle
      this.clearForm(name, stock, price);
      
      // Parent component'e bildir
      this.createdProduct.emit(create_product);
    }, errorMessage => {
      this.hideSpinner(SpinnerType.BallAtom);
      this.alertify.message(errorMessage, {
        dismissOthers: true,
        messageType: MessageType.Error,
        position: Position.TopRight
      });
    });
  }

  // Form temizleme metodu
  private clearForm(name: HTMLInputElement, stock: HTMLInputElement, price: HTMLInputElement): void {
    name.value = '';
    stock.value = '0';
    price.value = '0';
  }

  hideSpinner(spinnerType: SpinnerType): void {
    this.showSpinner(spinnerType);
  }
}
