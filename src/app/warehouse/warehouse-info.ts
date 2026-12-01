import { Component, OnInit, inject, signal } from '@angular/core';
import { Warehouse } from './warehouse';
import { WarehouseService } from './warehouse.service';

@Component({
  selector: 'app-warehouse-info',
  templateUrl: './warehouse-info.html',
  styleUrl: './warehouse-info.css',
})
export class WarehouseInfo implements OnInit {
  private readonly warehouseService = inject(WarehouseService);

  protected readonly warehouse = signal<Warehouse | null>(null);

  ngOnInit(): void {
    this.warehouseService.getWarehouse().subscribe((data) => this.warehouse.set(data));
  }
}