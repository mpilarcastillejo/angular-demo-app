// Complete TypeScript service code

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, delay } from 'rxjs/operators';

// Mock data for demonstration purposes
const MOCK_DATA = [
  // Add mock data here
];

@Injectable({
  providedIn: 'root'
})
export class EntityService {
  private apiUrl = 'https://api.example.com/entities'; // Replace with actual API URL

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return of(MOCK_DATA).pipe(delay(300));
  }

  getById(id: number): Observable<any> {
    return of(MOCK_DATA.find(entity => entity.id === id)).pipe(delay(300));
  }

  create(entity: any): Observable<any> {
    return of(entity).pipe(delay(300));
  }

  update(id: number, entity: any): Observable<any> {
    return of({ ...entity, id }).pipe(delay(300));
  }

  delete(id: number): Observable<any> {
    return of({ success: true }).pipe(delay(300));
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}
