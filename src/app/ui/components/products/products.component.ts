import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { List_Product, PaginatedList_Product } from 'src/app/contracts/list_product';
import { ProductService } from 'src/app/services/common/models/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent extends BaseComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['name', 'price', 'stock'];
  dataSource: MatTableDataSource<List_Product> = new MatTableDataSource<List_Product>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // Pagination properties
  totalCount: number = 0;
  pageSize: number = 10;
  pageSizeOptions: number[] = [5, 10, 25, 50];
  currentPageIndex: number = 0;

  constructor(
    spinner: NgxSpinnerService,
    private productService: ProductService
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
        () => this.showSpinner(SpinnerType.BallAtom),
        errorMessage => {
          this.showSpinner(SpinnerType.BallAtom);
          console.error('Ürünler getirilirken hata:', errorMessage);
        }
      );

      this.dataSource = new MatTableDataSource<List_Product>(paginatedProducts.items);
      this.totalCount = paginatedProducts.totalCount;
      this.dataSource.paginator = this.paginator;
    } catch (error) {
      this.showSpinner(SpinnerType.BallAtom);
      console.error('Ürünler getirilirken bir hata oluştu:', error);
    }
  }

  onPageChange(event: PageEvent): void {
    this.currentPageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getProducts();
  }
}
