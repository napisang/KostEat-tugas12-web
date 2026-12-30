// 1. Kalikan harga dengan jumlah porsi. Ongkir cukup ditambah sekali.
export function calculateTotal(keranjang, ongkir) {
  if (!Number.isInteger(ongkir) || ongkir < 0) {
    throw new RangeError("Ongkir tidak valid");
  }
  if (keranjang.length === 0) return 0;

  let subtotal = 0;
  for (let makanan of keranjang) {
    if (!Number.isInteger(makanan.qty) || makanan.qty < 1) {
      throw new RangeError("Jumlah porsi minimal satu");
    }
    if (!Number.isInteger(makanan.price) || makanan.price < 0) {
      throw new RangeError("Harga tidak valid");
    }
    subtotal += makanan.price * makanan.qty;
  }
  return subtotal + ongkir;
}

// 2. Harga satu porsi ditambah ongkir harus masuk budget.
export function filterByBudget(menu, budget) {
  if (!Number.isInteger(budget) || budget < 0) {
    throw new RangeError("Budget tidak valid");
  }
  let hasil = [];
  for (let makanan of menu) {
    let total = makanan.price + makanan.shipping;
    if (total <= budget) {
      hasil.push(makanan);
    }
  }
  return hasil;
}

// 3. Bagi ongkir. Contoh Rp5.000 untuk 3 orang menjadi 1667, 1667, 1666.
export function splitDeliveryFee(ongkir, orang) {
  if (!Number.isInteger(orang) || orang < 1 || orang > 50) {
    throw new RangeError("Jumlah orang harus 1 sampai 50");
  }
  if (!Number.isInteger(ongkir) || ongkir < 0) {
    throw new RangeError("Ongkir tidak valid");
  }
  let bagian = Math.floor(ongkir / orang);
  let sisa = ongkir % orang;
  let hasil = [];
  for (let i = 0; i < orang; i++) {
    if (i < sisa) {
      hasil.push(bagian + 1);
    } else {
      hasil.push(bagian);
    }
  }
  return hasil;
}
