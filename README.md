# SIMETRIS Recon

Sidebar tambahan untuk SIMETRIS (hlr.simetris.net) RSUP Dr. Sardjito: menyusun recon X-ray, CT, lab, dan ekspertise langsung dari halaman yang sedang dibuka.

Dibuat oleh NAS. Bukan aplikasi resmi RSUP Dr. Sardjito maupun UGM.

## Unduh

### [⬇ Unduh pemasang (.html)](https://github.com/anassubuh-ux/simetris-recon/releases/latest/download/pasang-simetris-recon.html)

Buka file ini di browser. Ada tiga cara pasang di dalamnya, termasuk yang tanpa Tampermonkey.

Atau unduh langsung: [**⬇ Script Tampermonkey (.js)**](https://github.com/anassubuh-ux/simetris-recon/releases/latest/download/simetris-recon-xray.user.js) · [**⬇ Ekstensi Chrome/Edge (.zip)**](https://github.com/anassubuh-ux/simetris-recon/releases/latest/download/recon-xray-simetris-chrome.zip)

## Fitur

| Menu | Yang bisa dilakukan |
|---|---|
| Recon X-ray | Gabungkan foto jadi satu PNG dengan identitas. Atur urutan, rasio, zoom, dan putaran |
| Recon CT | Lembar aksial, koronal, atau sagital. Atur Start, End, dan kepadatan slice |
| Recon Lab | Lab Sensus: lab beberapa pasien sekaligus dari No RM, siap tempel ke sheet sensus. Juga daftar per tanggal, Hb & Albumin |
| Slide Lab | Tabel lab jadi PowerPoint, sampai 3 tanggal |
| SS Ekspertise | Radiologi dan PA, versi kesan saja atau lengkap |

| Recon X-ray | Recon CT | Recon Lab |
|---|---|---|
| ![Recon X-ray](gambar/recon-xray.png) | ![Recon CT](gambar/recon-ct.png) | ![Recon Lab](gambar/recon-lab.png) |

| Ekspertise | Slide Lab |
|---|---|
| ![Ekspertise](gambar/ekspertise.png) | ![Slide Lab](gambar/slide-lab.png) |

Semua nama, gambar, dan hasil di atas adalah data contoh, bukan pasien.

## Pasang

Pilih salah satu. Langkah lengkapnya ada di file pemasang.

| Cara | Cocok untuk | Catatan |
|---|---|---|
| Bookmark | Chrome, Edge, Safari di komputer | Tidak memasang apa pun. Diklik setiap kali membuka halaman SIMETRIS |
| Ekstensi | Chrome, Edge | Dipasang sekali, sidebar muncul otomatis |
| Tampermonkey | Chrome, Edge, Safari | Dipasang sekali, sidebar muncul otomatis |

## Keamanan data

- Login memakai akun SIMETRIS masing-masing. Script tidak menyimpan atau meminta password maupun OTP.
- Data dibaca dari SIMETRIS dan diolah di browser, tidak dikirim ke server lain.
- Hasil unduhan memuat identitas pasien. Jangan unggah ke repo ini, ke Issues, atau ke luar keperluan pelayanan.

## Batasan

- Cocokkan identitas, sisi R/L, dan hasil dengan SIMETRIS/PACS sebelum dipakai.
- Lab Sensus hanya untuk pasien yang sedang dirawat tim. Baca catatan tiap pasien sebelum menempel; merah berarti nilai di bawah atau di atas rujukan SIMETRIS.
- Koronal dan sagital CT disusun ulang dari JPEG aksial dengan proporsi perkiraan. Bukan untuk pengukuran.
- Bisa berhenti berfungsi bila tampilan SIMETRIS berubah.
