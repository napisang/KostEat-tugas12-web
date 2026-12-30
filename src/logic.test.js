import { describe, it, expect } from "vitest";
import { calculateTotal, filterByBudget, splitDeliveryFee } from "./logic";

describe("calculateTotal", () => {
  it("menghitung ongkir sekali untuk beberapa menu", () => {
    const items = [
      { price: 15000, qty: 2 },
      { price: 5000, qty: 1 },
    ];
    const total = calculateTotal(items, 3000);
    expect(total).toBe(38000);
  });
  it("keranjang kosong bebas biaya", () => {
    const items = [];
    const total = calculateTotal(items, 3000);
    expect(total).toBe(0);
  });
  it("menolak jumlah nol", () => {
    const items = [{ price: 15000, qty: 0 }];
    const run = () => calculateTotal(items, 1000);
    expect(run).toThrow(RangeError);
  });
});
describe("filterByBudget", () => {
  it("menyaring berdasarkan harga termasuk ongkir", () => {
    const menu = [
      { price: 10000, shipping: 6000 },
      { price: 12000, shipping: 1000 },
    ];
    const result = filterByBudget(menu, 15000);
    expect(result).toEqual([menu[1]]);
  });
  it("menerima harga tepat di batas", () => {
    const menu = [{ price: 15000, shipping: 5000 }];
    const result = filterByBudget(menu, 20000);
    expect(result).toEqual(menu);
  });
  it("menolak anggaran negatif", () => {
    const budget = -1;
    const run = () => filterByBudget([], budget);
    expect(run).toThrow(RangeError);
  });
});
describe("splitDeliveryFee", () => {
  it("membagi rata untuk tiga orang", () => {
    const fee = 6000;
    const shares = splitDeliveryFee(fee, 3);
    expect(shares).toEqual([2000, 2000, 2000]);
  });
  it("mendistribusikan sisa tanpa kehilangan rupiah", () => {
    const fee = 5000;
    const shares = splitDeliveryFee(fee, 3);
    expect(shares).toEqual([1667, 1667, 1666]);
  });
  it("menolak pembagian dengan nol", () => {
    const count = 0;
    const run = () => splitDeliveryFee(3000, count);
    expect(run).toThrow(RangeError);
  });
});
