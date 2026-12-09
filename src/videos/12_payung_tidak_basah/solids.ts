// Solids — Payung yang Tidak Pernah Basah
// KEEP kit: 'bldg warung' (fasad HALTE), 'bldg bengkel' (KOPI), 'counter', 'tyres'.
// MINE: hanya solid yang TIDAK diduduki orang (check_logic: PS = footprint 2D, tanpa cek y).
// JANGAN didaftarkan: atap halte (di atas kepala -> PS false positive semua orang di
// bawahnya), bangku halte (Sari duduk -> PS), bangku pohon (Dodi berdiri di dekatnya),
// pohon besar (pola Termometer: tanaman/pohon tidak didaftarkan), genangan (datar di
// lantai), payung hero + payung Dodi (prop bergerak), papan JADWAL BUS (menempel fasad,
// sudah tertutup 'bldg warung'), tetesan (di udara), meja warung kopi — DAFTAR (tidak
// diduduki, penghalang di Z3).
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];

const MINE: [number, number, number, number, number, number, string][] = [
  // 4 tiang atap halte (0,12 x 0,12, y 0..2,55)
  [-28.56, -28.44, 0, 2.55, 2.14, 2.26, 'tiang halte barat-belakang'],
  [-19.56, -19.44, 0, 2.55, 2.14, 2.26, 'tiang halte timur-belakang'],
  [-28.56, -28.44, 0, 2.55, 4.94, 5.06, 'tiang halte barat-depan'],
  [-19.56, -19.44, 0, 2.55, 4.94, 5.06, 'tiang halte timur-depan'],
  // meja bundar warung kopi Z3 (x 23,6..24,4, y 0..0,75, z 4,6..5,4)
  [23.6, 24.4, 0, 0.75, 4.6, 5.4, 'meja warung kopi'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
// GATE_WAIVERS — diisi setelah gates berjalan (hanya false positive yang
// dibuktikan still; cacat nyata TIDAK di-waive, diperbaiki stagingnya).
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
