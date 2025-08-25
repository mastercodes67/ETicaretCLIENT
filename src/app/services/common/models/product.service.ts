import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { Create_Product } from 'src/app/contracts/create_product';
import { List_Product, PaginatedList_Product } from 'src/app/contracts/list_product';
import { List_Product_Image } from 'src/app/contracts/list_product_image';
import { HttpClientService } from 'src/app/services/common/http-client.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClientService: HttpClientService) { }

  create(product: Create_Product, successCallBack?: any, errorCallBack?: (erorMessage : string )=> void) {
    this.httpClientService.post({
      controllers: "products"
    }, product).subscribe(
      (result) => {
        successCallBack();
      },
      (errorResponse: HttpErrorResponse) => {
        const _error: Array<{ key: string, value: Array<string> }> = errorResponse.error;
        let message = '';
        _error.forEach((v, index) => {
          v.value.forEach((_v, _index) => {
            message += `${_v}<br>`;
          });
        });
        errorCallBack(message);
      }
    );
  }

  async read(successCallBack : () => void,errorCallBack?: (errorMessage : string) => void) : Promise<List_Product[]>{
    const promiseData : Promise<List_Product[]> = this.httpClientService.get<List_Product[]>({
      controllers : "products"
    }).toPromise();

    promiseData.then(d => successCallBack)
    .catch((errorResponse : HttpErrorResponse) => errorCallBack(errorResponse.message))

    return await promiseData;
  }

  async readWithPagination(pageIndex: number = 0, pageSize: number = 10, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void): Promise<PaginatedList_Product> {
    const promiseData: Promise<PaginatedList_Product> = this.httpClientService.get<PaginatedList_Product>({
      controllers: "products",
      queryString: {
        pageIndex: pageIndex.toString(),
        pageSize: pageSize.toString()
      }
    }).toPromise();

    promiseData.then(d => successCallBack)
    .catch((errorResponse: HttpErrorResponse) => errorCallBack(errorResponse.message))

    return await promiseData;
  }

 async delete(id:string){
    const deleteObservable : Observable<any> = this.httpClientService.delete<any>({
      controllers : "products"
    },id);
    await firstValueFrom(deleteObservable);
  }
  async readImages(id: string) : Promise<List_Product_Image[]>{
    const getObservable : Observable<List_Product_Image[]> = this.httpClientService.get<List_Product_Image[]>({
        action : "getproductimages",
        controllers : "products"
         
      },id)
      return await firstValueFrom(getObservable)
  }

  async deleteImage(productId: string, imageId: string): Promise<void> {
    const deleteObservable: Observable<any> = this.httpClientService.delete<any>({
      controllers: 'products',
      action: 'deleteProductImage'
    }, `${productId}/${imageId}`);
    await firstValueFrom(deleteObservable);
  }
}
