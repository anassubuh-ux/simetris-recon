# SIMETRIS Recon

Sidebar tambahan untuk SIMETRIS (hlr.simetris.net) RSUP Dr. Sardjito: menyusun recon X-ray, CT, lab, dan ekspertise langsung dari halaman yang sedang dibuka.

Dibuat oleh NAS. Bukan aplikasi resmi RSUP Dr. Sardjito maupun UGM.

## Fitur

| Menu | Yang bisa dilakukan |
|---|---|
| Recon X-ray | Gabungkan foto jadi satu PNG dengan identitas. Atur urutan, rasio, zoom, dan putaran |
| Recon CT | Lembar aksial, koronal, atau sagital. Atur Start, End, dan kepadatan slice |
| Recon Lab | Baris spreadsheet dengan nilai abnormal merah, daftar per tanggal, Hb & Albumin |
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

Pilih salah satu, jangan keduanya.

**Tampermonkey**
1. Pasang ekstensi Tampermonkey di browser.
2. Buat script baru, hapus isinya, lalu tempel isi `simetris-recon-xray.user.js`.
3. Simpan dan muat ulang SIMETRIS.

**Ekstensi Chrome**
1. Unduh repo ini (Code > Download ZIP) dan ekstrak.
2. Buka `chrome://extensions`, nyalakan Developer mode.
3. Klik Load unpacked, pilih folder `ekstensi-chrome`.

## Keamanan data

- Login memakai akun SIMETRIS masing-masing. Script tidak menyimpan atau meminta password maupun OTP.
- Data dibaca dari SIMETRIS dan diolah di browser, tidak dikirim ke server lain.
- Hasil unduhan memuat identitas pasien. Jangan unggah ke repo ini, ke Issues, atau ke luar keperluan pelayanan.

## Batasan

- Cocokkan identitas, sisi R/L, dan hasil dengan SIMETRIS/PACS sebelum dipakai.
- Koronal dan sagital CT disusun ulang dari JPEG aksial dengan proporsi perkiraan. Bukan untuk pengukuran.
- Bisa berhenti berfungsi bila tampilan SIMETRIS berubah.
