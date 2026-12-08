import { DETECTIVE_DATA, type AcidReactionType, type LusterCategory, type DiagnosticProperties, type CleavageType } from './detective-data';

export const LUSTER_OPTIONS: { value: LusterCategory; label: string }[] = [
  { value: 'metallic', label: 'Metallic' },
  { value: 'submetallic', label: 'Submetallic' },
  { value: 'vitreous', label: 'Vitreous (glassy)' },
  { value: 'pearly', label: 'Pearly' },
  { value: 'silky', label: 'Silky' },
  { value: 'resinous', label: 'Resinous' },
  { value: 'earthy', label: 'Earthy / dull' },
  { value: 'adamantine', label: 'Adamantine' },
  { value: 'greasy', label: 'Greasy' },
  { value: 'waxy', label: 'Waxy' },
];

export const FRACTURE_OPTIONS = ['Conchoidal', 'Uneven', 'Splintery', 'Hackly'];
export const CLEAVAGE_OPTIONS = ['None', 'Basal (1 direction)', 'Rhombohedral (3 oblique directions)', 'Cubic (3 directions at 90°)', 'Octahedral (4 directions)'];

export function shuffleCases<T extends { id: string }>(items: readonly T[], previousId?: string, random = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = result[i];
    const b = result[j];
    if (a && b) { result[i] = b; result[j] = a; }
  }
  // Each deck is random; never immediately repeat at a deck boundary.
  if (result.length > 1 && result[0]?.id === previousId) {
    const first = result[0];
    const second = result[1];
    if (first && second) { result[0] = second; result[1] = first; }
  }
  return result;
}

export function eligibleCases<T extends { id: string }>(items: T[]): T[] {
  return items.filter(item => item.id in DETECTIVE_DATA);
}

export function scratchBites(toolHardness: number, specimenHardness: number) {
  return toolHardness >= specimenHardness;
}

export function scratchComplete(distance: number, rockWidth: number) {
  return rockWidth > 0 && distance >= rockWidth * 0.65;
}

export function acidIntensity(reaction: AcidReactionType, hasPowder: boolean): 'strong' | 'weak' | 'none' {
  return reaction === 'vigorous' ? 'strong' : reaction === 'powder_only' && hasPowder ? 'weak' : 'none';
}

export function solvedCredit(outcome: 'identified' | 'given-up') {
  return outcome === 'identified' ? 1 : 0;
}

export function magnetComplete(distance: number, nearSpecimen: boolean) {
  return distance > 30 && nearSpecimen;
}

const CLEAVAGE_ANSWERS: Partial<Record<CleavageType, string>> = {
  basal: 'Basal (1 direction)',
  rhombohedral: 'Rhombohedral (3 oblique directions)',
  cubic: 'Cubic (3 directions at 90°)',
  octahedral: 'Octahedral (4 directions)',
};

export type ObservationCheck = {
  property: 'Luster' | 'Cleavage' | 'Fracture';
  selected: string;
  expected: string;
  status: 'correct' | 'incorrect' | 'unrecorded';
};

// Grade the surfaces actually simulated on this case, not every possible habit.
export function verifyObservations(diagnostic: DiagnosticProperties, selections: {
  luster: string; cleavage: string; fracture: string;
}): ObservationCheck[] {
  const cleavage = CLEAVAGE_ANSWERS[diagnostic.cleavageType];
  const fracture = cleavage ? 'None observed' : diagnostic.cleavageType.charAt(0).toUpperCase() + diagnostic.cleavageType.slice(1);
  const answers: { property: ObservationCheck['property']; selected: string; expected: string }[] = [
    { property: 'Luster', selected: selections.luster, expected: LUSTER_OPTIONS.find(option => option.value === (diagnostic.lusterCategory ?? 'earthy'))?.label ?? 'Earthy / dull' },
    { property: 'Cleavage', selected: selections.cleavage, expected: cleavage ?? 'None' },
    { property: 'Fracture', selected: selections.fracture, expected: fracture },
  ];
  return answers.map(answer => ({ ...answer, status: !answer.selected ? 'unrecorded' : answer.selected === answer.expected ? 'correct' : 'incorrect' }));
}