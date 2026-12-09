# KIT_ADDITIONS — Payung yang Tidak Pernah Basah (stok #8, 10 Des 2026)

Story `12_payung_tidak_basah`. Naskah final 134 kata, 9 beat, 56,27 dtk,
1.689 frame @30 fps, pace 2,38 kata/dtk. Gaya B hard-cut, 30 framing,
7/7 ukuran (ECU 4, CU 9, MCU 8, MS 2, FS 1, WS 5, EWS 1), push 43%,
1 whip (korban2 F12). Suara rencana: H (ditunda).

## Penyimpangan dari konsep (WAJIB dicatat — preseden Termometer)

1. **Lead `shopper2` = "Pak Rian" (PRIA), bukan "Bu Rina".** Rig bank
   `shopper2` adalah pria (fedora #4a4a58, suit merah bata #a8443a,
   kumis, scale 1,0) — tidak bisa dipakai sebagai perempuan. Keputusan:
   lead tetap `shopper2` (memenuhi syarat konsep: lead baru yang belum
   pernah jadi lead 3D), namanya menjadi "Pak Rian", dan twist
   disesuaikan: payung warisan **almarhum istrinya**, takut rusak kalau
   dibuka. Suit merah bata #a8443a selaras dengan payung merah.
   Naskah draf konsep (132 kata, "Bu Rina") ditulis ulang jadi 134 kata
   ("Pak Rian") — lihat `script.txt` + `timeline.ts` (dihitung skrip
   Python, bukan manual).
2. **Perubahan waktu: hujan sore -> besok pagi hujan lagi.** Naskah end
   berbunyi "Besoknya hujan lagi" — jadi pagi end TIDAK cerah kering:
   TOD `golden` + MOOD 0,35 (pagi hangat terang), TAPI set tetap basah
   (genangan + jalan basah + tetesan dipertahankan). Kontras waktu tetap
   terbaca sebagai perubahan warna total (workshop gelap biru ->
   golden hangat).

## Dunia & zona (KampungWorld, TIDAK ubah engine)

- Fasad warung = "HALTE" (papan kit), bengkel = "KOPI" bg biru #2d6a8a.
- Z1 halte: atap seng di 4 tiang (x -29..-19, z 2..5,2, y 3,10 — REV
  still v1: y 2,55 menutupi tengah papan HALTE kit dari kamera WS) +
  bangku kayu + papan "JADWAL BUS" 17.00/17.30/18.00 (Poin 28) +
  lantai ubin drawTiles() + lampu gantung kuning (-20,5, 2,3, 5,0).
- Z2 jalan depan halte: aspal basah (bidang transparan di atas jalan
  kit) + 4 genangan berkilau + tiang listrik kit.
- Z3 warung kopi seberang: counter biru kit + 2 cangkir + meja bundar.
- Z4 bawah pohon besar: pohon rimbun scale 2,6 di (-16, 7) + bangku.
- Hujan: engine TIDAK punya partikel — disampaikan lewat genangan,
  jalan basah, tetesan jatuh dari tepi atap (loop dari f, 8 titik),
  TOD workshop + MOOD 0,65, payung, dan `sweat` (basah) di Pak RT +
  Dodi. TIDAK dibuat sistem partikel.

## Payung hero (Poin 36 — ECU >= 40%)

- Tertutup: kanopi lipat CHUNKY diameter 0,32 m (8 panel merah
  selang-seling #dc2626/#b91c1c) + tali pengikat emas (torus y 0,18 —
  detail "tidak pernah dibuka") + gagang kayu hook. Tinggi total
  0,95 m. Rect ECU khusus [0,17, 0,41, 0,17] (lihat Revisi ECU di
  bawah) -> kanopi ~44% lebar frame (terverifikasi still f100/f1215).
- Terbalik (Dodi): rect ECU [0,17, 0,40, 0,17] -> kanopi ~45% lebar
  frame (terverifikasi still f650).
- Terbuka: kanopi diameter 1,2 m + 8 ruji terlihat dari bawah +
  gagang kayu. Rect ECU 0,9 x 0,6 m (sepotong kanopi: ruji + panel).
- State `open` 0..1 di stage: grup tertutup scale = 1-open, grup
  terbuka scale = open. Mekar 20 frame sejak kata "membuka" (end).
- Posisi: tertutup di (-22,9, 4,0) bersandar di ujung bangku selama
  hook-penjelasan; end: tertutup di (-24,0, 4,6) lalu TERBUKA di
  (-24,0, 4,9) di atas Dodi — teleport tepat pada cut F27->F28
  (kata "membuka"), key F28 memakai `track: 0`.
- Payung Dodi yang terbalik: kanopi menghadap bawah + ruji menyembul
  ke atas; mengikuti Dodi saat berjalan (korban2), lalu bersandar di
  kakinya (-19,6, 5,6); end diletakkan di bangku (-21,5, 4,2).

## Teleport & track: 0 (temuan Termometer)

- Kakek teleport warung kopi (21,7, 4,5) -> halte (-21,5, 4,0) tepat
  pada cut F17->F18 (kata "mengamati", selidik) — pola Termometer
  F1->F2. Key F17 DAN F18 memakai `track: 0` (teleport di akhir hold
  F17 dan tepat pada waktu key F18).
- Payung hero teleport + membuka tepat pada key F28 -> `track: 0`.
- Key lain memakai `track: 2`; semua key memakai `smooth: 0`.

## Jalan (walkP — kecepatan dijaga ~1,2-1,9 m/dtk)

- Pak RT: (-20,5, 6,0) -> (-22,5, 4,6), 2,4 m / 2,0 dtk, sampai pada
  "heran" (korban1). Act walk->idle tepat saat jalan selesai (tidak
  ada luncuran).
- Dodi: (-16, 7,5) -> (-20, 5,5), 4,5 m / 2,4 dtk, sampai pada
  "terbalik," (korban2) — langkah cepat anak kehujanan.

## Over-shoulder (pola Lonceng F17 / Termometer F8 & F18)

- F10 korban1: subjek Pak RT (-22,5, 4,6), pengamat Pak Rian
  (-24, 4,2) 1,55 m di az -105, kamera az -90 fov 22 (selisih 15° —
  REV gates v1: selisih 7° membuat pengamat menutupi subjek 76%).
- F18 selidik: subjek payung tertutup (-22,9, 4,0), pengamat Kakek
  (-22,9, 6,0) 2,0 m di az 0 (selatan payung), kamera az -30 fov 22
  (selisih 30° — REV gates v1: Kakek 1,4 m di timur + kamera 8,31 m
  membuat pengamat di tengah frame, pipi menutupi anchor 17%).
- EDGE warning di kedua shot EXPECTED (kepala pengamat di tepi frame)
  — verifikasi dengan still, jangan "memperbaiki" sampai efeknya hilang.

## Solids (lihat solids.ts)

- KEEP kit: bldg warung, bldg bengkel, counter, tyres.
- MINE: 4 tiang halte + meja warung kopi.
- TIDAK didaftarkan: atap (di atas kepala -> PS false positive),
  bangku halte (Sari duduk), bangku pohon, pohon besar, genangan,
  payung (prop bergerak), papan JADWAL BUS (menempel fasad), tetesan.

## Yang TIDAK diubah

- Engine TIDAK diubah. Tidak ada sistem partikel hujan. Tidak ada
  suara/narasi (ditunda atas perintah L). Tidak ada fallback 2D.

## Revisi still (10 Des 2026)

Still v1 (f15, F1 WS hook): papan "HALTE" kit (y 2,1..2,8) tertutup
tengahnya oleh atap seng (y 2,55) dari kamera WS selatan — hanya
puncak huruf yang mengintip (§3.6 Poin 28 gagal: papan harus utuh
terbaca). Perbaikan: atap dinaikkan ke y 3,10 (tiang 3,1 m, balok
y 3,07, balok penutup y 3,10, kabel lampu 0,8 m); tetesan jatuh dari
y 3,05; rect atapHalte y 2,5 → 3,05 (F25 CU). Verifikasi f15 v2:
"HALTE" utuh, huruf mint besar terbaca penuh, atap kini di atas
papan. Gates tetap PASS hard=0 waived=0 warnings=346.

## Revisi gates (10 Des 2026)

Gates v1: FAIL hard=407 (14 grup). Akar masalahnya: (a) over-shoulder
F10/F18 selisih azimut pengamat–kamera hanya 7° (perlu ~15° untuk
subjek orang, ~30° + pengamat 2,0 m untuk subjek prop yang kameranya
8,31 m jauhnya); (b) Kakek di (-23,5, 5,5) tepat di garis pandang
kamera F24 ke Pak Rian (penjelasan0, 76%); (c) Pak RT di (-22,5, 4,6)
di antara kamera F21 dan payung (temu1, 26%) dan tepat di bidang
samping kamera F15 (dz 0,26, pipi meledak → bukti1, 100%); (d) Sari
di (-23, 5,6) tepat di samping kamera F29/F30 end (dz 0,48, pipi
meledak → end2 74%, end3 100%); (e) F21 CU low-angle el -4 pada prop
rendah (anchor y 0,5, jarak 3,73 m) → kamera y 0,02 (CAMIN);
(f) F15 az 20 menaruh kamera di samping Pak RT; az 0 malah menaruh
Dodi di bidang samping kamera (dz 0,1, satu pipi di belakang kamera)
— az -20 yang aman.
Perbaikan v2: Kakek selidik → (-22,9, 6,0) (2,0 m di selatan payung);
Kakek temu/penjelasan → (-26,5, 5,2); Dodi temu/penjelasan →
(-20,5, 6,0); Pak RT temu/penjelasan → (-25,5, 4,6); end jadi satu
busur dangkal (Pak RT (-26,2, 5,0), Kakek (-25,5, 5,3), Pak Rian
(-24,6, 4,9), Dodi (-23,4, 4,9), Rudi (-22,5, 5,3), Sari (-22,0,
5,0)); F10 az -98 → -90 (selisih 15°); F15 az 20 → -20; F18 az 83 →
-30 (selisih 30°); F21 el -4 → -2. Gates v2: FAIL hard=116 (3 grup,
semuanya Rudi): FGBLOCK korban12 100% + OCCL korban12 (Rudi 0,67 m
di depan kamera F10) dan OCCL end0 (Sari di belakang Rudi).
Perbaikan v3: Rudi korban1 → (-26, 6,0); Sari end → (-21,5, 5,0).
Gates v3: FAIL hard=27 (korban12 f500-544): Rudi di (-26, 6,0) masih
dz 0,33 karena kamera F10 merayap ke timur mengikuti push — pipi
meledak (false positive checker: Rudi 77° di luar sumbu pandang,
di luar half-fov 6°). Perbaikan v4: Rudi korban1 → (-25, 6,0)
(dz >= 1,32). **Gates v4: PASS hard=0 waived=0 warnings=346** —
semua warning EDGE (wajah di tepi frame, expected untuk
over-shoulder/EWS/WS).

## Revisi ECU (10 Des 2026) — PROPS rect adalah HALF-EXTENT

Temuan kritis dari still v2: ECU payung tertutup/terbalik hanya ~20%
lebar frame (GAGAL Poin 36), padahal rect ditulis seolah ukuran penuh
("Rect 0,35 x 1,0 m: kanopi ~57%"). Akar masalah: `sampleAt` engine
mendorong 6 titik `p ± h` — elemen kedua PROPS `[h0, h1, h2]` adalah
HALF-extent, bukan ukuran penuh; kotak framing = 2×h. Rect lama
[0,35, 1,0, 0,2] berarti kotak 0,7 x 2,0 m → kamera ECU d 3,78 m →
kanopi 0,32 m = 0,32/(3,78×0,205) = 0,41 NDC = ~20% lebar frame.
Termometer punya cacat yang sama (strip ECU ~25%): rect-nya juga
ditulis seolah ukuran penuh. PELAJARAN UNTUK STOK BERIKUTNYA: rect
PROPS WAJIB ditulis sebagai half-extent (setengah ukuran fisik).

Perbaikan (takes.ts):
- `payungTertutup` [0,35, 1,0, 0,2] TETAP — dipakai CU/MCU (F7, F16,
  F18, F21); framing lebar + konteks/over-shoulder dipertahankan.
  (Kalau ikut dikecilkan, kamera F18 mendekat dari 8,31 m ke 3,43 m
  dan SEMUA orang keluar dari frame — over-shoulder hilang.)
- `payungTertutupECU` BARU [[-22,9, 0,5, 4,0], [0,17, 0,41, 0,17]]
  → kotak 0,34 x 0,82 m → kamera d ~1,73 m → kanopi ~44% lebar
  frame, tinggi payung ~75% tinggi frame, utuh. Dipakai F3 + F22.
  Bukan "dinding blur" (pola Kopi): kanopi hanya 44%, konteks di
  sekeliling tetap terlihat, kamera 1,73 m (bukan 0,5 m).
- `payungTerbalik` [0,4, 0,9, 0,2] -> [0,17, 0,40, 0,17] (hanya
  dipakai F13 ECU) → kanopi ~45% lebar frame.
- `payungDibuka` [0,9, 0,6, 0,9] TETAP (F28 sudah ~65%).
- F22 `dur: 1,0` -> `0,15`: hold F22 hanya 23 frame (f1201-1224),
  lebih pendek dari transisi 1,0 dtk (30 frame) — kamera tidak
  pernah sampai ke ECU (still f1210: payung ~26%, masih
  transisi dari CU F21). Snap 0,15 dtk seperti F3 → ECU langsung
  settle (still f1215: ~44%). f1210 sudah dihapus (usang).

Verifikasi ulang setelah perbaikan: tsc bersih; **gates v7 PASS
hard=0 waived=0 warnings=377** (naik dari 346: +31 EDGE korban22 —
Dodi di tepi kiri frame F13 ECU, wajah setengah terpotong; expected,
framing reaksi di tepi, bukan cacat). Stills ECU baru: f100 (F3,
~44%, gagang hook + cincin emas + panel merah utuh, tidak blur),
f650 (F13, ~45%, kanopi terbalik + ruji menyembul + gagang hook
utuh, Dodi di tepi kiri), f1215 (F22, ~44%, sama seperti F3),
f1520 (F28, ~65%, sudah lolos sejak v2). Semua ECU ≥40% + utuh +
berdetail — Poin 36 LOLOS. Caption di still ECU tetap 2 kata
("yang tidak", "sementara payung", "takut rusak", "untuk pertama")
di ~70% tinggi, menyentuh bagian bawah kanopi saja — prop tetap
terbaca penuh, diterima.

Sampling 1 frame/3 detik (debug_cam, 19 frame f5..f1620):
19/19 ada subjek (WS hook0, ECU hook2, WS hook3, MCU tokoh0, CU
tokoh2, MCU korban12 x2, ECU korban22 x2, MCU bukti1, CU bukti2,
MCU selidik1, CU selidik2, CU temu1~ (transisi arc), MCU temu3, MCU
penjelasan0, FS end0 (6 orang), ECU end1, CU end2).
