import { describe, expect, it } from 'vitest';
import { attackDamage, blankStance, changeBonus, changeStorm, createFight, gainStruggle, revealStance, stanceLabels, type Fight } from './fight';
import { profileName } from './monsters';

const start = () => createFight({ monster: 'The Awakened', players: 2 });
const reveal = (f: Fight) => revealStance(f, blankStance(f)).fight;

describe('The Awakened (monster profile)', () => {
  it('is found with or without "the"', () => {
    expect(profileName(' awakened')).toBe('The Awakened');
    expect(profileName('the awakened')).toBe('The Awakened');
  });

  it('has five stances; other monsters keep three', () => {
    let f = start();
    for (const label of ['I', 'II', 'III', 'IV', 'V', 'V']) {
      f = reveal(f);
      expect(f.stances.at(-1)!.label).toBe(label);
    }
    expect(stanceLabels('Vyraxen')).toEqual(['I', 'II', 'III']);
    expect(createFight({ monster: 'Vyraxen', players: 2 }).storm).toBeNull();
  });

  it('takes its attack damage from the storm level (p. 100)', () => {
    let f = reveal(start());
    const seen = [attackDamage(f)];
    for (let i = 0; i < 9; i++) seen.push(attackDamage((f = changeStorm(f, 1).fight)));
    expect(seen).toEqual([4, 4, 5, 5, 5, 6, 6, 6, 8, 8]);
    expect(changeStorm(f, 1).fight.storm).toBe(10);
    expect(changeStorm(f, -20).fight.storm).toBe(1);
  });

  it('unleashes for the storm damage plus bonus tokens', () => {
    const f = changeBonus(changeStorm(reveal(start()), 2).fight, 1).fight;
    expect(gainStruggle(f, 6).events).toContainEqual({ kind: 'unleash', damageValue: 6, resetTo: 2 });
  });
});
