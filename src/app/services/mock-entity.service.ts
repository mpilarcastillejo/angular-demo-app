// Complete mock service TypeScript code

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

// Mock data for demonstration purposes
const MOCK_DATA = [
  { id: 1, name: 'Entity One', description: 'Description for entity one', isActive: true },
  { id: 2, name: 'Entity Two', description: 'Description for entity two', isActive: false },
  { id: 3, name: 'Entity Three', description: 'Description for entity three', isActive: true },
  { id: 4, name: 'Entity Four', description: 'Description for entity four', isActive: false },
  { id: 5, name: 'Entity Five', description: 'Description for entity five', isActive: true }
];

@Injectable({
  providedIn: 'root'
})
export class EntityService {
  getAll(): Observable<any[]> {
    return of(MOCK_DATA).pipe(delay(300));
  }

  getById(id: number): Observable<any> {
    const entity = MOCK_DATA.find(entity => entity.id === id);
    return of(entity).pipe(delay(300));
  }

  create(entity: any): Observable<any> {
    const newEntity = { ...entity, id: MOCK_DATA.length + 1 };
    MOCK_DATA.push(newEntity);
    return of(newEntity).pipe(delay(300));
  }

  update(id: number, entity: any): Observable<any> {
    const index = MOCK_DATA.findIndex(e => e.id === id);
    if (index !== -1) {
      MOCK_DATA[index] = { ...entity, id };
      return of(MOCK_DATA[index]).pipe(delay(300));
    }
    return of(null).pipe(delay(300));
  }

  delete(id: number): Observable<any> {
    const index = MOCK_DATA.findIndex(e => e.id === id);
    if (index !== -1) {
      MOCK_DATA.splice(index, 1);
      return of({ success: true }).pipe(delay(300));
    }
    return of({ success: false }).pipe(delay(300));
  }
}
