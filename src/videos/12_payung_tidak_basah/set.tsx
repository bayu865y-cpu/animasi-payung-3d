// Set & hero props for "Payung yang Tidak Pernah Basah" (10 Des 2026)
// 1 dunia: halte bus kampung (KampungWorld, fasad "HALTE" + bengkel
// dinamai "KOPI" biru #2d6a8a).
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   ShelterHalte  — atap seng di 4 tiang kayu (x -29..-19, z 2..5,2,
//                  y 3,10 — REV still v1: y 2,55 menutupi papan HALTE)
//                  + bangku kayu + papan "JADWAL BUS" 17.00 /
//                  17.30 / 18.00 (Poin 28) + lantai ubin drawTiles()
//                  (Poin 26) + lampu gantung kuning di bawah atap.
//   Drips        — tetesan jatuh dari tepi atap (loop dari f; hujan
//                  tanpa sistem partikel — engine TIDAK punya partikel).
//   Puddles      — 4 genangan berkilau di trotoar + jalan (hujan).
//   BigTree      — pohon besar Z4 + bangku di bawahnya (pengisi langit
//                  di WS — pelajaran dari cacat Pesulap/Kapur: langit
//                  biru kosong + awan elips).
//   UmbrellaProp — payung merah hero CHUNKY: TERTUTUP (kanopi lipat
//                  diameter 0,32 m + tali pengikat emas yang tak pernah
//                  dibuka + gagang kayu hook) / TERBUKA (kanopi diameter
//                  1,2 m, 8 panel merah + 8 ruji terlihat dari bawah);
//                  open 0..1 dari stage (mekar 20 frame saat "membuka").
//   UmbrellaDodi — payung Dodi yang TERBALIK (kanopi menghadap bawah,
//                  ruji menyembul ke atas).
//   WarungKopi   — meja bundar + 2 bangku + 2 cangkir kopi di counter Z3.
// Reused: <KampungWorld>, kit <Warung> pointLight hangat + 3 bohlam.
// Zona: Z1 halte, Z2 jalan depan halte, Z3 warung kopi seberang,
// Z4 bawah pohon besar.
// Hujan (batas engine: tanpa partikel): lantai basah + genangan +
// tetesan di tepi atap + TOD workshop gelap + MOOD 0,65 + payung +
// keringat (basah) di Pak RT + Dodi.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld} from '../../engine/kits/spbu/spbu';
import {drawTiles, drawWood, drawAsphalt} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- papan JADWAL BUS (font tetap, tanpa loop shrink signTex) ----
// CATATAN (pola Termometer): signTex() dengan loop shrink font diduga
// bermasalah untuk label; labelTex memakai font tetap seperti
// posterTex/queueTex yang terbukti merender teks.
let scheduleTexCache: THREE.Texture | null = null;
const scheduleTex = () => {
  if (scheduleTexCache) return scheduleTexCache;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1e3a5f'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#facc15'; g.lineWidth = 12; g.strokeRect(14, 14, 484, 612);
  g.fillStyle = '#facc15'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 64px "Archivo Black", Impact, sans-serif';
  g.fillText('JADWAL BUS', 256, 80);
  g.fillStyle = '#ffffff';
  g.font = '900 72px "Archivo Black", Impact, sans-serif';
  g.fillText('17.00', 256, 240);
  g.fillText('17.30', 256, 380);
  g.fillText('18.00', 256, 520);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  scheduleTexCache = t;
  return t;
};

// ---- tekstur lantai ubin + kayu + aspal basah (cache, pola store.tsx) ----
let tilesTex: THREE.Texture | null = null;
const tileTex = () => {
  if (!tilesTex) { tilesTex = drawTiles(); tilesTex.repeat.set(2.5, 0.9); }
  return tilesTex;
};
const woodCache = new Map<string, THREE.Texture>();
const woodTex = (base: string, seed: number) => {
  const k = base + seed;
  if (!woodCache.has(k)) { const t = drawWood(base, {planks: 5, seed}); t.repeat.set(2, 1); woodCache.set(k, t); }
  return woodCache.get(k)!;
};
let wetAsphaltTex: THREE.Texture | null = null;
const wetAsphalt = () => {
  if (!wetAsphaltTex) { wetAsphaltTex = drawAsphalt('#3d414e'); wetAsphaltTex.repeat.set(4, 1); }
  return wetAsphaltTex;
};

// ---- tekstur kanopi payung: 8 panel merah selang-seling ----
// Canvas 256x128; panel vertikal = panel radial pada kerucut kanopi.
let canopyTexCache: THREE.Texture | null = null;
let canopyDarkTexCache: THREE.Texture | null = null;
const canopyTex = (dark = false) => {
  if (!dark && canopyTexCache) return canopyTexCache;
  if (dark && canopyDarkTexCache) return canopyDarkTexCache;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 === 0 ? (dark ? '#991b1b' : '#dc2626') : (dark ? '#7f1d1d' : '#b91c1c');
    g.fillRect(i * 32, 0, 32, 128);
  }
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 2, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (!dark) canopyTexCache = t;
  else canopyDarkTexCache = t;
  return t;
};

// ---- atap seng halte + bangku + papan jadwal + lampu gantung ----
// REV still v1: atap di y 2,55 menutupi tengah papan HALTE kit (y 2,1..
// 2,8) dari kamera WS selatan — papan hanya tampak puncak hurufnya.
// Atap dinaikkan ke y 3,10 (di atas puncak papan 2,8 + pita teal 3,2
// tetap terlihat di bawahnya); tiang, balok, dan kabel lampu ikut naik.
const ShelterHalte: React.FC = () => (
  <group name="halte_shelter_1000">
    {/* 4 tiang kayu */}
    {[[-28.5, 2.2], [-19.5, 2.2], [-28.5, 5.0], [-19.5, 5.0]].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.55, z]} castShadow>
        <boxGeometry args={[0.12, 3.1, 0.12]} />
        <meshStandardMaterial map={woodTex('#6b4a32', 5)} roughness={0.8} />
      </mesh>
    ))}
    {/* atap seng */}
    <mesh position={[-24, 3.14, 3.6]} castShadow>
      <boxGeometry args={[10, 0.08, 3.2]} />
      <meshStandardMaterial color="#7d8a99" roughness={0.45} metalness={0.35} />
    </mesh>
    {/* balok kayu di bawah atap */}
    {[2.3, 3.0, 3.7, 4.4, 5.1].map((z, i) => (
      <mesh key={i} position={[-24, 3.07, z]}>
        <boxGeometry args={[10, 0.1, 0.12]} />
        <meshStandardMaterial map={woodTex('#6b4a32', 6)} roughness={0.8} />
      </mesh>
    ))}
    {/* balok penutup celah atap-fasad */}
    <mesh position={[-24, 3.1, 2.0]}>
      <boxGeometry args={[10, 0.15, 0.1]} />
      <meshStandardMaterial map={woodTex('#6b4a32', 6)} roughness={0.8} />
    </mesh>
    {/* bangku kayu (Sari duduk di sini) */}
    <mesh position={[-24, 0.45, 3.6]} castShadow>
      <boxGeometry args={[3.0, 0.08, 0.5]} />
      <meshStandardMaterial map={woodTex('#8a5a3c', 7)} roughness={0.7} />
    </mesh>
    <mesh position={[-24, 0.75, 3.32]}>
      <boxGeometry args={[3.0, 0.5, 0.06]} />
      <meshStandardMaterial map={woodTex('#8a5a3c', 7)} roughness={0.7} />
    </mesh>
    {[[-25.3, 3.6], [-22.7, 3.6]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.22, z]}>
        <boxGeometry args={[0.08, 0.45, 0.45]} />
        <meshStandardMaterial map={woodTex('#6b4a32', 5)} roughness={0.8} />
      </mesh>
    ))}
    {/* papan JADWAL BUS di fasad (x -20,9..-19,7, y 0,65..2,15) */}
    <mesh position={[-20.3, 1.4, 1.78]}>
      <planeGeometry args={[1.2, 1.5]} />
      <meshStandardMaterial map={scheduleTex()} roughness={0.7} />
    </mesh>
    {/* lantai ubin bermotif di bawah atap */}
    <mesh position={[-24, 0.02, 3.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[10, 3.5]} />
      <meshStandardMaterial map={tileTex()} roughness={0.35} metalness={0.05} />
    </mesh>
    {/* lampu gantung kuning di bawah atap (timur) — kabel 0,8 m dari atap y 3,10 */}
    <mesh position={[-20.5, 2.7, 5.0]}>
      <cylinderGeometry args={[0.015, 0.015, 0.8, 6]} />
      <meshStandardMaterial color="#2b2b2b" roughness={0.6} />
    </mesh>
    <mesh position={[-20.5, 2.3, 5.0]}>
      <sphereGeometry args={[0.06, 10, 8]} />
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={1.6} roughness={0.3} />
    </mesh>
  </group>
);

// ---- tetesan jatuh dari tepi atap (loop dari f — hujan tanpa partikel) ----
const Drips: React.FC<{f: number}> = ({f}) => (
  <group name="tetesan_hujan_1000">
    {Array.from({length: 8}, (_, i) => {
      const x = -28 + i * 1.15;
      const u = (f * 0.35 + i * 0.37) % 1;
      const y = 3.05 - u * 3.0;
      return (
        <mesh key={i} position={[x, Math.max(0.03, y), 5.25]}>
          <sphereGeometry args={[0.022, 6, 6]} />
          <meshBasicMaterial color="#bcd6f0" transparent opacity={0.85} />
        </mesh>
      );
    })}
  </group>
);

// ---- genangan berkilau (hujan) ----
const Puddles: React.FC = () => (
  <group name="genangan_1000">
    {[[-26, 7.5, 1.6, 1.0], [-18, 9, 1.3, 0.9], [-24, 14, 1.8, 1.1], [-14, 13.5, 1.2, 0.8]].map(([x, z, rx, rz], i) => (
      <mesh key={i} position={[x, 0.015, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1, 20]} />
        <meshStandardMaterial color="#7fa8c9" transparent opacity={0.45} roughness={0.05} metalness={0.3} />
      </mesh>
    ))}
    {/* jalan basah: bidang aspal gelap berkilau di atas jalan kit (y 0,009 — di antara jalan 0,006 dan garis putus 0,012) */}
    <mesh position={[-10, 0.009, 16.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[40, 9]} />
      <meshStandardMaterial map={wetAsphalt()} transparent opacity={0.55} roughness={0.2} metalness={0.15} />
    </mesh>
  </group>
);

// ---- pohon besar Z4 + bangku di bawahnya ----
const BigTree: React.FC = () => (
  <group name="pohon_besar_1000">
    <group position={[-16, 0, 7]} scale={2.6}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.18, 1.8, 8]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow>
        <sphereGeometry args={[1.0, 12, 10]} />
        <meshStandardMaterial color="#2f6b2f" roughness={0.8} />
      </mesh>
      <mesh position={[0.45, 2.1, 0.2]} castShadow>
        <sphereGeometry args={[0.7, 10, 8]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.8} />
      </mesh>
      <mesh position={[-0.4, 2.2, -0.1]} castShadow>
        <sphereGeometry args={[0.7, 10, 8]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.8} />
      </mesh>
    </group>
    {/* bangku di bawah pohon (kosong — Dodi baru saja pergi) */}
    <mesh position={[-14.5, 0.45, 8.2]} castShadow>
      <boxGeometry args={[1.6, 0.08, 0.45]} />
      <meshStandardMaterial map={woodTex('#8a5a3c', 8)} roughness={0.7} />
    </mesh>
    <mesh position={[-14.5, 0.75, 7.95]}>
      <boxGeometry args={[1.6, 0.45, 0.06]} />
      <meshStandardMaterial map={woodTex('#8a5a3c', 8)} roughness={0.7} />
    </mesh>
    {[[-15.2, 8.2], [-13.8, 8.2]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.22, z]}>
        <boxGeometry args={[0.08, 0.45, 0.4]} />
        <meshStandardMaterial map={woodTex('#6b4a32', 5)} roughness={0.8} />
      </mesh>
    ))}
  </group>
);

// ---- warung kopi Z3: meja bundar + 2 bangku + cangkir di counter ----
const WarungKopi: React.FC = () => (
  <group name="warung_kopi_1000">
    <mesh position={[24, 0.72, 5]} castShadow>
      <cylinderGeometry args={[0.4, 0.4, 0.05, 16]} />
      <meshStandardMaterial map={woodTex('#8a5a3c', 9)} roughness={0.7} />
    </mesh>
    <mesh position={[24, 0.36, 5]}>
      <cylinderGeometry args={[0.05, 0.07, 0.72, 8]} />
      <meshStandardMaterial color="#6b4a32" roughness={0.8} />
    </mesh>
    {[[23.3, 5.5], [24.7, 4.5]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.35, z]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.06, 12]} />
        <meshStandardMaterial map={woodTex('#8a5a3c', 9)} roughness={0.7} />
      </mesh>
    ))}
    {/* 2 cangkir kopi di atas counter biru (counter top y ~1,03) */}
    {[[21.0, 2.9], [22.4, 2.9]].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.08, z]} castShadow>
        <cylinderGeometry args={[0.05, 0.04, 0.08, 10]} />
        <meshStandardMaterial color={['#2d6a8a', '#c8372a'][i]} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

// ---- payung merah hero ----
// TERTUTUP: ujung emas (y 0,02..0,08) + kanopi lipat (kerucut y 0,05..0,6,
// radius bawah 0,16) + tali pengikat emas (torus y 0,18 — detail "tidak
// pernah dibuka") + gagang kayu (y 0,6..0,85) + hook-J (y 0,85..0,95).
// TERBUKA: kanopi diameter 1,2 m (kerucut y 1,72..1,97, radius bawah 0,6)
// + 8 ruji (kotak tipis dari tengah ke tepi, terlihat dari bawah) +
// gagang kayu (y 1,1..1,85) + hook-J (y 1,05..1,15) + ujung emas (y 1,98).
// Kedua grup dalam satu group di posisi p; skala tertutup = 1-open,
// skala terbuka = open (open dari stage, 0..1).
const UmbrellaProp: React.FC<{p: [number, number, number]; open: number}> = ({p, open}) => {
  const closedK = Math.max(0.02, 1 - open);
  const openK = Math.max(0.02, open);
  return (
    <group position={p} rotation={[-0.1, 0, 0]} name="payung_merah_1000">
      <group scale={closedK}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <coneGeometry args={[0.02, 0.08, 8]} />
          <meshStandardMaterial color="#d4a017" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.32, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.16, 0.55, 12]} />
          <meshStandardMaterial map={canopyTex()} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
        {/* tali pengikat emas — tidak pernah dibuka */}
        <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.165, 0.015, 8, 20]} />
          <meshStandardMaterial color="#d4a017" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.72, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.26, 8]} />
          <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.88, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.05, 0.015, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
        </mesh>
      </group>
      <group scale={openK}>
        <mesh position={[0, 1.85, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.6, 0.25, 16]} />
          <meshStandardMaterial map={canopyTex()} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
        {/* 8 ruji dari tengah ke tepi kanopi */}
        {Array.from({length: 8}, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <group key={i} rotation={[0, -a, 0]}>
              <mesh position={[0.28, 1.8, 0]} rotation={[0, 0, -0.12]}>
                <boxGeometry args={[0.56, 0.015, 0.015]} />
                <meshStandardMaterial color="#4a3220" roughness={0.6} />
              </mesh>
            </group>
          );
        })}
        <mesh position={[0, 1.48, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.75, 8]} />
          <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.08, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.05, 0.015, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.99, 0]}>
          <coneGeometry args={[0.02, 0.06, 8]} />
          <meshStandardMaterial color="#d4a017" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
};

// ---- payung Dodi yang terbalik (kanopi menghadap bawah, ruji menyembul) ----
// Ujung menghadap bawah (y 0,3), kanopi terbalik (kerucut y 0,3..0,8,
// radius atas 0,17), ruji menyembul ke atas (y 0,8..1,0), gagang
// (y 0,8..1,15) + hook-J (y 1,15..1,25).
const UmbrellaDodi: React.FC<{p: [number, number, number]; k: number}> = ({p, k}) => {
  if (k < 0.02) return null;
  return (
    <group position={p} rotation={[-0.12, 0, 0]} scale={k} name="payung_terbalik_1000">
      <mesh position={[0, 0.32, 0]} castShadow>
        <coneGeometry args={[0.02, 0.06, 8]} />
        <meshStandardMaterial color="#d4a017" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.02, 0.5, 12]} />
        <meshStandardMaterial map={canopyTex(true)} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({length: 8}, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <group key={i} rotation={[0, -a, 0]}>
            <mesh position={[0.2, 0.9, 0]} rotation={[0, 0, 0.5]}>
              <boxGeometry args={[0.35, 0.012, 0.012]} />
              <meshStandardMaterial color="#4a3220" roughness={0.6} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.35, 8]} />
        <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.05, 0.015, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
      </mesh>
    </group>
  );
};

export const SetBefore: React.FC<P> = ({f, st, cam}) => (
  <>
    <KampungWorld warung="HALTE" bengkel="KOPI" bengkelBg="#2d6a8a" />
    {/* Z1 halte */}
    <ShelterHalte />
    <Drips f={f} />
    <UmbrellaProp p={st.payung.p} open={st.payung.open} />
    <UmbrellaDodi p={st.payungDodi.p} k={st.payungDodi.k} />
    {/* Z2 jalan depan halte */}
    <Puddles />
    {/* Z3 warung kopi seberang */}
    <WarungKopi />
    {/* Z4 bawah pohon besar */}
    <BigTree />
  </>
);

export const SetAfter: React.FC<P> = () => null;
