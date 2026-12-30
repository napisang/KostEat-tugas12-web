KosEat — Tugas 12
Pada tugas ini, saya menguji KosEat, website yang membantu mahasiswa Telkom University mencari makanan sesuai budget. Ongkirnya masih berupa simulasi, tetapi sudah ikut dihitung saat pengguna memilih batas harga.
1. Pengujian fungsi
Saya menjalankan npm install dan npm run dev untuk membuka website, lalu menjalankan npm test di terminal kedua.

Saya menguji tiga fungsi menggunakan Vitest. Setiap fungsi punya tiga kasus uji. Saya menyiapkan data, menjalankan fungsi, lalu mencocokkan hasilnya dengan yang saya harapkan (Arrange–Act–Assert).
Fungsi	Hal yang saya periksa	Hasil
calculateTotal	Ongkir hanya dihitung sekali meskipun ada beberapa menu. Keranjang kosong menghasilkan Rp0 dan jumlah porsi nol ditolak.	3/3 lulus
filterByBudget	Menu tetap muncul kalau totalnya pas dengan budget dan tidak muncul kalau melebihi budget. Anggaran negatif ditolak.	3/3 lulus
splitDeliveryFee	Ongkir dibagi rata tanpa menghilangkan sisa rupiah. Fungsi menolak pembagian untuk nol orang.	3/3 lulus
Semua 9 pengujian lulus. Misalnya, saat ongkir Rp5.000 dibagi untuk tiga orang, hasilnya Rp1.667, Rp1.667, dan Rp1.666. Jika dijumlahkan, totalnya tetap Rp5.000.

[Lihat hasil Vitest](docs/screenshots/unit%20test.png) · [Kode pengujian](src/logic.test.js)
2. Hasil audit Lighthouse
Saya menjalankan npm run build dan npm run preview, lalu membandingkan skor Performance halaman utama di Lighthouse.
Versi	Alamat	Skor
[Sebelum](docs/screenshots/before.png)	http://localhost:4173/?baseline=1	100
[Sesudah](docs/screenshots/after.png)	http://localhost:4173/	98
Dari [hasil audit awal](docs/screenshots/recomendation.png), Lighthouse menyarankan tiga perbaikan. Perkiraan penghematannya mencapai 1.930 KiB untuk gambar, 160 ms untuk berkas yang menghambat tampilan awal, dan 38 KiB untuk JavaScript yang tidak terpakai.
3. Optimisasi dan pembahasan
Saya mengubah format gambar dari PNG ke WebP agar ukuran file lebih kecil. Saya juga menerapkan lazy loading mulai gambar keempat dan menampilkan enam menu sekaligus. Untuk pencarian, saya memberi jeda 300 milidetik agar website tidak menyaring ulang menu setiap kali pengguna mengetik satu huruf.

Setelah optimisasi, skor turun dari 100 menjadi 98. Dari hasil ini, saya belum bisa memastikan penyebab penurunan dua poin tersebut. Untuk melihat apakah gambar lebih cepat dimuat, saya perlu membandingkan waktu pemuatan dan jumlah data yang diunduh pada kedua versi.
Tampilan website
[Desktop](docs/screenshots/desktopp.png) · [Mobile](docs/screenshots/mobile.png)