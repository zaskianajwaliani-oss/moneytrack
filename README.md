# MoneyTrack — Aplikasi Keuangan Pribadi

MoneyTrack adalah aplikasi web responsif yang dapat digunakan di laptop maupun HP. Aplikasi dapat dipasang ke layar utama perangkat yang mendukung PWA dan dapat dipublikasikan melalui GitHub Pages.

## Fitur
- Dashboard saldo, total pemasukan, dan pengeluaran.
- Tambah, edit, dan hapus transaksi.
- Kategori transaksi dan tanggal.
- Pencarian dan filter transaksi.
- Grafik ringkasan arus keuangan enam bulan terakhir.
- Pengaturan anggaran pengeluaran bulanan.
- Penyimpanan data lokal menggunakan `localStorage`.
- Tampilan responsif untuk desktop dan ponsel.
- Dukungan PWA dan cache dasar untuk penggunaan offline setelah kunjungan pertama.

## Menjalankan di komputer
1. Ekstrak folder `MoneyTrack`.
2. Buka folder tersebut di Visual Studio Code.
3. Pasang ekstensi **Live Server** jika belum ada.
4. Klik kanan `index.html` lalu pilih **Open with Live Server**.
5. Aplikasi terbuka di browser.

> Catatan: PWA/service worker membutuhkan localhost atau HTTPS. Jangan membuka `index.html` langsung dengan `file://` jika ingin menguji fitur instalasi/offline.

## Publikasi ke GitHub Pages
1. Masuk ke GitHub dan buat repository baru, misalnya `moneytrack`.
2. Unggah semua isi folder ini ke repository (pastikan `index.html` berada di root repository).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses publikasi. GitHub akan menampilkan alamat website pada halaman Pages.

Jika nama repository bukan `username.github.io`, GitHub Pages biasanya menggunakan alamat:
`https://USERNAME.github.io/NAMA-REPOSITORY/`

## Memasang di HP
1. Buka URL GitHub Pages melalui Chrome Android.
2. Pilih menu browser (tiga titik).
3. Pilih **Install app** atau **Add to Home screen** jika tersedia.

## Catatan data dan privasi
- Data transaksi disimpan di penyimpanan browser pada perangkat yang digunakan.
- Data tidak otomatis tersinkronisasi ke perangkat lain atau ke GitHub.
- Menghapus data situs/browser dapat menghapus catatan keuangan.
- Ini merupakan aplikasi pencatatan lokal, bukan aplikasi perbankan dan tidak terhubung ke rekening bank.
- Jangan memasukkan PIN, password, nomor kartu, atau informasi rahasia.

## Struktur folder
```text
MoneyTrack/
├── index.html
├── style.css
├── app.js
├── manifest.json
├── service-worker.js
├── icon.svg
└── README.md
```

## Pengembangan berikutnya
Untuk sinkronisasi akun antarperangkat, autentikasi, backup cloud, atau multi-user, aplikasi perlu dihubungkan ke backend/database dengan aturan keamanan yang sesuai.
