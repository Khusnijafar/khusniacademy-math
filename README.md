# Khusni Academy — Matematika SMA (Kurikulum Nasional · Pendekatan Cambridge & OSN MTK)

Platform belajar Matematika SMA gratis, klasik-elegan, dan **bilingual penuh (Indonesia / English)** yang memadukan silabus **Kurikulum Nasional (Kurikulum Merdeka Fase E–F)** dengan ketelitian pembuktian dan pemodelan **Kurikulum Cambridge** (IGCSE 0580, Additional Mathematics 0606, AS Level 9709), serta ruang khusus pembinaan **OSN Matematika (OSN-K hingga IMO)**.

Terinspirasi oleh estetika *Editorial Atelier* dari [Khusni Academy (Fisika)](https://khusniacademy.netlify.app/).

## Tahap 1 (Aktif Saat Ini)

- **Beranda (`index.html`)**: Hero dualitas grafik $y = 2^x$ dan $y = \log_2 x$, 3 eksperimen intuisi matematika, kisah John Napier, tantangan cepat 30 detik, peta kurikulum bertahap Kelas X–XII, dan showcase Jalur OSN MTK.
- **Bab 1 Kelas X (`bab1-eksponen-logaritma.html`) — Eksponen & Logaritma**:
  - Jembatan Notasi Nasional ($^a\log b$) $\leftrightarrow$ Cambridge ($\log_a b$, $\lg x$, *exact value*, *Show that / Hence*).
  - Pembuktian 7 hukum eksponen dari prinsip pertama & pembuktian irasionalitas $\sqrt{2}$.
  - **Lab 1**: Eksplorator Bentuk Akar ($\sqrt{N}$ + visualisasi persegi luas) & Rasionalisasi Sekawan.
  - **Lab 2**: Laboratorium Pertumbuhan & Peluruhan Eksponensial (5 skenario nyata: Bakteri, Bunga Majemuk, Karbon-14, Depresiasi, $e^x$).
  - Pembuktian sifat logaritma & teknik **Linearisasi Kurva Cambridge** ($y = Ab^x \to \ln y = \ln A + x\ln b$).
  - **Lab 3 (Signature)**: Laboratorium Dualitas Grafik $y = a^x$ dan $y = \log_a x$ beserta refleksi cermin $y = x$.
  - Jembatan OSN Matematika, 4 Bedah Soal Terstruktur, 24 Soal Latihan 4-Tingkat (tersimpan otomatis), dan 3 Teka-Teki Falasi Pembuktian.
- **Pusat Fokus OSN Matematika (`osn.html`)**:
  - 4 Pilar Inti (Aljabar, Teori Bilangan, Geometri, Kombinatorika) & Tangga Seleksi OSN-S $\to$ IMO.
  - Perencana Jadwal Belajar OSN Interaktif & Rak Buku Wajib Medalis.
  - Arena 8 Soal Pembuktian OSN (petunjuk bertahap + pembuktian lengkap + pelacak penguasaan).
  - Checklist 12 Bekal Dasar OSN tersimpan otomatis.
- **Kisah & Sejarah Matematika (`tokoh.html`)**: 6 esai tokoh dari John Napier, Leonhard Euler, Hippasus, Al-Khwarizmi, Gauss, hingga Ramanujan.
- **Fitur Global**: Toggle bahasa **ID / EN** instan, **Kamus Istilah Matematika 56 entri (ID $\leftrightarrow$ EN)**, Tema Terang/Gelap (*Scholarly Ivory* / *Midnight Observatory*), dan render rumus **KaTeX**.

## Pengembangan Lokal

Cukup jalankan static server di direktori proyek:

```bash
npx serve .
```
