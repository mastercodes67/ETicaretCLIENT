import { Component, OnInit, ViewChild } from "@angular/core";
import { HttpClientService } from "src/app/servces/common/http-client.service"; // servces -> services olmalı!
import { ToastrService } from 'ngx-toastr';
import { CreateComponent } from "./create/create.component";
import { Create_Product } from "src/app/contracts/create_product";
import { ListComponent } from "./list/list.component";

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  constructor(
    private httpClientService: HttpClientService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    
  }
  
  @ViewChild(ListComponent) listcomponents : ListComponent
  
  createdProduct(create_product : Create_Product){
    // Yeni ürün eklendiğinde listeyi yenile ve ilk sayfaya dön
    this.listcomponents.refreshProducts();
  }
}
