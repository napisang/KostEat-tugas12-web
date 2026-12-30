export const areas = ["PGA", "Sukabirus", "Gate 3", "Sukapura", "Bojongsoang"];
// Biaya simulasi dari tiap warung ke lokasi pembeli.
const warung = [
  {
    nama: "SudiMampir",
    area: "Sukabirus",
    alamat: "Jl. Sukabirus No. E07",
    ongkir: {
      PGA: 4000,
      Sukabirus: 2000,
      "Gate 3": 3000,
      Sukapura: 4000,
      Bojongsoang: 6000,
    },
  },
  {
    nama: "Bareh Solok",
    area: "PGA",
    alamat: "Gg. PGA No. 50, Lengkong",
    ongkir: {
      PGA: 2000,
      Sukabirus: 4000,
      "Gate 3": 3000,
      Sukapura: 4000,
      Bojongsoang: 3000,
    },
  },
  {
    nama: "Ketoprak Opor Ayam",
    area: "Gate 3",
    alamat: "Jl. Telekomunikasi, Gate 3",
    ongkir: {
      PGA: 3000,
      Sukabirus: 3000,
      "Gate 3": 2000,
      Sukapura: 2000,
      Bojongsoang: 5000,
    },
  },
  {
    nama: "Berkah STT Telkom",
    area: "Sukabirus",
    alamat: "Jl. Sukabirus No. 72",
    ongkir: {
      PGA: 4000,
      Sukabirus: 2000,
      "Gate 3": 3000,
      Sukapura: 4000,
      Bojongsoang: 6000,
    },
  },
  {
    nama: "Waroeng Fahri",
    area: "Sukabirus",
    alamat: "Jl. Sukabirus dekat SMP Garuda",
    ongkir: {
      PGA: 4000,
      Sukabirus: 2000,
      "Gate 3": 3000,
      Sukapura: 4000,
      Bojongsoang: 6000,
    },
  },
  {
    nama: "Bungong Jeumpa",
    area: "Sukabirus",
    alamat: "Kawasan Sukabirus",
    ongkir: {
      PGA: 4000,
      Sukabirus: 2000,
      "Gate 3": 3000,
      Sukapura: 4000,
      Bojongsoang: 6000,
    },
  },
  {
    nama: "Pecel Lele Edun",
    area: "Sukapura",
    alamat: "Jl. Citeureup Sukapura No. 118",
    ongkir: {
      PGA: 5000,
      Sukabirus: 4000,
      "Gate 3": 3000,
      Sukapura: 2000,
      Bojongsoang: 5000,
    },
  },
];
// Nomor warung mengikuti urutan di atas, mulai dari 0.
const makanan = [
  { warung: 0, nama: "Nasi Kuning", harga: 11000, foto: 0 },
  { warung: 1, nama: "Nasi Telur Balado", harga: 15000, foto: 1 },
  { warung: 2, nama: "Ketoprak Reguler", harga: 16500, foto: 2 },
  { warung: 3, nama: "Nasi Goreng Ayam Suwir", harga: 18000, foto: 3 },
  { warung: 4, nama: "Nasi Ayam Goreng", harga: 18000, foto: 4 },
  { warung: 5, nama: "Mie Aceh Goreng Telur", harga: 15000, foto: 5 },
  { warung: 6, nama: "Nasi Lele Kremes", harga: 15000, foto: 6 },
  { warung: 2, nama: "Lontong Opor Ayam", harga: 18000, foto: 7 },
  { warung: 0, nama: "Nasi Rendang", harga: 18500, foto: 8 },
  { warung: 1, nama: "Nasi Ayam Goreng", harga: 20000, foto: 4 },
  { warung: 5, nama: "Nasi Goreng Telur", harga: 15000, foto: 3 },
  { warung: 6, nama: "Nasi Ayam Goreng", harga: 19000, foto: 4 },
  { warung: 4, nama: "Ayam Geprek Rempah Polos", harga: 20000, foto: 4 },
];
// Ambil ongkir sesuai pilihan lokasi di bagian atas halaman.
export function menuFor(lokasi) {
  let menu = [];
  for (let i = 0; i < makanan.length; i++) {
    let item = makanan[i];
    let toko = warung[item.warung];
    menu.push({
      id: i,
      name: item.nama,
      price: item.harga,
      image: item.foto,
      shop: item.warung,
      store: toko.nama,
      zone: toko.area,
      address: toko.alamat,
      shipping: toko.ongkir[lokasi],
    });
  }
  return menu;
}
