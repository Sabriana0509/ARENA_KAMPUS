
# ArenaKampus

Prototipe web manajemen turnamen e-sport antar mahasiswa di Makassar, dibuat sebagai tugas praktikum. Peserta dapat mendaftarkan tim dan memantau jadwal serta klasemen, sedangkan admin panitia memverifikasi pendaftaran dan menginput skor.

## Fitur

**Peserta**

- Daftar dan masuk dengan akun sendiri
- Melihat daftar turnamen, mencari, dan memfilter berdasarkan game
- Mendaftarkan tim ke turnamen yang dibuka
- Melihat jadwal, klasemen (dihitung otomatis dari skor), dan bracket playoff
- Profil tim beserta statistik dan riwayat pertandingan

**Admin**

- Dashboard ringkasan turnamen, tim, dan pendaftaran
- Tambah, ubah status, dan hapus turnamen
- Setujui atau tolak pendaftaran tim
- Input skor pertandingan yang langsung memperbarui klasemen

## Teknologi

React 18, Vite, JavaScript, HTML, dan CSS. Data mockup disimpan di localStorage browser, tanpa backend.

## Cara menjalankan

1. Pasang Node.js versi 18 atau lebih baru
2. Masuk ke folder proyek: `cd arenakampus`
3. Jalankan `npm install`
4. Jalankan `npm run dev`, lalu buka `http://localhost:5173`

## Akun demo

| Role    | Email                | Kata sandi |
| ------- | -------------------- | ---------- |
| Admin   | admin@arenakampus.id | admin123   |
| Peserta | dimas@peserta.id     | peserta123 |

Peserta baru dapat mendaftar sendiri lewat halaman login. Akun admin disiapkan panitia.

## Catatan

Seluruh data (tim, pemain, skor, kontak) bersifat fiktif untuk keperluan praktikum. Karena tidak ada server, data hanya tersimpan di browser masing-masing pengguna.
