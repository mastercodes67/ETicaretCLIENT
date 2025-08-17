import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { List_Product, PaginatedList_Product } from 'src/app/contracts/list_product';
import { SelectProductImageComponent } from 'src/app/dialogs/select-product-image/select-product-image.component';
import { AlertifyService, MessageType, Position } from 'src/app/services/admin/alertify.service';
import { DialogService } from 'src/app/services/common/dialog.service';
import { ProductService } from 'src/app/services/common/models/product.service';

declare var $ : any;

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent extends BaseComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['name', 'price', 'stock', 'createdDate', 'updatedDate','photos','edit','delete'];
  dataSource: MatTableDataSource<List_Product> = new MatTableDataSource<List_Product>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // Pagination properties
  totalCount: number = 0;
  pageSize: number = 10;
  pageSizeOptions: number[] = [5, 10, 25, 50];
  currentPageIndex: number = 0;

  constructor(
    spinner: NgxSpinnerService,
    private productService: ProductService,
    private alertifyService: AlertifyService,
    private dialogService: DialogService
  ) {
    super(spinner);
  }

  async ngOnInit(): Promise<void> {
    await this.getProducts();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  async getProducts(): Promise<void> {
    this.showSpinner(SpinnerType.BallAtom);

    try {
      const paginatedProducts: PaginatedList_Product = await this.productService.readWithPagination(
        this.currentPageIndex,
        this.pageSize,
        () => this.hideSpinner(SpinnerType.BallAtom),
        errorMessage => {
          this.hideSpinner(SpinnerType.BallAtom);
          this.alertifyService.message(errorMessage, {
            dismissOthers: true,
            messageType: MessageType.Error,
            position: Position.TopRight
          });
        }
      );

      this.dataSource = new MatTableDataSource<List_Product>(paginatedProducts.items);
      this.totalCount = paginatedProducts.totalCount;
      this.dataSource.paginator = this.paginator;
    } catch (error) {
      this.hideSpinner(SpinnerType.BallAtom);
      this.alertifyService.message('Ürünler getirilirken bir hata oluştu.', {
        dismissOthers: true,
        messageType: MessageType.Error,
        position: Position.TopRight
      });
    }
  }


  // Yeni ürün eklendiğinde çağrılacak metod
  async refreshProducts(): Promise<void> {
    // İlk sayfaya dön
    this.currentPageIndex = 0;
    
    // Paginator'ı da sıfırla
    if (this.paginator) {
      this.paginator.firstPage();
    }
    
    // Ürünleri yeniden yükle
    await this.getProducts();
  }

  addProductImages(id : string){
    this.dialogService.openDialog({
        componentType : SelectProductImageComponent,
        data : id, //açılacak ürün üzerine hangisi oldğunu id üzerninde karar vericez
        width : "1400px"
    });
  }

  onPageChange(event: PageEvent): void {
    this.currentPageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getProducts();
  }

  //delete(id,event){
  //const img : HTMLImageElement = event.srcElement;
  //$(img.parentElement.parentElement).fadeOut(2000);
  //}

  hideSpinner(spinnerType: SpinnerType): void {
    this.showSpinner(spinnerType);
  }
}
