/**
 * The town's heroes and villains: one fixed cast, so viewers recognise them across
 * episodes. Every name and design here is original to this channel.
 *
 * Use them in shots as `{ look: HEROES.stormbolt.look, anim: "fly", ... }` and their
 * power colour for effects: `fx: { beams: [{ from, to, color: HEROES.stormbolt.power }] }`.
 *
 * Matchups: each villain's weakness is one hero's power, so team-ups and rematches
 * have a reason. A villain can still be beaten by a hero whose power does not match,
 * through a trick (that makes a good episode).
 */
import type { Look } from "./Avatar";

export type Character = {
  name: string; // on-screen and spoken name
  secret?: string; // the hero's everyday name
  look: Look;
  power: string; // effect colour for beams, bursts, auras
  powers: string; // what they can do, for the writer
  weakness: string;
  bio: string; // origin, one or two lines
  catchphrase?: string;
  scale?: number; // default avatar scale 0.62
};

export const HEROES = {
  stormbolt: {
    name: "Stormbolt",
    secret: "Kai, the boy from the bike shop",
    look: { skin: "#f2c9a0", hair: "#f3cf5a", hairStyle: "spiky", top: "#1f4fd1", shirt: "#ffe23a", topKind: "suit", pants: "#1a2a66", shoes: "#ffe23a", emblem: "bolt", cape: "#ffd21a", mask: "#11204f", gloves: "#ffe23a" },
    power: "#7fd8ff",
    powers: "Lightning bolts from his hands, super speed (leaves blue streaks), flies short hops.",
    weakness: "Water shorts him out; he runs out of charge if he uses too much speed.",
    bio: "Struck by lightning on the clock tower the night it stopped. Now he hears every clock in town tick.",
    catchphrase: "Faster than thunder!",
  },
  luma: {
    name: "Luma",
    secret: "Mira, the lighthouse keeper's daughter",
    look: { skin: "#e8b48c", hair: "#5a3a22", hairStyle: "long", top: "#f4f4ff", shirt: "#7a4cff", topKind: "suit", pants: "#5b3cc4", shoes: "#f4f4ff", emblem: "star", cape: "#7a4cff", mask: "#5b3cc4", gloves: "#f4f4ff" },
    power: "#c9a6ff",
    powers: "Shields of hard light (domes and walls), blinding flashes, hovers.",
    weakness: "Her shields crack when she is afraid; total darkness drains her.",
    bio: "Fell asleep inside the lighthouse lamp as a child. She woke up glowing.",
    catchphrase: "Light holds the line!",
  },
  cinder: {
    name: "Cinder",
    secret: "Theo, the baker's son",
    look: { skin: "#c98e64", hair: "#2b1d14", hairStyle: "short", top: "#d8341f", shirt: "#ffb020", topKind: "suit", pants: "#3a1a14", shoes: "#ffb020", emblem: "flame", gloves: "#ffb020", mask: "#3a1a14" },
    power: "#ff7a1a",
    powers: "Fire blasts, a flame aura, rockets upward on fire from his boots.",
    weakness: "Cold and rain put his fire out; his temper makes him reckless.",
    bio: "The bakery oven exploded and he walked out of the fire without a scratch.",
    catchphrase: "Turn up the heat!",
  },
  tidebreaker: {
    name: "Tidebreaker",
    secret: "Ada, the fountain cleaner",
    look: { skin: "#a8714d", hair: "#1b1b1b", hairStyle: "long", top: "#0f8fa8", shirt: "#bff6ff", topKind: "suit", pants: "#0a4a63", shoes: "#bff6ff", emblem: "wave", cape: "#0a4a63", gloves: "#bff6ff" },
    power: "#3fd9ff",
    powers: "Water jets and waves from any pipe or fountain, water shields, rides geysers.",
    weakness: "Far from water she is just strong; heat and drought weaken her.",
    bio: "Pulled into the plaza fountain by something that lived in it. It gave her its power and vanished.",
    catchphrase: "The tide always turns!",
  },
} satisfies Record<string, Character>;

export const VILLAINS = {
  gloom: {
    name: "Doctor Gloom",
    look: { skin: "#4a3f5c", hair: "#140f1c", hairStyle: "bald", top: "#1a1226", shirt: "#7dff6a", topKind: "suit", pants: "#120c1b", shoes: "#2a1f3a", emblem: "eye", cape: "#2a0f3d", eyes: "#7dff6a", gloves: "#2a1f3a", horns: "#120c1b" },
    power: "#7dff6a",
    powers: "Shadow beams, turns people's shadows against them, spreads darkness over streets.",
    weakness: "Bright light (Luma) burns his shadows away.",
    bio: "The town's old scientist who tried to bottle darkness. The bottle opened him instead.",
    catchphrase: "Every light goes out.",
    scale: 0.7,
  },
  rustking: {
    name: "The Rust King",
    look: { skin: "#8a5a3a", hair: "#5a3a22", hairStyle: "bald", top: "#7a4a2a", shirt: "#ff9a3a", topKind: "suit", pants: "#4a3020", shoes: "#5a3a22", emblem: "gear", eyes: "#ff9a3a", gloves: "#a9b0b8", helmet: "#8a5a3a", horns: "#a9b0b8" },
    power: "#ff9a3a",
    powers: "Controls metal and machines: cars, siren poles, the clock tower's gears. Throws scrap.",
    weakness: "Water (Tidebreaker) rusts him solid; magnets pull his armour apart.",
    bio: "A junkyard mechanic who wanted machines to obey him. They did. Then they rebuilt him.",
    catchphrase: "Everything breaks. I decide when.",
    scale: 0.8,
  },
  frostfang: {
    name: "Frostfang",
    look: { skin: "#cfe6ff", hair: "#ffffff", hairStyle: "spiky", top: "#8ec9ff", shirt: "#ffffff", topKind: "suit", pants: "#3a6fa8", shoes: "#ffffff", emblem: "diamond", cape: "#d8f0ff", eyes: "#4af0ff", horns: "#ffffff", gloves: "#ffffff" },
    power: "#9ff3ff",
    powers: "Freezes streets and people solid, ice spikes from the ground, a blizzard that hides her.",
    weakness: "Fire (Cinder) melts her armour; she cracks when she shouts.",
    bio: "Lost in the hills in the worst winter the town ever had. Something in the snow kept her alive.",
    catchphrase: "Hold still. Forever.",
    scale: 0.7,
  },
  hollowqueen: {
    name: "The Hollow Queen",
    look: { skin: "#e6d6f0", hair: "#1b1b1b", hairStyle: "long", top: "#2a0f2f", shirt: "#ff4ad8", topKind: "suit", pants: "#1a0a1f", shoes: "#ff4ad8", emblem: "moon", cape: "#140614", eyes: "#ff4ad8", gloves: "#1a0a1f" },
    power: "#ff4ad8",
    powers: "Mind control through a humming song (townsfolk walk like sleepwalkers), pink hypnotic rings.",
    weakness: "Loud noise breaks her song (Stormbolt's thunder); anyone who covers their ears is safe.",
    bio: "A singer nobody came to hear. Now everyone listens.",
    catchphrase: "Shhh. Listen to me.",
    scale: 0.66,
  },
} satisfies Record<string, Character>;

export type HeroId = keyof typeof HEROES;
export type VillainId = keyof typeof VILLAINS;
