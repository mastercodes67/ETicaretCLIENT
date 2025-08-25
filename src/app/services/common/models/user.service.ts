import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Create_User } from 'src/app/contracts/users/create_users';
import { HttpClientService } from 'src/app/services/common/http-client.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpClientService : HttpClientService) { }

  create(user: Create_User): Observable<any> {
    const requestParams = {
      controllers: 'users',
      action: 'create'
    };
    return this.httpClientService.post(requestParams, user);
  }

}