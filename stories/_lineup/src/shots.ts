/**
 * Roster preview: every hero and villain, their fight moves and powers, plus the
 * subscribe reminder. Not a story. It borrows Never Answer Your Shadow's timeline so
 * `python3 tools/build.py stills _lineup en <names>` can render it:
 * copy stories/never-answer-your-shadow/build/en/timeline.json to build/en/ first.
 */
import { HEROES, VILLAINS } from "../../../src/world/roster";
import type { Frame, Shot, V3 } from "../../../src/engine/kit";

const DAY = { evil: 0, fog: 0, dusk: 0 };
const STORM = { evil: 0.85, fog: 0.15, dusk: 0, palette: "violet" as const };
const S = HEROES.stormbolt, L = HEROES.luma, C = HEROES.cinder, T = HEROES.tidebreaker;
const G = VILLAINS.gloom, R = VILLAINS.rustking, F = VILLAINS.frostfang, Q = VILLAINS.hollowqueen;
const fist = (at: V3, dir: 1 | -1, h = 2.3): V3 => [at[0], at[1] + h, at[2] + dir * 1.4];

const frames: Shot[] = [
  // the four heroes
  ({ t }) => ({
    ...DAY,
    cam: { pos: [0, 3.4, 30], look: [0, 2.4, 15], fov: 46 },
    actors: [S, L, C, T].map((h, i) => ({ look: h.look, anim: "idle", at: [-3.3 + i * 2.2, 0, 15 - (i % 2) * 1.6] as V3, yaw: 0, mood: "smile", t: t + i })),
    focus: [0, 0, 15],
  }),
  // the four villains
  ({ t }) => ({
    ...STORM,
    cam: { pos: [0, 3.6, 31], look: [0, 2.6, 15], fov: 46 },
    actors: [G, R, F, Q].map((v, i) => ({ look: v.look, anim: "idle", at: [-3.5 + i * 2.35, 0, 15 - (i % 2) * 1.6] as V3, yaw: 0, mood: "angry", t: t + i, scale: v.scale })),
    focus: [0, 0, 15],
  }),
  // Stormbolt flies down the street, lightning trail behind
  ({ t }) => {
    const at: V3 = [0, 7, 60];
    return {
      ...DAY,
      cam: { pos: [5, 8.5, 50], look: [0, 7.8, 60], fov: 50 },
      actors: [{ look: S.look, anim: "fly", at, yaw: Math.PI, t }],
      fx: { trails: [{ from: [0, 8.2, 61], to: [0, 8.2, 80], color: S.power }] },
      focus: [0, 0, 60],
    };
  },
  // Luma's shield takes Doctor Gloom's shadow beam
  ({ t }) => {
    const l: V3 = [-3, 0, 15], g: V3 = [6, 0, 9];
    return {
      ...STORM,
      cam: { pos: [-6, 4, 26], look: [1, 2.6, 12], fov: 52 },
      actors: [
        { look: L.look, anim: "guard", at: l, yaw: 2.2, t, mood: "angry" },
        { look: G.look, anim: "blast", at: g, yaw: -1.0, t, mood: "angry", scale: G.scale },
      ],
      fx: {
        beams: [{ from: [g[0] - 1.1, 2.6, g[2] + 0.8], to: [l[0] + 2.2, 2.2, l[2] - 1.2], color: G.power, t }],
        shields: [{ at: l, color: L.power, r: 3.2 }],
        bursts: [{ at: [l[0] + 2.4, 2.2, l[2] - 1.3], color: G.power, r: 1.6, k: (t * 2) % 1 }],
      },
      focus: [0, 0, 12],
    };
  },
  // Cinder blasts fire, Frostfang knocked back
  ({ t }) => {
    const c: V3 = [-1.2, 0, 20], f: V3 = [1.0, 1.4, 11];
    return {
      ...DAY,
      dusk: 0.6,
      cam: { pos: [-3.2, 3.4, 27], look: [0, 2.6, 14], fov: 50 },
      actors: [
        { look: C.look, anim: "blast", at: c, yaw: Math.PI - 0.24, t, mood: "angry" },
        { look: F.look, anim: "fall", at: f, yaw: 0.24, t, mood: "scared", scale: F.scale },
      ],
      fx: {
        beams: [{ from: [c[0] + 0.3, 2.5, c[2] - 1.2], to: [f[0], 3.4, f[2] + 0.8], color: C.power, width: 0.38, t }],
        auras: [{ at: c, color: C.power, r: 2.2, t }],
        bursts: [{ at: [f[0], 3.4, f[2] + 0.8], color: C.power, r: 2.4, k: 0.35 }],
      },
      focus: [0, 0, 15],
    };
  },
  // Tidebreaker's water jet against the Rust King
  ({ t }) => {
    const w: V3 = [-2.4, 0, 15], r: V3 = [2.4, 0, 15];
    return {
      ...STORM,
      cam: { pos: [0, 3.4, 31], look: [0, 2.6, 15], fov: 46 },
      actors: [
        { look: T.look, anim: "blast", at: w, yaw: 1.5, t, mood: "angry" },
        { look: R.look, anim: "guard", at: r, yaw: -1.5, t, mood: "angry", scale: R.scale },
      ],
      fx: { beams: [{ from: [w[0] + 1.3, 2.5, w[2]], to: [r[0] - 1.1, 2.8, r[2]], color: T.power, width: 0.45, t }], bursts: [{ at: [r[0] - 1.1, 2.8, r[2]], color: T.power, r: 1.4, k: 0.4 }] },
      focus: [0, 0, 14],
    };
  },
  // Stormbolt punches the Hollow Queen
  ({ t }) => {
    const s: V3 = [-1.4, 0, 15], q: V3 = [1.6, 0, 15];
    return {
      ...STORM,
      cam: { pos: [1.5, 3.2, 24.5], look: [0.2, 2.5, 15], fov: 46 },
      actors: [
        { look: S.look, anim: "punch", at: s, yaw: 1.4, t: 0.12, mood: "angry" },
        { look: Q.look, anim: "fall", at: q, yaw: -1.4, t, mood: "scared", scale: Q.scale },
      ],
      fx: { bursts: [{ at: [0.4, 2.7, 15], color: S.power, r: 1.4, k: 0.3 }] },
      shake: 0.3,
      focus: [0, 0, 15],
    };
  },
  // Cinder's hero landing, flame aura, at night
  ({ t }) => {
    const c: V3 = [0, 0, 16];
    return {
      evil: 1,
      fog: 0.1,
      dark: 0.6,
      palette: "night",
      cam: { pos: [0, 1.8, 23], look: [0, 1.6, 16], fov: 48 },
      actors: [{ look: C.look, anim: "land", at: c, yaw: 0, t, mood: "angry" }],
      fx: { auras: [{ at: c, color: C.power, r: 2.4, t }], bursts: [{ at: [0, 0.4, 16], color: C.power, r: 3, k: 0.55 }] },
      focus: c,
    };
  },
];

const names = ["sunsetTown", "longShadows", "shadowWhisper", "shadowFace", "dragDown", "lampOn", "plazaRise", "threeAnswer"];
export const SHOTS: Record<string, Shot> = new Proxy({} as Record<string, Shot>, {
  get: (_o, key: string) => frames[Math.max(0, names.indexOf(key)) % frames.length] as (c: { t: number; d: number; k: number }) => Frame,
});
