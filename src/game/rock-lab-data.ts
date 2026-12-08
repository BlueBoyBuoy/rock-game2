import type { SpecimenQuestion } from './game-data';

export type RockFamily = 'igneous' | 'sedimentary' | 'metamorphic';

export type MacroFabricOption =
  | 'speckled-vesicular'
  | 'clastic-layered'
  | 'foliated-banded'
  | 'uniform-massive';

export type IgneousTexture = 'phaneritic' | 'aphanitic' | 'glassy' | 'vesicular';
export type PorphyryCheck = 'non-porphyritic' | 'porphyritic';
export type IgneousSilicaClass = 'felsic' | 'intermediate' | 'mafic';

export type SedimentaryOrigin = 'clastic' | 'chemical' | 'biochemical';
export type ClastProfile = 'coarse-angular' | 'coarse-rounded' | 'medium-sand' | 'fine-mud' | 'none';
export type DepositionalZone =
  | 'alluvial-fan'
  | 'riverbed'
  | 'inland-sand'
  | 'beach'
  | 'delta'
  | 'coral-reef'
  | 'deep-ocean';

export type MetamorphicStructure = 'foliated' | 'non-foliated';
export type FoliationGrade = 'schistosity-mica' | 'gneissic-banding' | 'none';
export type MetamorphicGrade = 'low' | 'low-intermediate' | 'intermediate' | 'high';

export interface RockLabProfile {
  id: string;
  family: RockFamily;
  macroFabric: MacroFabricOption;
  grainCohesion: 'gritty' | 'solid';
  acidReaction: 'vigorous' | 'none';
  scratchesGlass: boolean;
  silhouetteHue: string;

  // Igneous properties
  igneousTexture?: IgneousTexture;
  floatsInWater?: boolean;
  colorIndexValue?: number; // 0 (light/felsic) to 100 (dark/mafic)
  silicaClass?: IgneousSilicaClass;
  colorIndexNote?: string;

  // Sedimentary properties
  sedimentaryOrigin?: SedimentaryOrigin;
  clastProfile?: ClastProfile;
  depositionalEnvironment?: string;
  validEnvironments?: DepositionalZone[];
  environmentExplanations?: Partial<Record<DepositionalZone, string>>;

  // Metamorphic properties
  metamorphicStructure?: MetamorphicStructure;
  foliationGrade?: FoliationGrade;
  metamorphicGrade?: MetamorphicGrade;
  parentRock?: string;
  transformationStory?: string;
}

export const METAMORPHIC_GRADE_OPTIONS: { value: MetamorphicGrade; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'low-intermediate', label: 'Low-Intermediate' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'high', label: 'High' },
];

export const DEPOSITIONAL_ZONES: { id: DepositionalZone; label: string; shortDesc: string; x: number; y: number }[] = [
  { id: 'alluvial-fan', label: 'Alluvial Fan', shortDesc: 'Steep mountain talus edge', x: 76, y: 120 },
  { id: 'riverbed', label: 'Riverbed', shortDesc: 'Fast-flowing upland channel', x: 162, y: 136 },
  { id: 'inland-sand', label: 'Inland Sandy Area', shortDesc: 'Wind-blown dunes & flats', x: 242, y: 102 },
  { id: 'beach', label: 'Beach', shortDesc: 'Wave-washed shoreline', x: 318, y: 146 },
  { id: 'delta', label: 'Delta', shortDesc: 'Branching river mouth', x: 392, y: 162 },
  { id: 'coral-reef', label: 'Coral Reef', shortDesc: 'Clear warm shallow carbonate shelf', x: 472, y: 168 },
  { id: 'deep-ocean', label: 'Deep Ocean', shortDesc: 'Calm offshore basin floor', x: 562, y: 204 },
];

export const MACRO_FABRIC_OPTIONS: {
  value: MacroFabricOption;
  label: string;
  clue: string;
}[] = [
  {
    value: 'speckled-vesicular',
    label: 'Speckled / Multi-Mineral Interlocking / Vesicular (Bubbly)',
    clue: 'Points to Igneous',
  },
  {
    value: 'clastic-layered',
    label: 'Clastic / Layered / Visible Sand Grains or Pebbles',
    clue: 'Points to Sedimentary',
  },
  {
    value: 'foliated-banded',
    label: 'Parallel Stripes / Wavy Bands / Sheet Alignment (Foliated)',
    clue: 'Points to Metamorphic (Foliated)',
  },
  {
    value: 'uniform-massive',
    label: 'Uniform Sugary Sparkle / Single-Color Recrystallized Massive',
    clue: 'Flags Non-Foliated Metamorphic or Igneous',
  },
];

export const IGNEOUS_TEXTURE_OPTIONS: { value: IgneousTexture; label: string; desc: string }[] = [
  { value: 'phaneritic', label: 'Phaneritic (Coarse crystals)', desc: 'Slow underground cooling; interlocking grains visible to naked eye' },
  { value: 'aphanitic', label: 'Aphanitic (Fine-grained)', desc: 'Rapid surface cooling; microscopic crystals, smooth matte body' },
  { value: 'glassy', label: 'Glassy (No crystals)', desc: 'Ultra-rapid quenching; smooth conchoidal fractures' },
  { value: 'vesicular', label: 'Vesicular (Gas cavities)', desc: 'Frothy or pitted with frozen volcanic gas bubbles' },
];

export const IGNEOUS_SILICA_OPTIONS: { value: IgneousSilicaClass; label: string; range: string }[] = [
  { value: 'felsic', label: 'Felsic / Light (High Silica)', range: '0 – 35% dark minerals' },
  { value: 'intermediate', label: 'Intermediate (Medium Silica)', range: '36 – 65% dark minerals' },
  { value: 'mafic', label: 'Mafic / Dark (Low Silica)', range: '66 – 100% dark minerals' },
];

export const ROCK_LAB_DATA: Record<string, RockLabProfile> = {
  // === IGNEOUS (8) ===
  granite: {
    id: 'granite',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: true,
    silhouetteHue: '#c4b8aa',
    igneousTexture: 'phaneritic',
    floatsInWater: false,
    colorIndexValue: 18,
    silicaClass: 'felsic',
    colorIndexNote: 'Light-colored mosaic rich in quartz and feldspar with minor dark biotite.',
  },
  obsidian: {
    id: 'obsidian',
    family: 'igneous',
    macroFabric: 'uniform-massive',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#202226',
    igneousTexture: 'glassy',
    floatsInWater: false,
    colorIndexValue: 22,
    silicaClass: 'felsic',
    colorIndexNote: 'Despite its jet-black glassy look from trace iron, obsidian is silica-rich (felsic) rhyolitic glass.',
  },
  basalt: {
    id: 'basalt',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#35383c',
    igneousTexture: 'aphanitic',
    floatsInWater: false,
    colorIndexValue: 86,
    silicaClass: 'mafic',
    colorIndexNote: 'Dense, dark gray-black extrusive rock rich in pyroxene and plagioclase.',
  },
  pumice: {
    id: 'pumice',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#cfc9be',
    igneousTexture: 'vesicular',
    floatsInWater: true,
    colorIndexValue: 15,
    silicaClass: 'felsic',
    colorIndexNote: 'Pale, frothy silica-rich volcanic glass filled with sealed micro-vesicles.',
  },
  scoria: {
    id: 'scoria',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#4a3633',
    igneousTexture: 'vesicular',
    floatsInWater: false,
    colorIndexValue: 82,
    silicaClass: 'mafic',
    colorIndexNote: 'Dark mafic basaltic lava with large, thick-walled gas cavities that sink in water.',
  },
  rhyolite: {
    id: 'rhyolite',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: true,
    silhouetteHue: '#c9a9a1',
    igneousTexture: 'aphanitic',
    floatsInWater: false,
    colorIndexValue: 16,
    silicaClass: 'felsic',
    colorIndexNote: 'Pale pinkish-gray fine-grained volcanic equivalent of granite.',
  },
  gabbro: {
    id: 'gabbro',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#2e3430',
    igneousTexture: 'phaneritic',
    floatsInWater: false,
    colorIndexValue: 88,
    silicaClass: 'mafic',
    colorIndexNote: 'Coarse-grained, dark-green to black intrusive equivalent of basalt.',
  },
  andesite: {
    id: 'andesite',
    family: 'igneous',
    macroFabric: 'speckled-vesicular',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#6d6b67',
    igneousTexture: 'aphanitic',
    floatsInWater: false,
    colorIndexValue: 50,
    silicaClass: 'intermediate',
    colorIndexNote: 'Medium-gray intermediate volcanic rock with salt-and-pepper phenocrysts.',
  },

  // === SEDIMENTARY (6) ===
  breccia: {
    id: 'breccia',
    family: 'sedimentary',
    macroFabric: 'clastic-layered',
    grainCohesion: 'gritty',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#7f6e5c',
    sedimentaryOrigin: 'clastic',
    clastProfile: 'coarse-angular',
    depositionalEnvironment: 'Landslide deposit, fault zone, or steep alluvial fan close to the source rock.',
    validEnvironments: ['alluvial-fan'],
    environmentExplanations: {
      'alluvial-fan': 'Short transport down steep slopes preserves sharp, angular rock fragments.',
      riverbed: 'Prolonged tumbling in river currents would round off these sharp edges.',
      beach: 'Continuous wave action rounds pebbles rather than leaving jagged corners.',
    },
  },
  conglomerate: {
    id: 'conglomerate',
    family: 'sedimentary',
    macroFabric: 'clastic-layered',
    grainCohesion: 'gritty',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#8d7a64',
    sedimentaryOrigin: 'clastic',
    clastProfile: 'coarse-rounded',
    depositionalEnvironment: 'Fast-flowing riverbed, high-energy gravel bar, or wave-washed shoreline.',
    validEnvironments: ['riverbed', 'beach'],
    environmentExplanations: {
      riverbed: 'Fast-flowing channel currents tumble and round coarse gravel pebbles.',
      beach: 'High-energy breaking waves roll and polish coarse shoreline pebbles.',
      'deep-ocean': 'Calm deep-water basins lack the energy to move coarse gravel.',
    },
  },
  sandstone: {
    id: 'sandstone',
    family: 'sedimentary',
    macroFabric: 'clastic-layered',
    grainCohesion: 'gritty',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#c7a474',
    sedimentaryOrigin: 'clastic',
    clastProfile: 'medium-sand',
    depositionalEnvironment: 'Ancient beach, desert sand dune, or shallow river delta.',
    validEnvironments: ['inland-sand', 'beach', 'delta'],
    environmentExplanations: {
      'inland-sand': 'Wind currents sort medium sand grains into cross-bedded dunes.',
      beach: 'Moderate shoreline waves wash away mud and leave well-sorted sand.',
      delta: 'Slowing river mouths drop sand-sized sediment where channels meet the sea.',
      'deep-ocean': 'Only the finest clay and microscopic ooze typically reach the calm deep ocean floor.',
    },
  },
  shale: {
    id: 'shale',
    family: 'sedimentary',
    macroFabric: 'clastic-layered',
    grainCohesion: 'gritty',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#53585c',
    sedimentaryOrigin: 'clastic',
    clastProfile: 'fine-mud',
    depositionalEnvironment: 'Deep, quiet ocean basin, calm lakebed, or low-energy floodplain.',
    validEnvironments: ['delta', 'deep-ocean'],
    environmentExplanations: {
      delta: 'Quiet lagoons and outer delta mudflats allow suspended clay to settle.',
      'deep-ocean': 'Calm offshore waters let microscopic clay particles settle into thin beds.',
      riverbed: 'Fast river currents keep fine clay suspended instead of letting it settle.',
    },
  },
  limestone: {
    id: 'limestone',
    family: 'sedimentary',
    macroFabric: 'clastic-layered',
    grainCohesion: 'solid',
    acidReaction: 'vigorous',
    scratchesGlass: false,
    silhouetteHue: '#d4cfc1',
    sedimentaryOrigin: 'biochemical',
    clastProfile: 'none',
    depositionalEnvironment: 'Warm, shallow tropical marine reef or fossil-rich carbonate shelf.',
    validEnvironments: ['coral-reef', 'deep-ocean'],
    environmentExplanations: {
      'coral-reef': 'Warm, clear shallow reefs accumulate abundant calcareous shells and skeletons.',
      'deep-ocean': 'Calcareous plankton shells settle to form lime-rich carbonate ooze above the CCD.',
      'inland-sand': 'Dry desert dunes lack marine carbonate-secreting organisms.',
    },
  },
  chert: {
    id: 'chert',
    family: 'sedimentary',
    macroFabric: 'uniform-massive',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: true,
    silhouetteHue: '#6d675c',
    sedimentaryOrigin: 'chemical',
    clastProfile: 'none',
    depositionalEnvironment: 'Deep-sea siliceous ooze or silica-rich groundwater replacement nodules.',
    validEnvironments: ['deep-ocean'],
    environmentExplanations: {
      'deep-ocean': 'Silica micro-skeletons (radiolarians/diatoms) accumulate on the deep ocean floor.',
      riverbed: 'Fast-moving rivers deposit clastic gravel and sand rather than siliceous ooze.',
    },
  },

  // === METAMORPHIC (4) ===
  schist: {
    id: 'schist',
    family: 'metamorphic',
    macroFabric: 'foliated-banded',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: false,
    silhouetteHue: '#6c706a',
    metamorphicStructure: 'foliated',
    foliationGrade: 'schistosity-mica',
    metamorphicGrade: 'intermediate',
    parentRock: 'Shale or Mudstone',
    transformationStory: 'Medium-grade regional metamorphism aligned clay into shimmering, wavy mica sheets.',
  },
  gneiss: {
    id: 'gneiss',
    family: 'metamorphic',
    macroFabric: 'foliated-banded',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: true,
    silhouetteHue: '#5b5955',
    metamorphicStructure: 'foliated',
    foliationGrade: 'gneissic-banding',
    metamorphicGrade: 'high',
    parentRock: 'Granite or Schist',
    transformationStory: 'High-grade regional metamorphism segregated light quartz/feldspar and dark biotite into zebra-like bands.',
  },
  marble: {
    id: 'marble',
    family: 'metamorphic',
    macroFabric: 'uniform-massive',
    grainCohesion: 'solid',
    acidReaction: 'vigorous',
    scratchesGlass: false,
    silhouetteHue: '#e6e2da',
    metamorphicStructure: 'non-foliated',
    foliationGrade: 'none',
    metamorphicGrade: 'low-intermediate',
    parentRock: 'Limestone',
    transformationStory: 'Heat and pressure recrystallized fossiliferous limestone into a sugary mosaic of interlocking calcite.',
  },
  quartzite: {
    id: 'quartzite',
    family: 'metamorphic',
    macroFabric: 'uniform-massive',
    grainCohesion: 'solid',
    acidReaction: 'none',
    scratchesGlass: true,
    silhouetteHue: '#dcd2c8',
    metamorphicStructure: 'non-foliated',
    foliationGrade: 'none',
    metamorphicGrade: 'high',
    parentRock: 'Quartz Sandstone',
    transformationStory: 'Intense heat and pressure fused loose quartz sand grains into an ultra-hard, interlocking crystalline rock.',
  },
};

export function familyFromSpecimenKind(kind: SpecimenQuestion['kind']): RockFamily | null {
  if (kind === 'Igneous rock') return 'igneous';
  if (kind === 'Sedimentary rock') return 'sedimentary';
  if (kind === 'Metamorphic rock') return 'metamorphic';
  return null;
}

export function getRockLabProfile(specimenId: string): RockLabProfile | null {
  return ROCK_LAB_DATA[specimenId] ?? null;
}
