/** Superpower effects: energy beams, impact bursts, auras, shields and flight trails.
 *  Pure functions of their state (no randomness at render time). All unlit, so they
 *  read as glowing light at day or night, and each one adds a little real light. */
import React, { useMemo } from "react";
import * as THREE from "three";
import type { V3 } from "./layout";

export type Beam = { from: V3; to: V3; color: string; width?: number; t?: number; on?: number };
export type Burst = { at: V3; color: string; r?: number; k: number }; // k 0..1: grows and fades
export type Aura = { at: V3; color: string; r?: number; on?: number; t?: number };
export type Shield = { at: V3; color: string; r?: number; on?: number; crack?: number };
export type Trail = { from: V3; to: V3; color: string; on?: number };
export type PowerFx = { beams?: Beam[]; bursts?: Burst[]; auras?: Aura[]; shields?: Shield[]; trails?: Trail[] };

/** Coloured, see-through and unlit. Normal blending keeps the colour readable on a bright
 *  day (additive light washes to white); only the thin hot cores are additive. */
const glow = (color: string, opacity: number) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false });
const hot = (color: string, opacity: number) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });

const up = new THREE.Vector3(0, 1, 0);
const between = (a: V3, b: V3) => {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const dir = vb.clone().sub(va);
  const q = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
  return { mid, len: dir.length(), q };
};

const BeamMesh: React.FC<{ b: Beam }> = ({ b }) => {
  const on = b.on ?? 1;
  const w = (b.width ?? 0.28) * (0.85 + Math.sin((b.t ?? 0) * 40) * 0.15);
  const { mid, len, q } = useMemo(() => between(b.from, b.to), [b.from, b.to]);
  const core = useMemo(() => hot("#ffffff", 0.7), []);
  const halo = useMemo(() => glow(b.color, 0.75), [b.color]);
  const outer = useMemo(() => glow(b.color, 0.18), [b.color]);
  if (on <= 0) return null;
  return (
    <group position={mid} quaternion={q}>
      <mesh material={core} scale={[w * 0.3 * on, len, w * 0.3 * on]}>
        <cylinderGeometry args={[1, 1, 1, 10, 1, true]} />
      </mesh>
      <mesh material={halo} scale={[w * on, len, w * on]}>
        <cylinderGeometry args={[1, 1, 1, 12, 1, true]} />
      </mesh>
      <mesh material={outer} scale={[w * 1.6 * on, len, w * 1.6 * on]}>
        <cylinderGeometry args={[1, 1, 1, 12, 1, true]} />
      </mesh>
      <pointLight color={b.color} intensity={12 * on} distance={len + 8} decay={1.6} />
    </group>
  );
};

const BurstMesh: React.FC<{ b: Burst }> = ({ b }) => {
  const r = (b.r ?? 2) * (0.3 + b.k * 1.0);
  const fade = Math.max(0, 1 - b.k);
  const core = useMemo(() => hot("#ffffff", 1), []);
  const halo = useMemo(() => glow(b.color, 1), [b.color]);
  const bits = useMemo(() => glow(b.color, 1), [b.color]);
  core.opacity = fade * 0.8;
  halo.opacity = fade * 0.4;
  bits.opacity = fade * 0.95;
  if (fade <= 0) return null;
  return (
    <group position={b.at}>
      <mesh material={core} scale={r * 0.3}>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>
      <mesh material={halo} scale={r}>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const e = 0.6 + ((i * 37) % 10) / 20;
        return (
          <mesh key={i} material={bits} position={[Math.cos(a) * r * e, Math.sin(a * 1.7) * r * 0.5, Math.sin(a) * r * e]} rotation={[a, a * 2, 0]} scale={r * 0.16}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        );
      })}
      <pointLight color={b.color} intensity={20 * fade} distance={r * 6} decay={1.6} />
    </group>
  );
};

const AuraMesh: React.FC<{ a: Aura }> = ({ a }) => {
  const on = a.on ?? 1;
  const r = (a.r ?? 2.4) * (1 + Math.sin((a.t ?? 0) * 6) * 0.06);
  const m1 = useMemo(() => glow(a.color, 0.2), [a.color]);
  const m2 = useMemo(() => glow(a.color, 0.08), [a.color]);
  if (on <= 0) return null;
  return (
    <group position={[a.at[0], a.at[1] + r * 0.9, a.at[2]]}>
      <mesh material={m1} scale={[r * 0.8 * on, r * 1.3 * on, r * 0.8 * on]}>
        <sphereGeometry args={[1, 18, 14]} />
      </mesh>
      <mesh material={m2} scale={[r * 1.1 * on, r * 1.6 * on, r * 1.1 * on]}>
        <sphereGeometry args={[1, 18, 14]} />
      </mesh>
      <pointLight color={a.color} intensity={8 * on} distance={r * 5} decay={1.6} />
    </group>
  );
};

const ShieldMesh: React.FC<{ s: Shield }> = ({ s }) => {
  const on = s.on ?? 1;
  const r = s.r ?? 3.5;
  const m = useMemo(() => glow(s.color, 0.16), [s.color]);
  const wire = useMemo(() => new THREE.MeshBasicMaterial({ color: s.color, wireframe: true, transparent: true, opacity: 0.75, toneMapped: false }), [s.color]);
  if (on <= 0) return null;
  const crack = s.crack ?? 0;
  return (
    <group position={[s.at[0], s.at[1] + r * 0.4, s.at[2]]} scale={on}>
      <mesh material={m} scale={r}>
        <sphereGeometry args={[1, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
      </mesh>
      <mesh material={wire} scale={r * 1.01} rotation={[0, crack * 0.4, 0]}>
        <icosahedronGeometry args={[1, 1 + Math.round(crack * 2)]} />
      </mesh>
    </group>
  );
};

const TrailMesh: React.FC<{ tr: Trail }> = ({ tr }) => {
  const on = tr.on ?? 1;
  const { mid, len, q } = useMemo(() => between(tr.from, tr.to), [tr.from, tr.to]);
  const m = useMemo(() => glow(tr.color, 0.45), [tr.color]);
  if (on <= 0) return null;
  return (
    <group position={mid} quaternion={q}>
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh key={i} material={m} position={[x, 0, i === 1 ? 0.4 : 0]} scale={[0.12 * on, len, 0.12 * on]}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
    </group>
  );
};

export const Powers: React.FC<{ fx: PowerFx }> = ({ fx }) => (
  <group>
    {(fx.beams ?? []).map((b, i) => <BeamMesh key={`b${i}`} b={b} />)}
    {(fx.bursts ?? []).map((b, i) => <BurstMesh key={`x${i}`} b={b} />)}
    {(fx.auras ?? []).map((a, i) => <AuraMesh key={`a${i}`} a={a} />)}
    {(fx.shields ?? []).map((s, i) => <ShieldMesh key={`s${i}`} s={s} />)}
    {(fx.trails ?? []).map((tr, i) => <TrailMesh key={`t${i}`} tr={tr} />)}
  </group>
);
