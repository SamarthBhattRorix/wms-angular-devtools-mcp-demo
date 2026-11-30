import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { StockItem } from './stock-item';

@Injectable({ providedIn: 'root' })
export class StockService {
  private readonly http = inject(HttpClient);

  // Loads the fake stock data created by scripts/generate-stock.mjs
  getStock(): Observable<StockItem[]> {
    return this.http.get<StockItem[]>('/data/stock.json');
  }
}