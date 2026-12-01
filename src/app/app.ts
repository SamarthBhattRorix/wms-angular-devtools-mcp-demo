import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StockList } from "./stock/stock-list";
import { WarehouseInfo } from './warehouse/warehouse-info';

@Component({
  imports: [StockList, WarehouseInfo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
