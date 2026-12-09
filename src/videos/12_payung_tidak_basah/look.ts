// Look — Payung yang Tidak Pernah Basah
// Dunia: halte bus kampung (KampungWorld, fasad "HALTE" + bengkel "KOPI").
// Perubahan waktu (Poin 25 — perubahan warna total):
//   hujan sore (hook–penjelasan): TOD workshop + MOOD 0,65 (gelap biru hujan,
//   jalan basah, genangan, tetesan di atap halte)
//   → besok pagi hujan lagi (end): TOD golden + MOOD 0,35 (pagi hangat terang,
//   set tetap basah — genangan + jalan basah dipertahankan, konsisten dengan
//   naskah "Besoknya hujan lagi").
// Batas engine: tidak ada TOD biru dingin dan tidak ada partikel hujan — hujan
// disampaikan lewat lantai basah berkilau, genangan, tetesan di tepi atap, dan
// TOD/MOOD gelap. Langit biru SKY_V5 tetap tampil di wide (batas engine) —
// dipecah pohon besar Z4 + atap halte + kabel listrik, seperti Termometer.
import type { Tod } from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [47.59, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 47.59) return 0.65; // hujan sore — gelap biru, lampu halte kuning menyala
  return 0.35; // besok pagi — hangat terang, set tetap basah
};

// 3 bohlam fasad halte (kit) + lampu gantung kuning di bawah atap halte + lampu warung kopi.
export const LAMPS: [number, number, number][] = [
  ...KIT_LAMPS.slice(3),
  [-20.5, 2.3, 5.0],
  [22, 3.3, 3.0],
];

export const SHAFTS: [number, number][] = [];
