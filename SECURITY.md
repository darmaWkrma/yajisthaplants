# Panduan Keamanan Aplikasi

Dokumen ini berisi panduan dan praktik terbaik untuk menjaga keamanan aplikasi ini. Keamanan adalah proses berkelanjutan, bukan tujuan akhir.

## 1. Konfigurasi Keamanan di Supabase Dashboard

Beberapa pengaturan keamanan terpenting dikelola langsung di dasbor Supabase Anda. Kami sangat merekomendasikan untuk mengonfigurasi hal berikut:

### a. Kebijakan Kekuatan Kata Sandi (Password Strength)

Anda dapat memaksa pengguna untuk memiliki kata sandi yang kuat.

1.  Buka Supabase Dashboard Anda.
2.  Navigasi ke **Authentication -> Providers -> Email**.
3.  Di bagian **Password-based sign-ins**, aktifkan **Enable password-based sign-ins**.
4.  Aktifkan **Enforce a minimum password length** dan atur panjang minimal (disarankan 8 atau lebih).
5.  Aktifkan **Check for password strength** untuk mencegah pengguna menggunakan kata sandi yang lemah atau umum.

### b. Multi-Factor Authentication (MFA)

Menambahkan lapisan keamanan kedua (seperti aplikasi authenticator di ponsel) secara signifikan mengurangi risiko pengambilalihan akun.

1.  Buka Supabase Dashboard Anda.
2.  Navigasi ke **Authentication -> Providers**.
3.  Scroll ke bawah ke bagian **Multi-Factor Authentication (MFA)**.
4.  Aktifkan **Enable TOTP**.

*Catatan: Mengaktifkan MFA akan memerlukan penyesuaian pada alur login di kode aplikasi untuk menangani proses verifikasi. Ini adalah fitur lanjutan yang bisa kita implementasikan di masa depan.*

## 2. Keamanan Ketergantungan (Dependency Security)

Aplikasi kita menggunakan banyak pustaka dari pihak ketiga (npm packages). Pustaka ini bisa memiliki kerentanan keamanan.

- **Periksa Kerentanan Secara Berkala:** Jalankan perintah `npm audit` di terminal lokal Anda secara berkala untuk memeriksa kerentanan yang diketahui dalam dependensi proyek.
- **Perbarui Dependensi:** Jaga agar dependensi tetap terbarui ke versi stabil terbaru, karena pembaruan sering kali menyertakan perbaikan keamanan.

## 3. Prinsip Keamanan Kode

- **Jangan Pernah Percayai Input Pengguna:** Semua input, bahkan dari admin, divalidasi menggunakan `zod` sebelum diproses. Ini adalah praktik yang baik dan harus dipertahankan.
- **Hindari `dangerouslySetInnerHTML`:** Di React, jangan pernah menggunakan properti `dangerouslySetInnerHTML` kecuali Anda benar-benar tahu apa yang Anda lakukan dan telah membersihkan HTML tersebut, karena ini membuka celah untuk serangan XSS.

Dengan mengikuti panduan ini, Anda dapat secara signifikan meningkatkan postur keamanan aplikasi Anda.