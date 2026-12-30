import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Search,
  Heart,
  ShoppingBag,
  Plus,
  ChevronDown,
  History,
  Shuffle,
  ArrowDownWideNarrow,
} from "lucide-react";
import { areas } from "./menu";
import { money, label, picture, baseline } from "./format";
import { filterByBudget } from "./logic";
export default function Beranda({
  area,
  setArea,
  open,
  jumlah,
  menu,
  detail,
  change,
}) {
  // Tunggu pengguna selesai mengetik sebelum mencari.
  const kolomCari = useRef(null);
  const waktu = useRef(null);
  function cari(teks) {
    if (baseline) {
      search(teks);
      return;
    }
    clearTimeout(waktu.current);
    waktu.current = setTimeout(() => search(teks), 300);
  }
  const [query, search] = useState("");
  const [budget, limit] = useState("20000");
  const [sort, order] = useState("Termurah");
  const [count, show] = useState(6);

  useEffect(() => show(6), [query, budget, area, sort]);
  // Saring harga dulu, kemudian cari nama makanan atau warung.
  let murah = filterByBudget(menu, Number(budget));
  let results = [];
  for (let makanan of murah) {
    let teks = makanan.name + " " + label(makanan);
    if (teks.toLowerCase().includes(query.trim().toLowerCase())) {
      results.push(makanan);
    }
  }
  function bandingkan(a, b) {
    if (sort === "Ongkir rendah") return a.shipping - b.shipping;
    let hargaA = a.price + a.shipping;
    let hargaB = b.price + b.shipping;
    return hargaA - hargaB;
  }
  results.sort(bandingkan);
  let tampil = results;
  if (!baseline) tampil = results.slice(0, count);

  function reset() {
    clearTimeout(waktu.current);
    kolomCari.current.value = "";
    search("");
    limit("999999");
  }
  return (
    <>
      {" "}
      <header>
        <nav>
          <strong className="brand">KosEat</strong>
          <label className="location">
            <MapPin size={19} />
            {area}, Tel-U <ChevronDown size={16} />
            <select
              aria-label="Lokasi antar"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              {areas.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <div className="icons">
            <button
              aria-label="Riwayat"
              title="Riwayat"
              onClick={() => open("Riwayat")}
            >
              <History />
            </button>
            <button
              aria-label="Favorit"
              title="Favorit"
              onClick={() => open("Favorit")}
            >
              <Heart />
            </button>
            <button
              aria-label="Keranjang"
              title="Keranjang"
              onClick={() => open("Keranjang")}
            >
              <ShoppingBag />
              {jumlah > 0 && <b>{jumlah}</b>}
            </button>
          </div>
        </nav>
      </header>
      <main>
        <h1>Mau makan apa?</h1>
        <p>Cari menu sekitar Tel-U sesuai budgetmu.</p>
        <div className="filters">
          <label>
            <Search />
            <input
              type="search"
              aria-label="Cari menu"
              placeholder="Cari menu atau warung"
              ref={kolomCari}
              onChange={(e) => cari(e.target.value)}
            />
          </label>
          <label>
            <select
              aria-label="Batas budget"
              value={budget}
              onChange={(e) => limit(e.target.value)}
            >
              {[15000, 20000, 25000, 30000, 999999].map((n) => (
                <option key={n} value={n}>
                  {n === 999999 ? "Semua harga" : "Maks. " + money(n)}
                </option>
              ))}
            </select>
            <ChevronDown />
          </label>
        </div>
        <div className="row heading">
          <h2>Pilihan hemat</h2>
          <button
            disabled={!results.length}
            onClick={() =>
              detail(results[Math.floor(Math.random() * results.length)])
            }
          >
            <Shuffle size={17} />
            Pilihkan aku
          </button>
          <label className="sort">
            {sort}
            <ArrowDownWideNarrow size={18} />
            <select
              aria-label="Urutkan"
              value={sort}
              onChange={(e) => order(e.target.value)}
            >
              <option>Termurah</option>
              <option>Ongkir rendah</option>
            </select>
          </label>
        </div>
        <small>Harga sudah termasuk simulasi ongkir ke {area}.</small>
        {!results.length && (
          <p>
            Tidak ada menu yang cocok.{" "}
            <button onClick={reset}>Reset filter</button>
          </p>
        )}
        <div className="grid">
          {tampil.map((d, i) => (
            <article key={d.id}>
              <button className="food" onClick={() => detail(d)}>
                <img
                  src={picture(d)}
                  loading={baseline || i < 3 ? "eager" : "lazy"}
                  alt=""
                />
                <span>
                  <strong>{d.name}</strong>
                  <small>{label(d)}</small>
                  <small>
                    {money(d.price)} + ongkir {money(d.shipping)}
                  </small>
                  <em>{money(d.price + d.shipping)}</em>
                </span>
              </button>
              <button
                className="plus"
                aria-label={"Tambah " + d.name}
                onClick={() => change(d, 1)}
              >
                <Plus size={19} />
              </button>
            </article>
          ))}
        </div>
        {!baseline && results.length > count && (
          <button className="more" onClick={() => show(count + 6)}>
            Lihat lebih banyak
          </button>
        )}
        <footer>
          Prototipe KosEat · Foto ilustrasi. Konfirmasi harga, ketersediaan, dan
          ongkir ke warung.
        </footer>
      </main>
    </>
  );
}
