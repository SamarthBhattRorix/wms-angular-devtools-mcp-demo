import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Warehouse } from './warehouse';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  private readonly http = inject(HttpClient);

  // Loads basic details about the warehouse shown in the header
  getWarehouse(): Observable<Warehouse> {
    return this.http.get<Warehouse>('/data/warehouses.json');
  }
}