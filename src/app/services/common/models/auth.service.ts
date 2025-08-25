import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Login_User, Login_User_Response } from 'src/app/contracts/login_user';
import { Observable, firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private httpClientService: HttpClientService) { }

  /**
   * Login method using Promise pattern (async/await)
   * @param loginUser - User credentials
   * @param successCallBack - Success callback function
   * @param errorCallBack - Error callback function
   * @returns Promise<Login_User_Response>
   */
  async login(loginUser: Login_User, successCallBack?: () => void, errorCallBack?: (errorMessage: string) => void): Promise<Login_User_Response> {
    try {
      const observable: Observable<any> = this.httpClientService.post({
        controllers: "auth",
        action: "login"
      }, loginUser);

      const result: Login_User_Response = await firstValueFrom(observable);
      
      if (result.success) {
        // Future JWT token storage will be implemented here
        // localStorage.setItem('accessToken', result.token);
        successCallBack?.();
      }
      
      return result;
    } catch (errorResponse: any) {
      const message = this.handleLoginError(errorResponse);
      errorCallBack?.(message);
      return { success: false, message };
    }
  }

  /**
   * Login method using Observable pattern (subscription)
   * @param loginUser - User credentials
   * @param successCallBack - Success callback function
   * @param errorCallBack - Error callback function
   */
  loginObservable(loginUser: Login_User, successCallBack?: (response: Login_User_Response) => void, errorCallBack?: (errorMessage: string) => void): void {
    this.httpClientService.post({
      controllers: "auth",
      action: "login"
    }, loginUser).subscribe({
      next: (result: any) => {
        const response: Login_User_Response = result;
        
        if (response.success) {
          // Future JWT token storage will be implemented here
          // localStorage.setItem('accessToken', response.token);
        }
        successCallBack?.(response);
      },
      error: (errorResponse: HttpErrorResponse) => {
        const message = this.handleLoginError(errorResponse);
        errorCallBack?.(message);
      }
    });
  }

  /**
   * Centralized error handling for login operations
   * @param errorResponse - HTTP error response
   * @returns Formatted error message
   */
  private handleLoginError(errorResponse: any): string {
    let message = 'An error occurred during login.';
    
    if (errorResponse instanceof HttpErrorResponse) {
      if (errorResponse.error && typeof errorResponse.error === 'object') {
        if (errorResponse.error.message) {
          message = errorResponse.error.message;
        } else if (Array.isArray(errorResponse.error)) {
          // Handle validation errors array format
          const _error: Array<{ key: string, value: Array<string> }> = errorResponse.error;
          message = '';
          _error.forEach((v) => {
            v.value.forEach((_v) => {
              message += `${_v}<br>`;
            });
          });
        }
      } else if (typeof errorResponse.error === 'string') {
        message = errorResponse.error;
      }
    }
    
    return message;
  }

  // Future JWT-related methods will be implemented here when needed:
  // logout(): void { }
  // isAuthenticated(): boolean { }
  // getToken(): string | null { }
}