# Tugas 11 - Front End Dasar (Vue)

## Identitas

- Nama: Rakasya Yoga Surya Pratama
- NIM: F1D02310022
- Tema data: Film Marvel Cinematic Universe (MCU)

## Deskripsi

Aplikasi sederhana untuk menampilkan koleksi film MCU menggunakan Vue dan Vue Router. Data film disimpan sebagai array di `src/data/film.js` dan ditampilkan dengan `v-for` serta `:key`.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

Untuk menguji hasil produksi:

```bash
npm run build
```

## Halaman dan Rute

| Rute | Halaman | Isi |
| --- | --- | --- |
| `/` | Beranda | Sambutan dan tautan ke daftar film |
| `/film` | Daftar Film | Seluruh data film MCU dalam bentuk kartu |
| `/film/:id` | Detail Film | Semua field film berdasarkan ID |
| `/tentang` | Tentang | Identitas dan jumlah data yang dihitung dari array |
| `/:pathMatch(.*)*` | 404 | Halaman untuk alamat yang tidak tersedia |

Menu navigasi menggunakan `RouterLink`, sehingga perpindahan halaman tidak memuat ulang seluruh website dan link aktif memiliki gaya berbeda.

## Pengujian

Hasil pengujian tampilan dan navigasi halaman disimpan pada folder `screenshot/`:

| Halaman | Rute | Deskripsi | Screenshot |
| --- | --- | --- | --- |
| Beranda | `/` | Menu `Beranda` aktif tanpa reload, menampilkan judul *The Marvel Cinematic Universe*, deskripsi singkat, tombol `Lihat Daftar Film →`, dan kartu logo `M` (*Multiverse of Films*). | ![Halaman Beranda](screenshot/home.png) |
| Daftar Film | `/film` | Menu `Daftar Film` aktif, menampilkan jumlah koleksi (`6 film MCU pilihan`) dan kartu film (`#01 Iron Man`, `#02 The Avengers`, `#03 Guardians of the Galaxy`, dan seterusnya) lengkap dengan tahun, genre, fase, rating, serta tautan `DETAIL →`. | ![Halaman Daftar Film](screenshot/film.png) |
| Detail Film | `/film/1` | Menampilkan detail film `#1 Iron Man` beserta informasi judul, tahun rilis (`2008`), genre, rating, dan tautan `← Kembali ke daftar film`. | ![Halaman Detail Film](screenshot/detail-film.png) |
| Tentang | `/tentang` | Menu `Tentang` aktif, menampilkan penjelasan singkat proyek serta identitas pembuat (Nama, NIM, dan tema data Film Marvel Cinematic Universe). | ![Halaman Tentang](screenshot/tentang.png) |
| Halaman 404 | `/:pathMatch(.*)*` | Menampilkan pesan `ERROR 404 - HALAMAN TIDAK DITEMUKAN` untuk alamat rute yang tidak tersedia beserta tombol `Kembali ke beranda`. | ![Halaman 404](screenshot/404.png) |

## Deklarasi Penggunaan AI

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
| --- | --- | --- | --- |
| Struktur project dan routing | ChatGPT | Membantu menyusun struktur Vue Router, route halaman, dan dynamic route `:id` | Menjalankan aplikasi dan menguji semua rute yang diminta |
| Data `src/data/film.js` | ChatGPT | Membuat contoh data film MCU dengan field id, judul, tahun, genre, rating, dan fase | Memeriksa jumlah data, ID unik, serta kewajaran judul dan tahun |
| Tampilan Vue dan CSS | ChatGPT | Membantu membuat tampilan katalog bertema MCU yang sederhana | Menjalankan `npm run dev`, membuka halaman, dan memeriksa navigasi |
| README.md | ChatGPT | Membantu merapikan dokumentasi tugas | Mencocokkan isi dengan requirement tugas dan hasil pengujian |

Contoh prompt yang digunakan: “Buat aplikasi Vue Router minimal dengan tema film MCU, empat halaman, detail berdasarkan `useRoute().params.id`, halaman 404, dan tampilan sederhana.”

## Kesimpulan dan Kendala

`RouterLink` digunakan untuk berpindah rute di dalam aplikasi Vue tanpa memuat ulang halaman seperti `<a href>` biasa. Karena `route.params.id` dibaca dari URL sebagai teks, nilainya perlu diubah menjadi angka dengan `Number()` agar dapat dibandingkan dengan field `id` pada array yang bertipe angka.

Kendala yang perlu diperhatikan adalah dynamic route harus menangani ID yang tidak ada. Solusinya adalah mencari data dengan `find()` dan menampilkan tampilan “tidak ditemukan” jika hasilnya kosong.
