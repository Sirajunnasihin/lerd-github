# GitHub

Hubungkan proyek lerd ke GitHub dan tarik perubahan.

## Persiapan: token

Repository private butuh token. Di GitHub buka Settings > Developer settings >
Personal access tokens > Fine-grained tokens. Pilih repository yang dipakai, beri
izin **Contents: Read-only**, lalu tempel di halaman GitHub pada dashboard lerd
(atau jalankan `lerd github:token`). Token disimpan di folder data plugin, hanya
bisa dibaca user Anda, dan hanya dikirim ke github.com.

## Pakai

- Halaman **GitHub** di rail: semua proyek, tombol Cek, Pull, Hubungkan.
- Tab **GitHub** di tiap proyek.
- `lerd github:status [site]`, `lerd github:pull [site]`, `lerd github:connect <url> [site]`
- Menu Commands tiap proyek: Git status dan Git pull.

## Aturan pull

Hanya fast-forward. Jika ada commit lokal yang berbeda, atau perubahan lokal yang
akan tertimpa, pull ditolak dan tidak ada yang diubah. Composer, npm, dan migrasi
tidak dijalankan otomatis; hasil pull memberi tahu apa yang perlu dijalankan.
Tab dan halaman bekerja pada folder utama proyek, bukan worktree.
