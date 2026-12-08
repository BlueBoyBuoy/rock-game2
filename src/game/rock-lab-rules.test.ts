import { describe, expect, it } from 'vitest';
import { specimens } from './game-data';
import { ROCK_LAB_DATA } from './rock-lab-data';
import {
  eligibleRockCases,
  evaluateEnvironmentSelection,
  glassScratchComplete,
  rollIsPorphyritic,
  rubCohesionComplete,
  verifyIgneousObservations,
  verifyMetamorphicObservations,
  verifySedimentaryObservations,
} from './rock-lab-rules';

describe('Rock Lab rules & data', () => {
  it('filters eligibleRockCases to only the 18 rock specimens and excludes all minerals', () => {
    const rocks = eligibleRockCases(specimens);
    expect(rocks.length).toBe(18);
    expect(rocks.every((r) => r.kind !== 'Mineral')).toBe(true);
    expect(rocks.every((r) => r.id in ROCK_LAB_DATA)).toBe(true);
  });

  it('requires dragging/rubbing rather than a zero-distance click for cohesion and glass scratch', () => {
    expect(rubCohesionComplete(0, 200)).toBe(false);
    expect(rubCohesionComplete(120, 200)).toBe(true);
    expect(glassScratchComplete(0, 220)).toBe(false);
    expect(glassScratchComplete(130, 220)).toBe(true);
  });

  it('rolls porphyritic textures rarely and only for phaneritic/aphanitic rocks', () => {
    expect(rollIsPorphyritic('glassy', () => 0.01)).toBe(false);
    expect(rollIsPorphyritic('vesicular', () => 0.01)).toBe(false);
    expect(rollIsPorphyritic('aphanitic', () => 0.1)).toBe(true);
    expect(rollIsPorphyritic('aphanitic', () => 0.5)).toBe(false);
  });

  it('verifies igneous observations including porphyry check and pumice buoyancy', () => {
    const pumice = ROCK_LAB_DATA['pumice'];
    if (!pumice) throw new Error('Missing pumice');
    const checks = verifyIgneousObservations(pumice, {
      texture: 'vesicular',
      porphyry: 'non-porphyritic',
      expectedPorphyritic: false,
      density: 'floats',
      silica: 'felsic',
    });
    expect(checks.map((c) => c.status)).toEqual(['correct', 'correct', 'correct', 'correct']);

    const wrong = verifyIgneousObservations(pumice, {
      texture: 'phaneritic',
      porphyry: 'porphyritic',
      expectedPorphyritic: false,
      density: 'sinks',
      silica: 'mafic',
    });
    expect(wrong.map((c) => c.status)).toEqual(['incorrect', 'incorrect', 'incorrect', 'incorrect']);
  });

  it('verifies sedimentary clastic and chemical observations', () => {
    const breccia = ROCK_LAB_DATA['breccia'];
    const chert = ROCK_LAB_DATA['chert'];
    if (!breccia || !chert) throw new Error('Missing sedimentary test data');

    expect(
      verifySedimentaryObservations(breccia, {
        origin: 'clastic',
        clast: 'coarse-angular',
        acidTested: false,
        glassTested: false,
      }).map((c) => c.status),
    ).toEqual(['correct', 'correct']);

    expect(
      verifySedimentaryObservations(chert, {
        origin: 'chemical',
        clast: '',
        acidTested: true,
        glassTested: true,
      }).map((c) => c.status),
    ).toEqual(['correct', 'correct', 'correct']);
  });

  it('verifies metamorphic foliated, non-foliated, and metamorphic grade observations', () => {
    const gneiss = ROCK_LAB_DATA['gneiss'];
    const marble = ROCK_LAB_DATA['marble'];
    if (!gneiss || !marble) throw new Error('Missing metamorphic test data');

    expect(
      verifyMetamorphicObservations(gneiss, {
        structure: 'foliated',
        metamorphicGrade: 'high',
        foliationGrade: 'gneissic-banding',
        acidTested: false,
        glassTested: false,
      }).map((c) => c.status),
    ).toEqual(['correct', 'correct', 'correct']);

    expect(
      verifyMetamorphicObservations(marble, {
        structure: 'non-foliated',
        metamorphicGrade: 'low-intermediate',
        foliationGrade: '',
        acidTested: true,
        glassTested: true,
      }).map((c) => c.status),
    ).toEqual(['correct', 'correct', 'correct', 'correct']);
  });

  it('evaluates depositional environment selections for exact, partial, and penalized matches', () => {
    const exact = evaluateEnvironmentSelection(['riverbed', 'beach'], ['riverbed', 'beach']);
    expect(exact.tier).toBe('exact');
    expect(exact.score).toBe(1);
    expect(exact.zoneResults.map((r) => r.status)).toEqual(['matched', 'matched']);

    const partialWithWrong = evaluateEnvironmentSelection(['riverbed', 'deep-ocean'], ['riverbed', 'beach']);
    expect(partialWithWrong.tier).toBe('partial');
    expect(partialWithWrong.score).toBe(0.25);
    expect(partialWithWrong.zoneResults.find((r) => r.zone === 'riverbed')?.status).toBe('matched');
    expect(partialWithWrong.zoneResults.find((r) => r.zone === 'beach')?.status).toBe('missed');
    expect(partialWithWrong.zoneResults.find((r) => r.zone === 'deep-ocean')?.status).toBe('incorrect');
  });
});
