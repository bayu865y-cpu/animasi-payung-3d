// stage.ts — Payung yang Tidak Pernah Basah (10 Des 2026)
// 3D Engine v1 · 1 DUNIA (halte bus kampung, KampungWorld, fasad "HALTE" +
// bengkel "KOPI" biru) + 4 ZONA + perubahan waktu (hujan sore workshop/MOOD
// 0,65 -> besok pagi hujan lagi golden/MOOD 0,35).
// Zona: Z1 halte (atap seng, bangku, papan "HALTE", papan "JADWAL BUS",
// ubin bermotif, lampu gantung kuning, genangan), Z2 jalan depan halte
// (aspal basah + genangan + tiang listrik), Z3 warung kopi seberang
// (bengkel "KOPI", counter biru, meja + cangkir), Z4 bawah pohon besar
// (pohon rimbun + bangku, Dodi masuk dari sini).
//
// Peta dunia (KampungWorld): fasad warung x -29..-19 (z 1,2..1,7, papan
// "HALTE" di z 1,73 y 2,45), trotoar z 0..12, jalan z 12..21,2, bengkel
// x 15..29 (muka selatan terbuka, papan "KOPI" di z 5,52 y 3,0).
//
// Payung hero (prop berdetail, Poin 36): tertutup di bangku halte
// (-22,9, 4,0) selama hook-penjelasan; end: tertutup di sisi Pak Rian
// (-24,0, 4,6) lalu TERBUKA di atas Dodi (-24,0, 4,9) saat kata "membuka"
// (openK 0->1 dalam 20 frame — mekar di ECU F28). Payung Dodi yang
// terbalik mengikuti Dodi saat berjalan lalu bersandar di kakinya.
// Papan "JADWAL BUS" (Poin 28): jadwal bus 17.00/17.30/18.00 di fasad.
//
// Pemeran: shopper2 = Pak Rian (utama, BARU — pria berfedora + kumis,
// suit merah bata, SELARAS payung merah); oldman = Pak RT; kid = Dodi;
// kakek = Kakek Darno; youngwoman = Sari; youngman = Rudi.
// Poin 33: CU/MCU HANYA idle/proud/lookSide; pose `talk` DILARANG di
// CU/MCU; `talk: true` (viseme mulut) terpisah dan tetap boleh. Aksi
// 'walk' hanya di WS/MS/FS (bukan CU/MCU).
import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** payung merah hero: posisi (asal di tanah), seberapa terbuka 0..1 */
  payung: {p: [number, number, number]; open: number};
  /** payung Dodi yang terbalik: posisi + skala (0 = tersembunyi) */
  payungDodi: {p: [number, number, number]; k: number};
};

type V3 = [number, number, number];

// Pergerakan berjalan: lerp garis lurus selama [a, b] (lf lokal).
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 17; // sore, hujan
  let payung: Stage['payung'] = {p: [-22.9, 0, 4.0], open: 0};
  let payungDodi: Stage['payungDodi'] = {p: [-19.6, 0, 5.6], k: 0};

  if (shot === 'hook') {
    // Z1 halte: WS halte + hujan (Pak Rian + Sari + Rudi), MCU Pak Rian,
    // ECU payung kering, WS halte sudut lain. Kakek di warung kopi Z3
    // (jauh di timur, di luar frame halte); Pak RT menunggu di tepi
    // trotoar timur; Dodi di bawah pohon Z4.
    clock = 17;
    P.push(
      {
        who: 'shopper2', p: [-24, 0, 4.2],
        talk: lf >= W('hook', 'payung'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('hook', 'merah'), 'idle', 'happy']]),
      },
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-20.5, 0, 6.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-16, 0, 7.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kakek', p: [21.7, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'tokoh') {
    // Z1 halte: MCU Pak Rian menunggu bus; MS Pak Rian + Sari di bangku;
    // CU payung merah bersandar di bangku.
    clock = 17;
    P.push(
      {
        who: 'shopper2', p: [-24, 0, 4.2],
        talk: lf >= W('tokoh', 'Payung'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('tokoh', 'Rian,'), 'idle', 'proud']]),
      },
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'happy']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-20.5, 0, 6.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-16, 0, 7.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kakek', p: [21.7, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'korban1') {
    // Z2 -> Z1: Pak RT berjalan dari tepi trotoar ke halte (2,4 m /
    // 2,0 dtk, sampai pada "heran"), CU Pak RT basah kuyup + keringat,
    // over-shoulder Pak Rian -> Pak RT.
    // REV gates v2: Rudi di (-26, 4,5) berdiri 0,67 m di depan kamera
    // over-shoulder F10 (az -90, di (-27, 4,6)) — pipinya meledak
    // menutupi anchor 100%. Rudi kini menunggu di tepi jalan (-25, 6,0)
    // selama beat ini saja — 1 m di timur jalur kamera, dz >= 1,32,
    // sehingga pipinya tidak lagi meledak (REV gates v3: di (-26, 6,0)
    // dz-nya masih 0,33 karena kamera merayap ke timur mengikuti push).
    clock = 17;
    const rtP = walkP(-20.5, 6.0, -22.5, 4.6, 0, W('korban1', 'heran'), lf);
    P.push(
      {
        who: 'oldman', p: rtP,
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban1', 'heran'), 'idle', 'worried'],
          [W('korban1', 'melihat'), 'idle', 'shock'],
        ]),
        sweat: lf >= W('korban1', 'heran'),
      },
      {
        who: 'shopper2', p: [-24, 0, 4.2],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('korban1', 'melihat'), 'lookSide', 'neutral']]),
      },
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-25, 0, 6.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-16, 0, 7.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kakek', p: [21.7, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'korban2') {
    // Z4 -> Z1: Dodi berjalan dari bawah pohon ke halte (4,5 m / 2,8 dtk,
    // sampai pada "sementara") membawa payungnya yang terbalik; MS Dodi
    // berjalan, CU Dodi basah, ECU payung terbalik.
    clock = 17;
    const dodiWalk = walkP(-16, 7.5, -20, 5.5, 0, W('korban2', 'terbalik,'), lf);
    const dodiSampai = lf >= W('korban2', 'terbalik,');
    payungDodi = dodiSampai
      ? {p: [-19.6, 0, 5.6], k: 1}
      : {p: [dodiWalk[0] + 0.4, 0, dodiWalk[2] + 0.3], k: 1};
    P.push(
      {
        who: 'kid', p: dodiWalk,
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban2', 'terbalik,'), 'idle', 'worried'],
          [W('korban2', 'sementara'), 'idle', 'shock'],
        ]),
        sweat: lf >= W('korban2', 'basah,'),
      },
      {who: 'shopper2', p: [-24, 0, 4.2], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-22.5, 0, 4.6], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kakek', p: [21.7, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'bukti') {
    // Z1 halte: WS semua basah, payung merah kering; MCU Sari; CU payung.
    // Kakek masih di warung kopi Z3 (kering — konsisten: ia tidak basah).
    clock = 17;
    payungDodi = {p: [-19.6, 0, 5.6], k: 1};
    P.push(
      {
        who: 'shopper2', p: [-24, 0, 4.2],
        talk: lf >= W('bukti', 'Semua'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('bukti', 'kering'), 'idle', 'proud']]),
      },
      {who: 'oldman', p: [-22.5, 0, 4.6], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'kid', p: [-20, 0, 5.5], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kakek', p: [21.7, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'selidik') {
    // Z3 -> Z1: WS warung kopi (Kakek di counter, mengamati ke barat);
    // Kakek "berjalan ke halte" di antara cut F17->F18 (teleport pada cut,
    // pola Termometer F1->F2); over-shoulder Kakek -> payung; CU Kakek
    // menoleh ke kamera.
    // REV gates v1: Kakek di (-21,5, 4,0) (1,4 m dari payung, kamera 8,31 m)
    // terlalu dekat ke tengah frame — pipinya menutupi anchor (FGBLOCK 17%)
    // dan Pak RT di belakangnya ter-OCCL. Kakek kini 2,0 m di SELATAN
    // payung (-22,9, 6,0), kamera az -30 (selisih 30°) — pengamat di tepi
    // kanan frame, pipi tidak meledak (facing berlawanan sumbu pandang).
    clock = 17;
    payungDodi = {p: [-19.6, 0, 5.6], k: 1};
    const kakekHalte = lf >= W('selidik', 'mengamati');
    P.push(
      {
        who: 'kakek', p: kakekHalte ? [-22.9, 0, 6.0] : [21.7, 0, 4.5],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('selidik', 'mengamati'), 'idle', 'suspicious'],
          [W('selidik', 'menemukan'), 'idle', 'determined'],
        ]),
        gaze: lf >= W('selidik', 'menemukan') ? 'cam' : undefined,
      },
      {who: 'shopper2', p: [-24, 0, 4.2], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-22.5, 0, 4.6], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'kid', p: [-20, 0, 5.5], ...seq(lf, [[0, 'idle', 'worried']]), sweat: true},
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'temu') {
    // Z1 halte: EWS spektakel Pak Rian kecil di bawah atap halte besar;
    // CU low-angle payung; ECU gagang + tali pengikat yang tak pernah
    // dibuka; MCU Pak Rian.
    // REV gates v1: Kakek di (-23,5, 5,5) tepat di garis pandang kamera
    // F24 (penjelasan) dan Pak RT di (-22,5, 4,6) di depan kamera F21 —
    // keduanya pindah: Kakek ke barat-daya (-26,5, 5,2), Pak RT ke barat
    // (-25,5, 4,6), Dodi ke selatan (-20,5, 6,0, di belakang bidang
    // kamera F24 — pipinya tidak meledak).
    clock = 17;
    payungDodi = {p: [-19.6, 0, 5.6], k: 1};
    P.push(
      {
        who: 'shopper2', p: [-24, 0, 4.2],
        talk: lf >= W('temu', 'Ternyata'),
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('temu', 'warisan'), 'idle', 'worried'],
          [W('temu', 'dibuka'), 'idle', 'happy'],
        ]),
      },
      {who: 'kakek', p: [-26.5, 0, 5.2], ...seq(lf, [[0, 'idle', 'determined']])},
      {who: 'oldman', p: [-25.5, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-20.5, 0, 6.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'penjelasan') {
    // Z1 halte: MCU Pak Rian menjelaskan; CU atap halte + tetesan;
    // MCU Pak Rian bangga. (Posisi Kakek/Pak RT/Dodi sama seperti temu —
    // REV gates v1, lihat komentar temu.)
    clock = 17;
    payungDodi = {p: [-19.6, 0, 5.6], k: 1};
    P.push(
      {
        who: 'shopper2', p: [-24, 0, 4.2], talk: true,
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'atap'), 'idle', 'proud']]),
      },
      {who: 'kakek', p: [-26.5, 0, 5.2], ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'oldman', p: [-25.5, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-20.5, 0, 6.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'youngwoman', p: [-25, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-26, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'end') {
    // Z1 halte, besok pagi (golden): FS grup 6 orang; ECU payung DIBUKA
    // (mekar 20 frame sejak "membuka"); CU Dodi di bawah payung; CU Pak
    // Rian tersenyum ke kamera. Payung Dodi yang terbalik diletakkan di
    // bangku (ia tidak membutuhkannya lagi).
    // REV gates v1: grup lama (Sari di (-23, 5,6) tepat di depan kamera
    // CU Dodi/Pak Rian, Kakek di (-22, 6,2) di bidang kamera) membuat
    // FGBLOCK 74-100%. Grup kini SATU BUSUR DANGKAL (z 4,9..5,3, tanpa
    // yang berdiri di depan subjek CU): Pak Rian + Dodi di tengah bawah
    // payung, yang lain menyebar ke kiri-kanan di baris yang sama.
    clock = 7;
    const dibuka = lf >= W('end', 'membuka');
    payung = {
      p: dibuka ? [-24.0, 0, 4.9] : [-24.0, 0, 4.6],
      open: sm01((lf - W('end', 'membuka')) / 20),
    };
    payungDodi = {p: [-21.5, 0, 4.2], k: 1};
    P.push(
      {
        who: 'shopper2', p: [-24.6, 0, 4.9], gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy']]),
      },
      {who: 'kid', p: [-23.4, 0, 4.9], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'oldman', p: [-26.2, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'youngwoman', p: [-21.5, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'kakek', p: [-25.5, 0, 5.3], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'youngman', p: [-22.5, 0, 5.3], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    payung,
    payungDodi,
  };
}
