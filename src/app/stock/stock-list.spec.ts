import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { StockList } from './stock-list';
import { StockItem } from './stock-item';

describe('StockList', () => {
  it('low stock filter shows the same items as the Low stock card', async () => {
    TestBed.configureTestingModule({
      imports: [StockList],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(StockList);
    const items: StockItem[] = [
      // On hand is above reorder level, but available (60 - 20 = 40) is below it
      { sku: 'A', name: 'A', zone: 'A', bin: 'A-1', onHand: 60, allocated: 20, reorderLevel: 50 },
      { sku: 'B', name: 'B', zone: 'A', bin: 'A-2', onHand: 10, allocated: 0, reorderLevel: 50 },
      { sku: 'C', name: 'C', zone: 'A', bin: 'A-3', onHand: 200, allocated: 10, reorderLevel: 50 },
    ];
    TestBed.inject(HttpTestingController).expectOne('/data/stock.json').flush(items);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLInputElement>('.toggle input')!.click();
    await fixture.whenStable();

    expect(el.querySelector('.card.warning strong')?.textContent).toBe('2');
    expect(el.querySelectorAll('tbody .badge').length).toBe(2);
    expect(el.querySelectorAll('tbody .badge.ok').length).toBe(0);
  });
});
