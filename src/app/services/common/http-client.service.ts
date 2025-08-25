import { Inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpClientService {
  constructor(private httpClient: HttpClient, @Inject('baseUrl') private baseUrl: string) {}

  private url(requestParameters: Partial<RequestParameters>): string {
    const baseUrl = requestParameters.baseUrl || this.baseUrl;
    const controller = requestParameters.controllers;
    const action = requestParameters.action;

    let url = `${baseUrl}/api/${controller}`;
    if (action) {
      url += `/${action}`;
    }
    return url;
  }

  private handleError(error: any): Observable<never> {
    console.error('HTTP Error:', error);
    return throwError(() => error);
  }

  get<T>(requestParameters: Partial<RequestParameters>, id?: string): Observable<T> {
    let url: string = '';
    if (requestParameters.fullendpoint) {
      url = requestParameters.fullendpoint;
    } else {
      url = `${this.url(requestParameters)}${id ? `/${id}` : ''}`;
    }
    
    let params = new HttpParams();
    if (requestParameters.queryString) {
      Object.keys(requestParameters.queryString).forEach(key => {
        params = params.set(key, requestParameters.queryString[key]);
      });
    }
    
    return this.httpClient.get<T>(url, { 
      headers: requestParameters.headers,
      params: params
    }).pipe(
      catchError(this.handleError)
    );
  }

  post<T>(requestParameters: Partial<RequestParameters>, body: T): Observable<T> {
    let url: string = '';
    if (requestParameters.fullendpoint) {
      url = requestParameters.fullendpoint;
    } else {
      url = this.url(requestParameters);
    }

    const headers = requestParameters.headers || new HttpHeaders();
    const finalHeaders = headers.set('Content-Type', 'application/json');

    return this.httpClient.post<T>(url, body, { headers: finalHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  put<T>(requestParameters: Partial<RequestParameters>, body: T): Observable<T> {
    const url = this.url(requestParameters);
    const headers = requestParameters.headers || new HttpHeaders();
    return this.httpClient.put<T>(url, body, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  delete<T>(requestParameters: Partial<RequestParameters>, id: string): Observable<T> {
    const url = `${this.url(requestParameters)}/${id}`;
    return this.httpClient.delete<T>(url, { headers: requestParameters.headers }).pipe(
      catchError(this.handleError)
    );
  }
}

export class RequestParameters {
  controllers?: string;
  action?: string;
  headers?: HttpHeaders;
  baseUrl?: string;
  fullendpoint?: string;
  queryString?: { [key: string]: string };
}