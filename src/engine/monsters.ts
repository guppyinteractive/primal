// Monster profiles: rules that belong to one monster and change the fight's flow
// on their own, so the table doesn't have to remember them or tick options.
// Add a rule here only with the engine code and tests that apply it.
// Rulebook p. 95 covers the tracks and tokens. Profiles are looked up by the
// fight's monster name, ignoring case and a leading "the".

/** Rules for one stance of a monster, from its stance card and the cards that come with it. */
export interface StanceRules {
  /** Damage per wound is "−": damage stays on the card and doesn't become wounds. */
  noWounds?: boolean;
  /** At the end of the round the monster heals half its damage (rounded down). */
  healHalf?: boolean;
  /** A card collecting counters; at the target the stance completes and the card goes. */
  counter?: { label: string; perPlayer: (tier: number | null) => number };
}

export interface MonsterProfile {
  /** Starts with a Hardening track (p. 95). */
  hardening?: boolean;
  /** Starts with a Charge track (p. 95). */
  charge?: boolean;
  /** Has a Storm track, which sets its attack damage (p. 100). */
  storm?: boolean;
  /** How many stance cards it has, when not 3. */
  stanceCount?: number;
  /** Cards put Dust tokens on the board; they come off at the end of each round (p. 95). */
  dust?: boolean;
  /** The fight needs the difficulty tier (a rule depends on it). */
  needsTier?: boolean;
  /** Rules by stance label ("I", "II", "III"). */
  stances?: Record<string, StanceRules>;
}

export const PROFILES: Record<string, MonsterProfile> = {
  Toramat: { hardening: true, dust: true },
  Dygorax: { hardening: true, dust: true },
  Jekoros: { charge: true },
  'The Awakened': { storm: true, stanceCount: 5 },
  // Stance II: damage can't become wounds, a peril heals half of it each round,
  // and a card counts hunters in the rear sector (2 × players, 3 × on tier 3)
  // to end the stance. Stance III then turns the damage into wounds.
  Korowon: {
    needsTier: true,
    stances: {
      II: {
        noWounds: true,
        healHalf: true,
        counter: { label: 'Rear sector', perPlayer: (tier) => (tier === 3 ? 3 : 2) },
      },
    },
  },
};

const NONE: MonsterProfile = {};

const key = (name: string) => name.trim().toLowerCase().replace(/^the\s+/, '');

/** The name of the profiled monster this refers to, or null. */
export function profileName(monster: string): string | null {
  return Object.keys(PROFILES).find((m) => key(m) === key(monster)) ?? null;
}

/** The profile for a monster name, or an empty one. */
export function profileFor(monster: string): MonsterProfile {
  return PROFILES[profileName(monster) ?? ''] ?? NONE;
}

/** The monsters whose profile has this flag, in profile order (for setup notes). */
export function monstersWith(flag: 'hardening' | 'charge' | 'dust'): string[] {
  return Object.keys(PROFILES).filter((m) => PROFILES[m][flag]);
}

/** Rules for a monster's stance, or none. */
export function stanceRulesFor(monster: string, label: string | undefined): StanceRules {
  return (label !== undefined && profileFor(monster).stances?.[label]) || {};
}
