# Khusni Academy — Matematika SMA (Kurikulum Nasional · Pendekatan Cambridge & OSN MTK)

Platform belajar Matematika SMA gratis, klasik-elegan, dan **bilingual penuh (Indonesia / English)** yang memadukan silabus **Kurikulum Nasional (Kurikulum Merdeka Fase E–F)** dengan ketelitian pembuktian dan pemodelan **Kurikulum Cambridge** (IGCSE 0580, Additional Mathematics 0606, AS Level 9709), serta ruang khusus pembinaan **OSN Matematika (OSN-K hingga IMO)**.

Terinspirasi oleh estetika *Editorial Atelier* dari [Khusni Academy (Fisika)](https://khusniacademy.netlify.app/).

## Tahap 1 & Tahap 2 (Aktif Saat Ini)

- **Beranda (`index.html`)**: Hero dualitas grafik $y = 2^x$ dan $y = \log_2 x$, 3 eksperimen intuisi matematika, kisah John Napier, tantangan cepat 30 detik, peta kurikulum bertahap Kelas X–XII, dan showcase Jalur OSN MTK.
- **Bab 1 Kelas X (`bab1-eksponen-logaritma.html`) — Eksponen & Logaritma**:
  - Video penjelasan HD narasi Inggris dengan custom caption bilingual (ID / EN / Dual / Off) + 7 video referensi Cambridge/Olympiad terverifikasi.
  - Jembatan Notasi Nasional ($^a\log b$) $\leftrightarrow$ Cambridge ($\log_a b$, $\lg x$, *exact value*, *Show that / Hence*).
  - Pembuktian 7 hukum eksponen dari prinsip pertama & pembuktian irasionalitas $\sqrt{2}$.
  - **Lab 1**: Eksplorator Bentuk Akar ($\sqrt{N}$ + visualisasi persegi luas) & Rasionalisasi Sekawan.
  - **Lab 2**: Laboratorium Pertumbuhan & Peluruhan Eksponensial (5 skenario nyata: Bakteri, Bunga Majemuk, Karbon-14, Depresiasi, $e^x$).
  - Pembuktian sifat logaritma & teknik **Linearisasi Kurva Cambridge** ($y = Ab^x \to \ln y = \ln A + x\ln b$).
  - **Lab 3 (Signature)**: Laboratorium Dualitas Grafik $y = a^x$ dan $y = \log_a x$ beserta refleksi cermin $y = x$.
  - Jembatan OSN Matematika, 4 Bedah Soal Terstruktur, 24 Soal Latihan 4-Tingkat (tersimpan otomatis), dan 3 Teka-Teki Falasi Pembuktian.
- **Bab 2 Kelas X (`bab2-barisan-deret.html`) — Barisan & Deret (*Sequences & Series*)**:
  - Jembatan Notasi Nasional ($U_n, b$) $\leftrightarrow$ Cambridge ($u_n/T_n, d$, *AP / GP*, *condition for convergence* $|r|<1$).
  - Pembuktian rumus Barisan & Deret Aritmetika (trik berpasangan Gauss) dan Geometri (metode *shift & subtract*).
  - **Lab 1**: Laboratorium Perbandingan Barisan Aritmetika (AP) vs Geometri (GP) interaktif (termasuk GP berganti tanda $r<0$ dan GP konvergen).
  - Deret Geometri Tak Hingga Konvergen ($S_\infty = \frac{a}{1-r}$), desimal berulang, lintasan bola memantul, serta **Lab 2 (Signature)**: Konvergensi $S_\infty$ & Simulator Bola Memantul.
  - Notasi Sigma ($\sum$), Relasi Rekursif, Pemulihan Suku ($u_n = S_n - S_{n-1}$), serta **Lab 3**: Eksplorator Sigma & Pembatalan Teleskopik.
  - 7 video referensi Cambridge (0606 / 9709 / TED-Ed / TLMaths / Telescoping), Jembatan OSN (teleskopik, AGP, $\log(\text{GP})=\text{AP}$, jumlah pangkat), 4 Bedah Soal, 24 Soal 4-Tingkat, dan 3 Paradoks Tak Hingga.
- **Pusat Fokus OSN Matematika (`osn.html`)**:
  - 4 Pilar Inti (Aljabar, Teori Bilangan, Geometri, Kombinatorika), 4 video olimpiade terverifikasi, & Tangga Seleksi OSN-S $\to$ IMO.
  - Perencana Jadwal Belajar OSN Interaktif & Rak Buku Wajib Medalis.
  - Arena 8 Soal Pembuktian OSN (petunjuk bertahap + pembuktian lengkap + pelacak penguasaan).
  - Checklist 12 Bekal Dasar OSN tersimpan otomatis.
- **Kisah & Sejarah Matematika (`tokoh.html`)**: 6 esai tokoh dari John Napier, Leonhard Euler, Hippasus, Al-Khwarizmi, Gauss, hingga Ramanujan.
- **Fitur Global**: Toggle bahasa **ID / EN** instan, **Kamus Istilah Matematika 72 entri (ID $\leftrightarrow$ EN)**, Tema Terang/Gelap (*Scholarly Ivory* / *Midnight Observatory*), header *sticky*, dan render rumus **KaTeX**.

## Pengembangan Lokal

Cukup jalankan static server di direktori proyek:

```bash
npx serve .
```
