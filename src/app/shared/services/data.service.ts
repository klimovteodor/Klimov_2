import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  catchError,
  throwError,
  tap,
  switchMap,
  map,
  of,
} from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Gadget } from '../models/gadget.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly itemsSubject = new BehaviorSubject<Gadget[]>([]);
  readonly items$ = this.itemsSubject.asObservable();

  private allItemsCache: Gadget[] = [];

  constructor(private http: HttpClient) {}

  loadItems(): Observable<Gadget[]> {
    return this.http.get<Gadget[]>('/items').pipe(
      tap((items) => {
        this.allItemsCache = items;
        this.itemsSubject.next(items);
      }),
      catchError((err) => {
        console.error('loadItems error:', err);
        return throwError(() => new Error('Не вдалося завантажити список товарів.'));
      })
    );
  }

  getItemById(id: number): Observable<Gadget> {
    return this.http.get<Gadget>(`/items/${id}`).pipe(
      catchError((err) => {
        console.error('getItemById error:', err);
        return throwError(() => new Error('Не вдалося завантажити товар.'));
      })
    );
  }

  addItem(payload: Omit<Gadget, 'id'>): Observable<Gadget[]> {
    return this.http.post<Gadget>('/items', payload).pipe(
      switchMap(() => this.loadItems()),
      catchError((err) => {
        console.error('addItem error:', err);
        return throwError(() => new Error('Не вдалося додати товар.'));
      })
    );
  }


  searchItems(query: string): Observable<Gadget[]> {
    const q = query.trim().toLowerCase();

    if (!this.allItemsCache.length) {
      return this.loadItems().pipe(
        map(() => this.applyLocalFilter(q))
      );
    }

    const filtered = this.applyLocalFilter(q);
    this.itemsSubject.next(filtered);
    return of(filtered);
  }

  private applyLocalFilter(q: string): Gadget[] {
    if (!q) return this.allItemsCache;

    return this.allItemsCache.filter((x) =>
      x.name.toLowerCase().includes(q) || x.brand.toLowerCase().includes(q)
    );
  }
}
