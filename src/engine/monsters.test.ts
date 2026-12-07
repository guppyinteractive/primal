import { describe, expect, it } from 'vitest';
import { monstersWith, profileFor } from './monsters';

describe('profileFor', () => {
  it('finds a monster by name, ignoring case and spaces', () => {
    expect(profileFor(' toramat ')).toEqual({ hardening: true, dust: true });
    expect(profileFor('Jekoros').charge).toBe(true);
  });

  it('gives an empty profile for other monsters and made-up names', () => {
    expect(profileFor('Vyraxen')).toEqual({});
    expect(profileFor('Big Lizard')).toEqual({});
    expect(profileFor('')).toEqual({});
  });
});

describe('monstersWith', () => {
  it('lists the monsters with a track or token, in profile order', () => {
    expect(monstersWith('hardening')).toEqual(['Toramat', 'Dygorax']);
    expect(monstersWith('charge')).toEqual(['Jekoros']);
    expect(monstersWith('dust')).toEqual(['Toramat', 'Dygorax']);
  });
});
