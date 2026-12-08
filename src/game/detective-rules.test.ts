import { describe, expect, it } from 'vitest';
import { acidIntensity, eligibleCases, scratchBites, scratchComplete, shuffleCases, solvedCredit, magnetComplete, verifyObservations } from './detective-rules';
import { DETECTIVE_DATA } from './detective-data';

describe('Detective rules', () => {
  it('shuffles cases rather than following catalog order without losing cases', () => {
    const catalog = [{ id: 'quartz' }, { id: 'pyrite' }, { id: 'calcite' }];
    const deck = shuffleCases(catalog, undefined, () => 0);
    expect(deck.map(x => x.id)).toEqual(['pyrite', 'calcite', 'quartz']);
    expect(catalog.map(x => x.id)).toEqual(['quartz', 'pyrite', 'calcite']);
  });
  it('does not repeat the last case when starting a fresh shuffled deck', () => {
    const deck = shuffleCases([{ id: 'quartz' }, { id: 'pyrite' }], 'quartz', () => .99);
    expect(deck[0]?.id).toBe('pyrite');
  });
  it('includes only specimens with actual diagnostic properties', () => {
    expect(eligibleCases([{ id: 'quartz' }, { id: 'unknown' }])).toEqual([{ id: 'quartz' }]);
  });
  it('requires a manual stroke rather than a click for scratch testing', () => {
    expect(scratchComplete(0, 210)).toBe(false);
    expect(scratchComplete(100, 210)).toBe(false);
    expect(scratchComplete(140, 210)).toBe(true);
  });
  it('a harder reference scratches while a softer one does not', () => {
    expect(scratchBites(3.5, 3)).toBe(true);
    expect(scratchBites(2.5, 3)).toBe(false);
  });
  it('a strongly reacting specimen fizzes strongly', () => {
    expect(acidIntensity('vigorous', false)).toBe('strong');
  });
  it('dolomite only fizzes weakly after a scratch actually produces powder', () => {
    expect(acidIntensity('powder_only', scratchBites(2.5, 3.5))).toBe('none');
    expect(acidIntensity('powder_only', scratchBites(5.5, 3.5))).toBe('weak');
  });
  it('an inert specimen never fizzes', () => {
    expect(acidIntensity('none', true)).toBe('none');
  });
  it('giving up does not earn solved credit', () => {
    expect(solvedCredit('given-up')).toBe(0);
    expect(solvedCredit('identified')).toBe(1);
  });
  it('every detective specimen has an explicit luster simulation', () => {
    for (const specimen of Object.values(DETECTIVE_DATA)) expect(specimen.lusterCategory).toBeTruthy();
  });
  it('requires dragging the magnet near the specimen, not clicking or dragging away', () => {
    expect(magnetComplete(0, true)).toBe(false);
    expect(magnetComplete(100, false)).toBe(false);
    expect(magnetComplete(100, true)).toBe(true);
  });
  it('checks all three dropdown selections against the simulated surfaces', () => {
    const calcite = DETECTIVE_DATA['calcite'];
    if (!calcite) throw new Error('Missing calcite');
    const checks = verifyObservations(calcite, { luster: 'Vitreous (glassy)', cleavage: 'Rhombohedral (3 oblique directions)', fracture: 'None observed' });
    expect(checks.map(check => check.status)).toEqual(['correct', 'correct', 'correct']);
    expect(verifyObservations(calcite, { luster: 'Metallic', cleavage: 'None', fracture: 'Uneven' }).map(check => check.status)).toEqual(['incorrect', 'incorrect', 'incorrect']);
  });
  it('leaves unknown selections unrecorded rather than awarding correctness', () => {
    const hematite = DETECTIVE_DATA['hematite'];
    if (!hematite) throw new Error('Missing hematite');
    const checks = verifyObservations(hematite, { luster: '', cleavage: '', fracture: '' });
    expect(checks.map(check => check.status)).toEqual(['unrecorded', 'unrecorded', 'unrecorded']);
    expect(checks.map(check => check.expected)).toEqual(['Metallic', 'None', 'Uneven']);
  });
});