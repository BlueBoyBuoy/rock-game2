import {
  ROCK_LAB_DATA,
  IGNEOUS_TEXTURE_OPTIONS,
  IGNEOUS_SILICA_OPTIONS,
  METAMORPHIC_GRADE_OPTIONS,
  DEPOSITIONAL_ZONES,
  type RockLabProfile,
  type IgneousTexture,
  type PorphyryCheck,
  type IgneousSilicaClass,
  type SedimentaryOrigin,
  type ClastProfile,
  type DepositionalZone,
  type MetamorphicStructure,
  type FoliationGrade,
  type MetamorphicGrade,
} from './rock-lab-data';
import type { SpecimenQuestion } from './game-data';

export function eligibleRockCases<T extends { id: string; kind: SpecimenQuestion['kind'] }>(items: readonly T[]): T[] {
  return items.filter((item) => item.kind !== 'Mineral' && item.id in ROCK_LAB_DATA);
}

export function rubCohesionComplete(distance: number, rockWidth: number): boolean {
  return rockWidth > 0 && distance >= rockWidth * 0.6;
}

export function glassScratchComplete(distance: number, plateWidth: number): boolean {
  return plateWidth > 0 && distance >= plateWidth * 0.55;
}

export type RockObservationCheck = {
  property: string;
  selected: string;
  expected: string;
  status: 'correct' | 'incorrect' | 'unrecorded';
};

export function rollIsPorphyritic(texture: IgneousTexture | undefined, random = Math.random): boolean {
  if (texture !== 'phaneritic' && texture !== 'aphanitic') return false;
  return random() < 0.25;
}

export function verifyIgneousObservations(
  profile: RockLabProfile,
  selections: {
    texture: IgneousTexture | '';
    porphyry?: PorphyryCheck | '';
    expectedPorphyritic?: boolean;
    density: 'floats' | 'sinks' | '';
    silica: IgneousSilicaClass | '';
  },
): RockObservationCheck[] {
  const expectedTexture = IGNEOUS_TEXTURE_OPTIONS.find((o) => o.value === profile.igneousTexture)?.label ?? '';
  const selectedTexture = IGNEOUS_TEXTURE_OPTIONS.find((o) => o.value === selections.texture)?.label ?? '';

  const expectedPorphyry = selections.expectedPorphyritic ? 'Porphyritic' : 'Non-porphyritic';
  const selectedPorphyry =
    selections.porphyry === 'porphyritic'
      ? 'Porphyritic'
      : selections.porphyry === 'non-porphyritic'
        ? 'Non-porphyritic'
        : '';

  const expectedDensity = profile.floatsInWater ? 'Floats in water' : 'Sinks in water';
  const selectedDensity = selections.density === 'floats' ? 'Floats in water' : selections.density === 'sinks' ? 'Sinks in water' : '';

  const expectedSilica = IGNEOUS_SILICA_OPTIONS.find((o) => o.value === profile.silicaClass)?.label ?? '';
  const selectedSilica = IGNEOUS_SILICA_OPTIONS.find((o) => o.value === selections.silica)?.label ?? '';

  const rows = [
    { property: 'Texture (Loupe)', selected: selectedTexture, expected: expectedTexture },
    { property: 'Porphyry Check', selected: selectedPorphyry, expected: expectedPorphyry },
    { property: 'Density Tank', selected: selectedDensity, expected: expectedDensity },
    { property: 'Color Index / Silica', selected: selectedSilica, expected: expectedSilica },
  ];

  return rows.map((row) => ({
    ...row,
    status: !row.selected ? 'unrecorded' : row.selected === row.expected ? 'correct' : 'incorrect',
  }));
}

const CLAST_LABELS: Record<ClastProfile, string> = {
  'coarse-angular': 'Coarse + Sharp/Angular Fragments',
  'coarse-rounded': 'Coarse + Smooth/Rounded Pebbles',
  'medium-sand': 'Medium Sand Grains (Gritty)',
  'fine-mud': 'Fine Mud/Clay (Thin Flat Sheets)',
  none: 'No clastic grains',
};

const ORIGIN_LABELS: Record<SedimentaryOrigin, string> = {
  clastic: 'Clastic',
  chemical: 'Chemical',
  biochemical: 'Biochemical',
};

export function verifySedimentaryObservations(
  profile: RockLabProfile,
  selections: {
    origin: SedimentaryOrigin | '';
    clast: ClastProfile | '';
    acidTested: boolean;
    glassTested: boolean;
  },
): RockObservationCheck[] {
  const expectedOrigin = profile.sedimentaryOrigin ? ORIGIN_LABELS[profile.sedimentaryOrigin] : '';
  const selectedOrigin = selections.origin ? ORIGIN_LABELS[selections.origin] : '';

  const checks: RockObservationCheck[] = [
    {
      property: 'Sedimentary Origin',
      selected: selectedOrigin,
      expected: expectedOrigin,
      status: !selectedOrigin ? 'unrecorded' : selectedOrigin === expectedOrigin ? 'correct' : 'incorrect',
    },
  ];

  if (profile.sedimentaryOrigin === 'clastic') {
    const expectedClast = profile.clastProfile ? CLAST_LABELS[profile.clastProfile] : '';
    const selectedClast = selections.clast ? CLAST_LABELS[selections.clast] : '';
    checks.push({
      property: 'Clast & Grain Analysis',
      selected: selectedClast,
      expected: expectedClast,
      status: !selectedClast ? 'unrecorded' : selectedClast === expectedClast ? 'correct' : 'incorrect',
    });
  } else {
    const expectedAcid = profile.acidReaction === 'vigorous' ? 'Violent fizzing (Effervescence)' : 'No reaction';
    checks.push({
      property: 'HCl Acid Test',
      selected: selections.acidTested ? expectedAcid : '',
      expected: expectedAcid,
      status: selections.acidTested ? 'correct' : 'unrecorded',
    });
    if (profile.sedimentaryOrigin === 'chemical') {
      const expectedGlass = profile.scratchesGlass ? 'Scratches glass (Mohs > 6.5)' : 'Does not scratch glass';
      checks.push({
        property: 'Glass Scratch Plate',
        selected: selections.glassTested ? expectedGlass : '',
        expected: expectedGlass,
        status: selections.glassTested ? 'correct' : 'unrecorded',
      });
    }
  }

  return checks;
}

const STRUCTURE_LABELS: Record<MetamorphicStructure, string> = {
  foliated: 'Foliated (Banded / Striped / Sheeted)',
  'non-foliated': 'Non-Foliated (Massive / Sugary)',
};

const FOLIATION_LABELS: Record<FoliationGrade, string> = {
  'schistosity-mica': 'Shimmering mica flakes (medium-coarse wavy alignment)',
  'gneissic-banding': 'Alternating light/dark zebra-stripe bands',
  none: 'None',
};

export function verifyMetamorphicObservations(
  profile: RockLabProfile,
  selections: {
    structure: MetamorphicStructure | '';
    metamorphicGrade?: MetamorphicGrade | '';
    foliationGrade: FoliationGrade | '';
    acidTested: boolean;
    glassTested: boolean;
  },
): RockObservationCheck[] {
  const expectedStructure = profile.metamorphicStructure ? STRUCTURE_LABELS[profile.metamorphicStructure] : '';
  const selectedStructure = selections.structure ? STRUCTURE_LABELS[selections.structure] : '';

  const expectedMetaGrade = METAMORPHIC_GRADE_OPTIONS.find((o) => o.value === profile.metamorphicGrade)?.label ?? '';
  const selectedMetaGrade = METAMORPHIC_GRADE_OPTIONS.find((o) => o.value === selections.metamorphicGrade)?.label ?? '';

  const checks: RockObservationCheck[] = [
    {
      property: 'Metamorphic Structure',
      selected: selectedStructure,
      expected: expectedStructure,
      status: !selectedStructure ? 'unrecorded' : selectedStructure === expectedStructure ? 'correct' : 'incorrect',
    },
    {
      property: 'Metamorphic Grade',
      selected: selectedMetaGrade,
      expected: expectedMetaGrade,
      status: !selectedMetaGrade ? 'unrecorded' : selectedMetaGrade === expectedMetaGrade ? 'correct' : 'incorrect',
    },
  ];

  if (profile.metamorphicStructure === 'foliated') {
    const expectedGrade = profile.foliationGrade ? FOLIATION_LABELS[profile.foliationGrade] : '';
    const selectedGrade = selections.foliationGrade ? FOLIATION_LABELS[selections.foliationGrade] : '';
    checks.push({
      property: 'Foliation Grade',
      selected: selectedGrade,
      expected: expectedGrade,
      status: !selectedGrade ? 'unrecorded' : selectedGrade === expectedGrade ? 'correct' : 'incorrect',
    });
  } else {
    const expectedAcid = profile.acidReaction === 'vigorous' ? 'Violent fizzing' : 'No reaction';
    const expectedGlass = profile.scratchesGlass ? 'Scratches glass' : 'Does not scratch glass';
    checks.push(
      {
        property: 'HCl Acid Test',
        selected: selections.acidTested ? expectedAcid : '',
        expected: expectedAcid,
        status: selections.acidTested ? 'correct' : 'unrecorded',
      },
      {
        property: 'Glass Scratch Plate',
        selected: selections.glassTested ? expectedGlass : '',
        expected: expectedGlass,
        status: selections.glassTested ? 'correct' : 'unrecorded',
      },
    );
  }

  return checks;
}

export type EnvironmentZoneResult = {
  zone: DepositionalZone;
  label: string;
  status: 'matched' | 'missed' | 'incorrect';
  explanation: string;
};

export type EnvironmentEvaluation = {
  tier: 'exact' | 'partial' | 'none';
  score: number; // 0 to 1 bonus credit
  zoneResults: EnvironmentZoneResult[];
};

const DEFAULT_ZONE_EXPLANATIONS: Record<DepositionalZone, string> = {
  'alluvial-fan': 'Steep mountain slopes and talus cones deposit poorly sorted, angular debris.',
  riverbed: 'Fast-flowing river channels carry and round coarse pebbles.',
  'inland-sand': 'Arid wind-blown dunes sort uniform sand-sized grains.',
  beach: 'Wave-washed shorelines sort sand and round gravel pebbles.',
  delta: 'Branching river mouths drop sand on bars and fine mud in quiet lagoons.',
  'coral-reef': 'Clear, warm shallow carbonate shelves support reef-building shell life.',
  'deep-ocean': 'Calm offshore basin floors accumulate fine clay mud and microscopic ooze.',
};

export function evaluateEnvironmentSelection(
  selected: readonly DepositionalZone[],
  valid: readonly DepositionalZone[],
  explanations: Partial<Record<DepositionalZone, string>> = {},
): EnvironmentEvaluation {
  const selectedSet = new Set(selected);
  const validSet = new Set(valid);

  const matchedCount = valid.filter((z) => selectedSet.has(z)).length;
  const wrongCount = selected.filter((z) => !validSet.has(z)).length;

  const isExact = matchedCount === valid.length && wrongCount === 0 && valid.length > 0;
  const rawScore = valid.length > 0 ? (matchedCount - wrongCount * 0.5) / valid.length : 0;
  const score = isExact ? 1 : Math.max(0, Math.round(rawScore * 100) / 100);
  const tier: EnvironmentEvaluation['tier'] = isExact ? 'exact' : score > 0 ? 'partial' : 'none';

  const zoneResults: EnvironmentZoneResult[] = DEPOSITIONAL_ZONES.filter(
    (z) => selectedSet.has(z.id) || validSet.has(z.id),
  ).map((z) => {
    const inSelected = selectedSet.has(z.id);
    const inValid = validSet.has(z.id);
    const status: EnvironmentZoneResult['status'] =
      inSelected && inValid ? 'matched' : !inSelected && inValid ? 'missed' : 'incorrect';
    return {
      zone: z.id,
      label: z.label,
      status,
      explanation: explanations[z.id] ?? DEFAULT_ZONE_EXPLANATIONS[z.id],
    };
  });

  return { tier, score, zoneResults };
}
