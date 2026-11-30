// The shape of one stock item in public/data/stock.json
export interface StockItem {
  sku: string;
  name: string;
  zone: string;
  bin: string;
  onHand: number;
  allocated: number;
  reorderLevel: number;
}