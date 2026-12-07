# ReyCode Liquid Glass — Tema Pterodactyl Panel

Tema **Liquid Glass** untuk [Pterodactyl Panel](https://pterodactyl.io) **v1.15.3**.
Tampilan kaca bening ala iOS 26: background aurora gelap, kartu kaca (frosted glass),
tulisan putih, tombol kaca, dan toast notifikasi custom.

> Dibuat untuk panel **panel.reycode.web.id** — ReyCodeDGTL.

## ✨ Fitur

- **Background aurora gelap** — gradasi ungu, cyan, pink, dan biru.
- **Kartu & tombol kaca** — efek blur di semua halaman: login, dashboard,
  console server, files, databases, users, schedules, backups, halaman akun,
  sampai halaman admin.
- **Login custom** — brand **ReyCodeDGTL** dan kontak support WhatsApp.
- **Dashboard custom** — kartu sapaan, tile Total Server, dan kartu support.
  Bukan tampilan bawaan Pterodactyl lagi.
- **Toast notifikasi custom** — bukan bawaan browser, warnanya mengikuti tema.
- **Background bisa diganti dari admin panel** — upload foto atau isi URL foto,
  tanpa perlu rebuild. Lihat [Ganti Background](#-ganti-background).
- **Kontak support** — nomor WhatsApp **6281260512743** tampil di halaman login,
  dashboard, dan footer semua halaman.

## 📋 Syarat

- Pterodactyl Panel **v1.15.3** (panel di `/var/www/pterodactyl`).
- **Node.js 22+** dan **Yarn** terinstall di server.
- Akses **root** via SSH (misalnya dari Termux di HP).
- Panel sudah berjalan normal sebelum tema dipasang.

## 🚀 Cara Install

```bash
# 1. Masuk ke server sebagai root
ssh root@IP-VPS-KAMU

# 2. Clone repo ini
git clone https://github.com/reycode-lt/reycode-themeptero.git
cd reycode-themeptero

# 3. Jalankan installer
bash install.sh
```

`install.sh` akan otomatis:

1. Membackup file panel yang akan diganti ke `~/panel-theme-backups/panel-backup-<waktu>.tar.gz`.
2. Menyalin semua file tema ke `/var/www/pterodactyl`.
3. Membersihkan cache Laravel.
4. Menjalankan `yarn install` dan `yarn build:production`.
5. Mengatur ulang kepemilikan file ke `www-data`.

Kalau build gagal, panel **tidak akan rusak** — installer akan berhenti dan
memberitahu cara restore. File backup tersimpan, jadi panel bisa dikembalikan
kapan saja (lihat [Restore](#-restore--uninstall)).

Setelah install selesai, buka panel seperti biasa. Tidak perlu restart
apa-apa lagi.

## 🖼️ Ganti Background

Background tema bisa diganti tanpa install ulang dan tanpa rebuild:

1. Login sebagai **admin**.
2. Buka **Admin → Settings**.
3. Di bagian **Theme Background**:
   - **Upload foto** — pilih file JPG, PNG, atau WebP (maksimal 2 MB), lalu
     klik upload; atau
   - **Isi URL foto** — tempel link foto di kolom yang tersedia, lalu simpan.
4. Background langsung berubah di semua halaman.

Untuk menghapus background custom dan kembali ke aurora bawaan tema, klik
tombol **Remove** di bagian yang sama. Kalau kolom URL dikosongkan, tema
kembali memakai background aurora bawaan.

## ✏️ Ganti Nama Situs jadi ReyCode

Supaya bar atas tidak tertulis "Pterodactyl":

1. Login sebagai **admin**.
2. Buka **Admin → Settings**.
3. Ubah **App Name** menjadi `ReyCode`.
4. Simpan, lalu refresh halaman.

## 🔄 Update Tema

Kalau ada update tema baru di repo ini:

```bash
cd ~/reycode-themeptero
git pull
bash install.sh
```

## ⚠️ Update Pterodactyl Panel

**Setiap update Pterodactyl akan menghapus tema ini** (file panel ditimpa
oleh file bawaan). Itu normal. Untuk memasang tema lagi setelah update panel:

```bash
cd ~/reycode-themeptero
bash install.sh
```

Repo ini adalah backup temanya, jadi file tema selalu aman di sini.

## 🩹 Restore / Uninstall

Untuk mengembalikan panel ke kondisi sebelum tema dipasang (backup terbaru):

```bash
cd ~/reycode-themeptero
bash restore.sh
```

Untuk restore dari file backup tertentu:

```bash
bash restore.sh ~/panel-theme-backups/panel-backup-<waktu>.tar.gz
```

`restore.sh` akan mengembalikan file-file lama, lalu rebuild panel seperti
semula.

## 🔍 Diagnose (Kalau Build Gagal)

Kalau `install.sh` gagal di langkah build, jalankan diagnose. Script ini
**tidak mengubah panel yang sedang jalan** — build dicoba di salinan panel
di `/tmp/panel-test`:

```bash
cd ~/reycode-themeptero
bash diagnose.sh
```

Kalau muncul `BUILD BERHASIL!`, berarti build sebenarnya bisa jalan dan
masalahnya ada di panel yang sedang jalan. Kalau muncul error, screenshot
bagian error-nya untuk diperiksa lebih lanjut.

## 📁 Isi Repo

| File / Folder | Keterangan |
|---|---|
| `tailwind.config.js` | Warna & utilitas tema (aurora, kaca). |
| `resources/scripts/` | Komponen React yang di-tema: login, dashboard, navigation, console, files, tombol, dialog, toast, dll. |
| `resources/views/layouts/admin.blade.php` | Override gaya halaman admin (Blade/AdminLTE). |
| `resources/views/admin/settings/index.blade.php` | Pengaturan background di Admin → Settings. |
| `app/Http/` | Controller & request untuk upload/hapus background. |
| `routes/admin.php` | Route upload & hapus background. |
| `install.sh` | Installer (backup + pasang + build). |
| `restore.sh` | Kembalikan panel ke sebelum tema. |
| `diagnose.sh` | Tes build di salinan panel (panel asli tidak disentuh). |

## 💬 Bantuan

Butuh bantuan? Chat WhatsApp **6281260512743** — ReyCodeDGTL.

## 📜 Lisensi

Tema ini dibangun di atas Pterodactyl Panel. Pterodactyl® © 2015 - 2026.
Ikuti lisensi Pterodactyl untuk penggunaan panelnya.
