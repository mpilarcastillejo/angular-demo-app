// Complete TypeScript service code

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { PaginatedOrders } from '../models/order.model';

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
        catchError(error => {
          console.error('Error fetching orders:', error);
          return throwError(() => new Error('Failed to fetch orders'));
        })
      );
  }
}
