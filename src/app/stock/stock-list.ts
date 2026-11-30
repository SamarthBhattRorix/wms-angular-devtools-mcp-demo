import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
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

  // Items that match the search (by SKU, name or bin)
  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    if (!term) {
      return this.items();
    }
    return this.items().filter(
      (item) =>
        item.sku.toLowerCase().includes(term) ||
        item.name.toLowerCase().includes(term) ||
        item.bin.toLowerCase().includes(term),
    );
  });

  // Only the first 100 matches are shown on screen
  protected readonly visible = computed(() => this.filtered().slice(0, 100));

  // Items where available stock is below the reorder level
  protected readonly lowStockCount = computed(
    () => this.items().filter((item) => item.onHand - item.allocated < item.reorderLevel).length,
  );

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }
}