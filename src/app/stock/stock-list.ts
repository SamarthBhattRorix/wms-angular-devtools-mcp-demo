import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { StockItem } from './stock-item';
import { StockService } from './stock.service';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css',
})
export class StockList {
  private readonly stockService = inject(StockService);

  // All stock items, loaded once from /data/stock.json
  protected readonly items = toSignal(this.stockService.getStock(), { initialValue: [] });

  // What the user typed in the search box
  protected readonly search = signal('');

  // Whether to show only low stock items
  protected readonly lowStockOnly = signal(false);

  // Items that match the search (by SKU, name or bin) and the low stock filter
  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    let result = this.items();
    if (this.lowStockOnly()) {
      result = result.filter((item) => item.onHand - item.allocated < item.reorderLevel);
    }
    if (!term) {
      return result;
    }
    return result.filter(
      (item) =>
        item.sku.toLowerCase().includes(term) ||
        item.name.toLowerCase().includes(term) ||
        item.bin.toLowerCase().includes(term),
    );
  });

  // All matching items are shown on screen
  protected readonly visible = computed(() => this.filtered());

  // Items where available stock is below the reorder level
  protected readonly lowStockCount = computed(
    () => this.items().filter((item) => item.onHand - item.allocated < item.reorderLevel).length,
  );

  // Share of this item's stock within its zone, as a percentage
  protected zoneShare(item: StockItem): number {
    const zoneTotal = this.items()
      .filter((i) => i.zone === item.zone)
      .reduce((sum, i) => sum + i.onHand, 0);
    return Math.round((item.onHand / zoneTotal) * 10000) / 100;
  }

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected onLowStockToggle(event: Event): void {
    this.lowStockOnly.set((event.target as HTMLInputElement).checked);
  }
}