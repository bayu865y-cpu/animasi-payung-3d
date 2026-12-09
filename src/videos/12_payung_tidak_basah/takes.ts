// Continuous camera takes for "Payung yang Tidak Pernah Basah" (10 Des 2026)
// Aturan tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (halte bus kampung) + 4 ZONA + perubahan waktu (hujan sore
//     workshop/MOOD 0,65 -> besok pagi hujan lagi golden/MOOD 0,35).
//   - GAYA B hard-cut: 1 beat = 3-4 framing; total 30 framing, rata-rata
//     ~1,87 dtk/framing; 1 whip pan (F12, korban2); TANPA dissolve.
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU 4, CU 9, MCU 8, MS 2,
//     FS 1, WS 5, EWS 1).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (push >= 1,05): 13/30 framing (43%, maks 50%). Move eksplisit:
//     dolly x19, arc x1, whip x1 = 21; 9 kunci pertama tiap take tanpa move.
//     'crane' di F27 FS end adalah PARAMETER (crane 2), bukan move.
//   - ATURAN smooth/track: SETIAP key memakai smooth: 0 (tanpa blend antar
//     key). Key yang subjek/anggota grupnya teleport di/±2 frame dari
//     waktu key wajib track: 0 — di sini F17 (Kakek teleport di akhir
//     hold F17, pada cut ke F18) dan F18 (Kakek teleport tepat pada waktu
//     key) serta F28 (payung hero teleport + mulai membuka tepat pada
//     waktu key). Key lain memakai track: 2.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS selidik =
//     1 orang, fov 22). Grup LEBAR di EWS fov 22 mendorong kamera
//     melewati far plane 80 m sehingga wajah ter-CROP. Establishing grup
//     = WS fov 55, dan grup dirapatkan. EWS di sini: F20 Pak Rian sendiri,
//     fov 50 (bukan 22 — aman dari far plane).
//   - Payung hero adalah PROP (bukan karakter): rect per posisi —
//     payungTertutup (bersandar di bangku halte, hook-penjelasan),
//     payungTerbalik (payung Dodi, korban2-bukti), payungDibuka
//     (kanopi terbuka di atas Dodi, end F28), atapHalte (tepi atap +
//     tetesan, penjelasan F25). Posisi stage HARUS sama dengan rect itu
//     pada key yang memakainya.
//     REV Poin 36: payung dibuat CHUNKY (kanopi lipat diameter 0,32 m,
//     tinggi total 0,95 m) supaya di ECU kanopi = ~57% lebar frame —
//     payung asli yang kurus TIDAK BISA utuh + >=40% lebar dalam frame
//     9:16. Rect ECU 0,35 x 1,0 m (kanopi 0,32/0,5625 = 57% lebar frame
//     saat tinggi memenuhi frame). Tali pengikat emas di kanopi lipat =
//     detail "tidak pernah dibuka" (temu F22).
//   - Over-shoulder F10 (pola Lonceng F17): subjek Pak RT, pengamat Pak
//     Rian 1,55 m darinya di az -105, kamera az -90 fov 22 (TELE) — 15°
//     selisih azimut (REV gates v1: selisih 7° membuat pengamat menutupi
//     subjek 76% — pipi pengamat meledak menutupi anchor). EDGE warning
//     di sini EXPECTED — jangan "memperbaiki" sampai efek
//     over-shoulder-nya hilang. Verifikasi dengan still.
//   - Over-shoulder F18 (pola yang sama, subjek PROP): payung tertutup,
//     pengamat Kakek 2,0 m di SELATAN payung (-22,9, 6,0) di az 0,
//     kamera az -30 fov 22 — 30° selisih (REV gates v1: Kakek 1,4 m di
//     timur + kamera 8,31 m membuat pengamat di tengah frame, pipi
//     menutupi anchor 17% + Pak RT ter-OCCL di belakangnya; jarak 2,0 m
//     + selisih 30° menaruh pengamat di tepi kanan frame).
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk (pelajaran
//     Kapur: ECU hold 0,09 dtk jadi flash, prop keluar frame).
//     Hold ECU di sini: F3 1,4 dtk, F13 1,5 dtk, F22 1,3 dtk, F28 2,0 dtk.
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad dan atap halte).
//   - Travelling LAMBAT hanya di dalam satu zona/subjek (F8 WS mengikuti
//     Pak RT berjalan 2,4 m; F11 MS mengikuti Dodi berjalan 4,5 m);
//     pindah zona/subjek = SNAP CUT (dolly 0,15-0,5 dtk).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z1        WS halte az 0 el 10 fov 55 hold
//                        -> MCU Pak Rian az 20 el 4 dolly 0,5
//                        -> ECU payungTertutup az 0 el 5 dolly 0,15 (snap)
//                        -> WS halte az -35 el 6 fov 55 dolly 0,3 (snap)
//   tokoh      Z1        MCU Pak Rian az -20 el 4 hold
//                        -> MS Pak Rian+Sari az 20 el 4 dolly 0,8
//                        -> CU payungTertutup az 0 el 5 dolly 0,5
//   korban1    Z2->Z1    WS Pak RT berjalan az 0 el 6 fov 55 hold (travelling)
//                        -> CU Pak RT az 15 el 4 dolly 0,3 (snap)
//                        -> MCU over-shoulder Pak RT az -98 el 4 fov 22 dolly 0,3
//   korban2    Z4->Z1    MS Dodi berjalan az -15 el 4 hold (travelling)
//                        -> CU Dodi az 15 el 4 WHIP 0,3 (gaya B)
//                        -> ECU payungTerbalik az 0 el 5 dolly 0,5
//   bukti      Z1        WS halte az 0 el 12 fov 55 hold
//                        -> MCU Sari az -20 el 4 dolly 0,5 (REV gates v1: az 20 menaruh
//                           kamera 2 m di samping Pak RT — kepalanya di bidang kamera,
//                           pipi meledak menutupi anchor 100%)
//                        -> CU payungTertutup az 0 el 5 dolly 0,6
//   selidik    Z3        WS warung kopi az 45 el 6 fov 55 hold
//                        -> MCU over-shoulder payung az 83 el 4 fov 22 dolly 0,15 (snap)
//                        -> CU Kakek az 20 el 4 dolly 0,3 (snap)
//   temu       Z1        EWS Pak Rian az 0 el 12 fov 50 hold (spektakel Poin 23)
//                        -> CU low-angle payung az 30 el -2 arc 1,2 (sudut ekstrem Poin 24;
//                           REV gates v1: el -4 membuat kamera di y 0,02 — di bawah lantai)
//                        -> ECU payungTertutup az 0 el 5 dolly 1,0
//                        -> MCU Pak Rian az -15 el 4 dolly 0,3
//   penjelasan Z1        MCU Pak Rian az 25 el 4 hold
//                        -> CU atapHalte az 20 el 10 dolly 0,4
//                        -> MCU Pak Rian az -15 el 4 dolly 0,3
//   end        Z1        FS grup az -10 el 5 fov 56 crane 2
//                        -> ECU payungDibuka az 0 el 5 dolly 0,5 (snap)
//                        -> CU Dodi az 15 el 4 dolly 0,5
//                        -> CU Pak Rian az 15 el 4 dolly 0,5 (penutup)
// Zona: Z1 halte, Z2 jalan depan halte, Z3 warung kopi seberang, Z4 bawah pohon.
// Pindah zona: Z1->Z2 (korban1), Z2->Z1 (korban1 F9), Z4->Z1 (korban2),
// Z1->Z3 (selidik F17), Z3->Z1 (selidik F18) = 5x.
// Waktu: hujan sore (hook-penjelasan) -> besok pagi hujan lagi (end).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/tokoh/bukti/
// selidik, FS end, EWS temu), low angle ✓ (temu F21 el -4), high
// angle/crane ✓ (crane 2 end, el 10-14 hook/bukti/selidik/temu),
// over-shoulder ✓ (korban1 F10, selidik F18), ECU insert prop ✓ (F3,
// F13, F22, F28 — ecu: true), whip ✓ (korban2 F12, gaya B).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Payung merah hero TERTUTUP, bersandar di ujung bangku halte
  // (-22,9, 4,0) — kanopi lipat diameter 0,32 m, tinggi total 0,95 m
  // (ujung emas y 0,02 .. gagang y 0,95). Rect ini dipakai CU/MCU
  // (F7, F16, F18, F21) — framing lebar + konteks dipertahankan.
  // CATATAN (temuan still v2): PROPS[1] adalah HALF-EXTENT (engine
  // memakai p ± h sebagai titik-titik framing) — BUKAN ukuran penuh.
  // Rect [0,35, 1,0, 0,2] berarti kotak 0,7 x 2,0 m, sehingga kamera
  // ECU mundur ke d 3,78 m dan kanopi hanya ~20% lebar frame (strip
  // seperti Termometer — DILARANG Poin 36).
  payungTertutup: [[-22.9, 0.5, 4.0], [0.35, 1.0, 0.2]],
  // Rect KHUSUS ECU untuk payung tertutup (F3, F22): half-extent
  // [0,17, 0,41, 0,17] → kotak 0,34 x 0,82 m → kamera d ~1,73 m →
  // kanopi 0,32 m = ~45% lebar frame (Poin 36: ≥40%), tinggi payung
  // ~75% tinggi frame, utuh + gagang + tali emas terlihat. Bukan
  // "dinding blur" (pola Kopi): kanopi hanya 45%, konteks di sekeliling
  // tetap terlihat, kamera 1,73 m (bukan 0,5 m).
  payungTertutupECU: [[-22.9, 0.5, 4.0], [0.17, 0.41, 0.17]],
  // Payung Dodi yang TERBALIK, bersandar di kaki Dodi (-19,6, 5,6) —
  // kanopi terbalik diameter 0,34 m, tinggi total ~0,9 m (ujung
  // menghadap bawah y 0,3 .. gagang y 1,2). Hanya dipakai F13 (ECU),
  // jadi rect-nya langsung half-extent ketat [0,17, 0,40, 0,17] →
  // kanopi ~46% lebar frame ECU. Pusat y = 0,75.
  payungTerbalik: [[-19.6, 0.75, 5.6], [0.17, 0.40, 0.17]],
  // Payung merah hero TERBUKA di atas Dodi (-24,0, 4,9) — kanopi
  // diameter 1,2 m di y 1,85, gagang kayu ke bawah. ECU memotong
  // sepotong kanopi 0,9 x 0,6 m: ruji + panel merah memenuhi frame.
  // Pusat y = 1,7.
  payungDibuka: [[-24.0, 1.7, 4.9], [0.9, 0.6, 0.9]],
  // Tepi atap halte + tetesan (penjelasan F25) — atap di y 3,10 (REV
  // still v1), tepi selatan z 5,2; rect x -25..-23, y 2,75..3,35.
  atapHalte: [[-24, 3.05, 5.0], [2.0, 0.6, 0.3]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z1 halte (hujan sore, workshop): WS halte sebagai establishing (Pak Rian + Sari di bangku + Rudi, fasad HALTE, atap seng, genangan di foreground), MCU Pak Rian saat "merah", ECU payung kering saat "tidak pernah basah" (motif hero, Poin 20), WS halte sudut lain saat "padahal hujannya deras"',
    keys: [
      K(R.hook, ['shopper2', 'youngwoman', 'youngman'], 'WS', 0, 10, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('hook', 'merah'), 'shopper2', 'MCU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'tidak'), 'prop:payungTertutupECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'padahal'), ['shopper2', 'youngwoman', 'youngman'], 'WS', -35, 6, 55, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 halte (hujan sore): MCU Pak Rian menunggu bus (az -20 — rotasi sudut dari hook), MS Pak Rian + Sari di bangku saat "menunggu bus" (talk BOLEH di MS — Poin 33), CU payung merah bersandar di bangku saat "bus"',
    keys: [
      K(R.tokoh, 'shopper2', 'MCU', -20, 4, 40, {push: 1.03, arc: 0, smooth: 0}),
      K(T('tokoh', 'menunggu'), ['shopper2', 'youngwoman'], 'MS', 20, 4, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'bus'), 'prop:payungTertutup', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z2 -> Z1 (hujan sore): WS travelling mengikuti Pak RT berjalan dari tepi trotoar ke halte (2,4 m / 2,0 dtk); CU Pak RT basah kuyup + keringat saat "heran"; MCU OVER-SHOULDER Pak Rian -> Pak RT saat "melihat" (pola Lonceng F17: pengamat az -105, kamera az -90 fov 22, 15° selisih — EDGE expected)',
    keys: [
      K(R.korban1, 'oldman', 'WS', 0, 6, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban1', 'heran'), 'oldman', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('korban1', 'melihat'), 'oldman', 'MCU', -90, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z4 -> Z1 (hujan sore): MS travelling mengikuti Dodi berjalan dari bawah pohon ke halte (4,5 m / 2,4 dtk) membawa payung terbalik; CU Dodi WHIP PAN saat "terbalik" (gaya B — 1 whip video ini); ECU payung Dodi terbalik saat "sementara"',
    keys: [
      K(R.korban2, 'kid', 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban2', 'terbalik,'), 'kid', 'CU', 15, 4, 40, {move: 'whip', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'sementara'), 'prop:payungTerbalik', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'bukti',
    why: 'Z1 halte (hujan sore): WS semua basah, payung merah kering (kontras visual bukti — Pak RT + Dodi berkeringat, Sari + Rudi di bangku); MCU Sari saat "hanya"; CU payung merah saat "kering"',
    keys: [
      K(R.bukti, ['shopper2', 'oldman', 'kid', 'youngwoman', 'youngman'], 'WS', 0, 12, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('bukti', 'hanya'), 'youngwoman', 'MCU', -20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('bukti', 'kering'), 'prop:payungTertutup', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z3 -> Z1 (hujan sore): WS warung kopi (Kakek di counter KOPI, mengamati ke barat — Z3 dikenalkan); MCU OVER-SHOULDER Kakek -> payung saat "mengamati" (pola Lonceng F17: pengamat 2,0 m di selatan payung di az 0, kamera az -30 fov 22, 30° selisih; Kakek teleport warung -> halte tepat pada cut F17->F18, track: 0); CU Kakek menoleh ke kamera saat "menemukan" (gaze cam)',
    keys: [
      K(R.selidik, 'kakek', 'WS', 45, 6, 55, {push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('selidik', 'mengamati'), 'prop:payungTertutup', 'MCU', -30, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.15, push: 1.06, arc: 0, smooth: 0, track: 0}),
      K(T('selidik', 'menemukan'), 'kakek', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'temu',
    why: 'Z1 halte (hujan sore): EWS spektakel Pak Rian kecil di bawah atap halte besar (Poin 23 — manusia <15% tinggi frame vs dunia); CU LOW-ANGLE payung saat "warisan" (el -4 — sudut ekstrem video ini, Poin 24); ECU payung + tali pengikat emas saat "takut" (detail "tidak pernah dibuka", hold 1,3 dtk); MCU Pak Rian saat "kalau"',
    keys: [
      K(R.temu, 'shopper2', 'EWS', 0, 12, 50, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'warisan'), 'prop:payungTertutup', 'CU', 30, -2, 40, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'takut'), 'prop:payungTertutupECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'kalau'), 'shopper2', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 halte (hujan sore): MCU Pak Rian menjelaskan "Yang melindungi Pak Rian" (az 25 — latar fasad + papan JADWAL BUS); CU tepi atap halte + tetesan saat "tapi" (el 10 — jawaban visual: atap, bukan payung); MCU Pak Rian bangga dari sisi lain saat "atap" (az -15 — rotasi sudut)',
    keys: [
      K(R.penjelasan, 'shopper2', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('penjelasan', 'tapi'), 'prop:atapHalte', 'CU', 20, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.4, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('penjelasan', 'atap'), 'shopper2', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0}),
    ],
  },
  {
    name: 'end',
    why: 'Z1 halte (besok pagi hujan lagi, golden): FS crane-up grup 6 orang menghadap kamera (fov 56, push 0,85 — kamera mundur supaya papan "HALTE" UTUH di atas kepala; crane 2 mengangkat kamera); ECU payung DIBUKA saat "membuka" (Poin 28 papan bukti — payung mekar 20 frame, ruji terbuka, track: 0 karena payung teleport + membuka tepat pada waktu key); CU Dodi di bawah payung saat "menaungi"; CU Pak Rian tersenyum ke kamera saat "tersenyum" (dolly 0,5 penutup)',
    keys: [
      K(R.end, ['shopper2', 'oldman', 'youngwoman', 'youngman', 'kakek', 'kid'], 'FS', -10, 5, 56, {crane: 2, push: 0.85, arc: 0, smooth: 0}),
      K(T('end', 'membuka'), 'prop:payungDibuka', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('end', 'menaungi'), 'kid', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('end', 'tersenyum'), 'shopper2', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('temu', 'dibuka'), a: 0.012, z: 0.012}, // rahasia terungkap: payung tidak pernah dibuka (temu)
  {t: T('end', 'membuka'), a: 0.01, z: 0.01}, // payung dibuka pertama kali (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
