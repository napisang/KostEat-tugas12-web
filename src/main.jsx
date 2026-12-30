import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Heart, Plus, Minus, X, MessageCircle } from "lucide-react";
import Beranda from "./Beranda";
import { money, label, picture } from "./format";
import "./style.css";
import { menuFor } from "./menu";
import { calculateTotal, splitDeliveryFee } from "./logic";

// Data ini hanya tersimpan di browser yang sedang dipakai.
function baca(kunci, awal) {
  try {
    let isi = localStorage.getItem("kos-" + kunci);
    if (isi !== null) return JSON.parse(isi);
  } catch {
    console.warn("Penyimpanan tidak tersedia");
  }
  return awal;
}

function Sheet({ title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <div className="row">
          <h2>{title}</h2>
          <button aria-label="Tutup" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}
function App() {
  const [area, setArea] = useState(() => baca("area", "PGA"));
  const [fav, setFav] = useState(() => baca("favorites", []));
  const [cart, setCart] = useState(() => baca("cart", {}));
  const [history, saveHistory] = useState(() => baca("history", []));
  useEffect(() => {
    try {
      localStorage.setItem("kos-area", JSON.stringify(area));
      localStorage.setItem("kos-favorites", JSON.stringify(fav));
      localStorage.setItem("kos-cart", JSON.stringify(cart));
      localStorage.setItem("kos-history", JSON.stringify(history));
    } catch {
      console.warn("Perubahan hanya berlaku selama halaman terbuka");
    }
  }, [area, fav, cart, history]);
  const [panel, open] = useState("");
  const [selected, select] = useState(0);
  const [people, split] = useState(1);
  const menu = menuFor(area);
  const chosen = menu[selected];

  // cart menyimpan jumlah porsi berdasarkan id menu.
  let items = [];
  let jumlah = 0;
  for (let makanan of menu) {
    let porsi = cart[makanan.id];
    if (porsi > 0) {
      items.push({ ...makanan, qty: porsi });
      jumlah += porsi;
    }
  }
  let fee = 0;
  if (items.length > 0) fee = items[0].shipping;
  let total = calculateTotal(items, fee);
  let shares = splitDeliveryFee(fee, people);

  function detail(d) {
    select(d.id);
    open("Detail menu");
  }
  function change(d, n) {
    if (items.length && items[0].shop !== d.shop) {
      select(d.id);
      open("Ganti warung?");
      return;
    }
    let baru = { ...cart };
    let lama = cart[d.id] || 0;
    baru[d.id] = lama + n;
    if (baru[d.id] === 0) delete baru[d.id];
    setCart(baru);
    open("Keranjang");
  }
  function toggle(id) {
    if (fav.includes(id)) {
      setFav(fav.filter((nomor) => nomor !== id));
    } else {
      setFav([...fav, id]);
    }
  }
  function checkout(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = [
      "Halo " + items[0].store + ", apakah pesanan ini tersedia?",
      ...items.map(
        (d) => d.qty + " × " + d.name + " = " + money(d.qty * d.price),
      ),
      "Subtotal " + money(total - fee),
      "Simulasi ongkir " + money(fee),
      "Estimasi total " + money(total),
      "Nama: " + data.get("nama"),
      "Antar ke: " + data.get("alamat") + ", " + area,
      "Catatan: " + (data.get("catatan") || "-"),
      "Mohon konfirmasi harga dan ongkir.",
    ].join("\n");
    saveHistory(
      [
        {
          time: new Date().toLocaleString("id-ID"),
          store: items[0].store,
          total,
          summary: items.map((d) => d.qty + " × " + d.name).join(", "),
        },
        ...history,
      ].slice(0, 20),
    );
    window.open(
      "https://wa.me/?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <>
      <Beranda
        area={area}
        setArea={setArea}
        open={open}
        jumlah={jumlah}
        menu={menu}
        detail={detail}
        change={change}
      />
      {panel && (
        <Sheet title={panel} close={() => open("")}>
          {panel === "Detail menu" && (
            <>
              <img src={picture(chosen)} alt={chosen.name} />
              <h3>{chosen.name}</h3>
              <button onClick={() => toggle(selected)}>
                <Heart
                  fill={fav.includes(selected) ? "currentColor" : "none"}
                />
                {fav.includes(selected)
                  ? "Hapus dari favorit"
                  : "Simpan favorit"}
              </button>
              <p>
                {label(chosen)}
                <br />
                {chosen.address}
              </p>
              <small>
                {money(chosen.price)} + estimasi ongkir {money(chosen.shipping)}
              </small>
              <button className="primary" onClick={() => change(chosen, 1)}>
                Tambah · {money(chosen.price + chosen.shipping)}
              </button>
              <h3>Menu warung ini</h3>
              {menu
                .filter((d) => d.shop === chosen.shop)
                .map((d) => (
                  <button className="line" key={d.id} onClick={() => detail(d)}>
                    {d.name} · {money(d.price)}
                  </button>
                ))}
            </>
          )}
          {panel === "Favorit" &&
            (fav.length ? (
              menu
                .filter((d) => fav.includes(d.id))
                .map((d) => (
                  <button className="line" key={d.id} onClick={() => detail(d)}>
                    {d.name} · {d.store}
                  </button>
                ))
            ) : (
              <p>Buka detail menu untuk menyimpan favorit.</p>
            ))}
          {panel === "Ganti warung?" && (
            <>
              <p>
                Untuk satu kali pengantaran, pesanan harus dari satu warung. Isi
                keranjang lama akan diganti.
              </p>
              <button
                className="primary"
                onClick={() => {
                  setCart({ [selected]: 1 });
                  split(1);
                  open("Keranjang");
                }}
              >
                Ganti ke {chosen.store}
              </button>
              <button onClick={() => open("Keranjang")}>
                Pertahankan pesanan
              </button>
            </>
          )}
          {panel === "Keranjang" &&
            (!items.length ? (
              <p>Keranjang masih kosong.</p>
            ) : (
              <>
                <h3>
                  {items[0].store} → {area}
                </h3>
                {items.map((d) => (
                  <div className="row line" key={d.id}>
                    <div>
                      {d.name}
                      <small>{money(d.price * d.qty)}</small>
                    </div>
                    <button aria-label="Kurangi" onClick={() => change(d, -1)}>
                      <Minus size={17} />
                    </button>
                    {d.qty}
                    <button aria-label="Tambah" onClick={() => change(d, 1)}>
                      <Plus size={17} />
                    </button>
                  </div>
                ))}
                <p>
                  Subtotal {money(total - fee)} · Ongkir {money(fee)}
                </p>
                <h3>Estimasi total {money(total)}</h3>
                <label>
                  Patungan ongkir{" "}
                  <select
                    value={people}
                    onChange={(e) => split(+e.target.value)}
                  >
                    {Array.from({ length: 50 }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} orang
                      </option>
                    ))}
                  </select>
                </label>
                <small>
                  Bagian tiap orang sesuai urutan:{" "}
                  {shares.map(money).join(", ")}
                </small>
                <button className="primary" onClick={() => open("Checkout")}>
                  Lanjut ke checkout
                </button>
                <button
                  onClick={() => {
                    setCart({});
                    split(1);
                  }}
                >
                  Kosongkan keranjang
                </button>
              </>
            ))}
          {panel === "Checkout" && (
            <form onSubmit={checkout}>
              <p>
                {items[0]?.store} · {area} · {money(total)}
              </p>
              <input
                name="nama"
                placeholder="Nama pemesan"
                aria-label="Nama"
                required
                pattern=".*\S.*"
              />
              <input
                name="alamat"
                placeholder="Alamat lengkap / nama kos"
                aria-label="Alamat"
                required
                pattern=".*\S.*"
              />
              <input
                name="catatan"
                placeholder="Catatan (opsional)"
                aria-label="Catatan"
              />
              <small>
                Nomor warung belum terverifikasi. Pilih kontak {items[0]?.store}{" "}
                sendiri di WhatsApp. Pesan belum dikirim otomatis.
              </small>
              <button className="primary">
                <MessageCircle />
                Buka WhatsApp
              </button>
              <button type="button" onClick={() => open("Keranjang")}>
                Kembali
              </button>
            </form>
          )}
          {panel === "Riwayat" &&
            (history.length ? (
              <>
                <small>
                  Draf checkout di perangkat ini, bukan konfirmasi pesanan.
                </small>
                {history.map((h, i) => (
                  <div className="line" key={i}>
                    <small>{h.time}</small>
                    {h.store} · {h.summary} · {money(h.total)}
                  </div>
                ))}
                <button onClick={() => saveHistory([])}>Hapus riwayat</button>
              </>
            ) : (
              <p>Belum ada draf checkout.</p>
            ))}
        </Sheet>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
