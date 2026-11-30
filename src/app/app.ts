import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StockList } from "./stock/stock-list";

@Component({
  imports: [StockList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
