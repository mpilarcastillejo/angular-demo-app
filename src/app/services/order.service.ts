// Complete TypeScript service code

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Order, PaginatedOrders } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly apiUrl = '/api/v1/orders';

  constructor(private http: HttpClient) {}

  getAll(page: number = 1, size: number = 10): Observable<PaginatedOrders> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<PaginatedOrders>(this.apiUrl, { params })
      .pipe(
        catchError(this.handleError<PaginatedOrders>('getAll', {
          orders: [],
          currentPage: 0,
          totalPages: 0,
          pageSize: 0,
          totalItems: 0
        }))
      );
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}
