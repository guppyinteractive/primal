// Monster profiles: rules that belong to one monster and change the fight's flow
// on their own, so the table doesn't have to remember them or tick options.
// Add a rule here only with the engine code and tests that apply it.
// Rulebook p. 95 covers the tracks and tokens. Profiles are looked up by the
// fight's monster name (a trophy monster, matched ignoring case).

import { trophyFor } from '../shared/game';

export interface MonsterProfile {
  /** Starts with a Hardening track (p. 95). */
  hardening?: boolean;
  /** Starts with a Charge track (p. 95). */
  charge?: boolean;
  /** Cards put Dust tokens on the board; they come off at the end of each round (p. 95). */
  dust?: boolean;
}

export const PROFILES: Record<string, MonsterProfile> = {
  Toramat: { hardening: true, dust: true },
  Dygorax: { hardening: true, dust: true },
  Jekoros: { charge: true },
};

const NONE: MonsterProfile = {};

/** The profile for a monster name, or an empty one. */
export function profileFor(monster: string): MonsterProfile {
  return PROFILES[trophyFor(monster) ?? ''] ?? NONE;
}

/** The monsters whose profile has this flag, in profile order (for setup notes). */
export function monstersWith(flag: 'hardening' | 'charge' | 'dust'): string[] {
  return Object.keys(PROFILES).filter((m) => PROFILES[m][flag]);
}
