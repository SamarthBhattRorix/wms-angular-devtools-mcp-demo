// Creates fake warehouse stock data for the demo. No real data.
import { mkdirSync, writeFileSync } from 'node:fs';

const COUNT = 10000;
const zones = ['A', 'B', 'C', 'D'];
const products = ['Carton Box', 'Packing Tape', 'Shrink Wrap', 'Pallet Label', 'Bubble Wrap', 'Stretch Film', 'Zip Bag', 'Foam Sheet'];
const sizes = ['Small', 'Medium', 'Large'];

// Seeded random numbers, so everyone who runs this gets the same data
let seed = 42;
function random() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}
function pick(list) {
  return list[Math.floor(random() * list.length)];
}

const items = [];
for (let i = 1; i <= COUNT; i++) {
  const zone = pick(zones);
  const aisle = String(Math.floor(random() * 40) + 1).padStart(2, '0');
  const level = Math.floor(random() * 5) + 1;
  const onHand = Math.floor(random() * 500);
  // Allocated can never be more than what is on hand
  const allocated = Math.floor(random() * Math.min(onHand, 100));
  items.push({
    sku: `SKU-${String(i).padStart(5, '0')}`,
    name: `${pick(products)} ${pick(sizes)}`,
    zone,
    bin: `${zone}-${aisle}-${level}`,
    onHand,
    allocated,
    reorderLevel: 50,
  });
}

mkdirSync('public/data', { recursive: true });
writeFileSync('public/data/stock.json', JSON.stringify(items, null, 2));
console.log(`Created public/data/stock.json with ${items.length} items`);