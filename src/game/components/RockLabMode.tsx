import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { shuffleCases } from '../detective-rules';
import type { SpecimenQuestion } from '../game-data';
import {
  IGNEOUS_SILICA_OPTIONS,
  IGNEOUS_TEXTURE_OPTIONS,
  MACRO_FABRIC_OPTIONS,
  METAMORPHIC_GRADE_OPTIONS,
  getRockLabProfile,
  type ClastProfile,
  type DepositionalZone,
  type FoliationGrade,
  type IgneousSilicaClass,
  type IgneousTexture,
  type MacroFabricOption,
  type MetamorphicGrade,
  type MetamorphicStructure,
  type PorphyryCheck,
  type RockFamily,
  type SedimentaryOrigin,
} from '../rock-lab-data';
import {
  eligibleRockCases,
  evaluateEnvironmentSelection,
  rollIsPorphyritic,
  verifyIgneousObservations,
  verifyMetamorphicObservations,
  verifySedimentaryObservations,
  type EnvironmentEvaluation,
  type RockObservationCheck,
} from '../rock-lab-rules';
import {
  DepositionalEnvironmentMap,
  IgneousGrainVisual,
  MacroFabricVisual,
  MetamorphicFabricVisual,
  SedimentaryLensVisual,
} from './RockLabVisuals';
import {
  DensityTankTest,
  DraggableLoupeOverlay,
  GlassScratchPlateTest,
  GrainCohesionGesture,
  RockAcidDropperGesture,
  StepProgressBar,
} from './RockLabInteractions';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Droplet,
  FileQuestion,
  FlaskConical,
  Hand,
  Search,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';

interface RockLabModeProps {
  specimens: SpecimenQuestion[];
  onExit: () => void;
}

type Phase1Tool = 'fabric' | 'cohesion' | 'acid';
type IgneousTool = 'loupe' | 'density' | 'color-index';

export function RockLabMode({ specimens, onExit }: RockLabModeProps) {
  const rockSpecimens = useMemo(() => eligibleRockCases(specimens), [specimens]);
  const [caseDeck, setCaseDeck] = useState(() => shuffleCases(rockSpecimens));
  const [caseIndex, setCaseIndex] = useState(0);
  const currentSpecimen = caseDeck[caseIndex % Math.max(1, caseDeck.length)] ?? rockSpecimens[0];
  const profile = useMemo(() => getRockLabProfile(currentSpecimen?.id ?? ''), [currentSpecimen?.id]);

  const rockRef = useRef<SVGSVGElement>(null);

  // Phase state
  const [phase, setPhase] = useState<1 | 2>(1);
  const [unlocking, setUnlocking] = useState(false);
  const [solvedCasesCount, setSolvedCasesCount] = useState(0);
  const [givenUp, setGivenUp] = useState(false);
  const [confirmGiveUp, setConfirmGiveUp] = useState(false);

  // Phase 1 Macro-Test state
  const [phase1Tool, setPhase1Tool] = useState<Phase1Tool>('fabric');
  const [fabricLoupeUsed, setFabricLoupeUsed] = useState(false);
  const [macroFabricChoice, setMacroFabricChoice] = useState<MacroFabricOption | ''>('');
  const [cohesionTested, setCohesionTested] = useState(false);
  const [phase1AcidTested, setPhase1AcidTested] = useState(false);
  const [acidDropping, setAcidDropping] = useState(false);
  const [acidBubbling, setAcidBubbling] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState<RockFamily | ''>('');
  const [familyFeedback, setFamilyFeedback] = useState<string | null>(null);

  // Phase 2: Igneous state
  const [igneousTool, setIgneousTool] = useState<IgneousTool>('loupe');
  const [igneousLoupeInspected, setIgneousLoupeInspected] = useState(false);
  const [igneousTextureChoice, setIgneousTextureChoice] = useState<IgneousTexture | ''>('');
  const [porphyryChoice, setPorphyryChoice] = useState<PorphyryCheck | ''>('');
  const [porphyriticRoll, setPorphyriticRoll] = useState(() => Math.random());
  const caseIsPorphyritic = useMemo(
    () => (profile?.family === 'igneous' ? rollIsPorphyritic(profile.igneousTexture, () => porphyriticRoll) : false),
    [profile?.family, profile?.igneousTexture, porphyriticRoll],
  );
  const [densityTested, setDensityTested] = useState(false);
  const [densityObservation, setDensityObservation] = useState<'floats' | 'sinks' | ''>('');
  const [colorSliderValue, setColorSliderValue] = useState(50);
  const [silicaChoice, setSilicaChoice] = useState<IgneousSilicaClass | ''>('');

  // Phase 2: Sedimentary state
  const [sedStep, setSedStep] = useState<1 | 2 | 3>(1);
  const [sedLoupeInspected, setSedLoupeInspected] = useState(false);
  const [sedOriginChoice, setSedOriginChoice] = useState<SedimentaryOrigin | ''>('');
  const [sedOriginConfirmed, setSedOriginConfirmed] = useState(false);
  const [sedOriginFeedback, setSedOriginFeedback] = useState<string | null>(null);
  const [clastChoice, setClastChoice] = useState<ClastProfile | ''>('');
  const [sedAcidTested, setSedAcidTested] = useState(false);
  const [sedGlassTested, setSedGlassTested] = useState(false);
  const [sedEnvStepActive, setSedEnvStepActive] = useState(false);
  const [selectedEnvZones, setSelectedEnvZones] = useState<DepositionalZone[]>([]);
  const [envEvaluation, setEnvEvaluation] = useState<EnvironmentEvaluation | null>(null);

  // Phase 2: Metamorphic state
  const [metaStep, setMetaStep] = useState<1 | 2 | 3>(1);
  const [metaLoupeInspected, setMetaLoupeInspected] = useState(false);
  const [metaStructureChoice, setMetaStructureChoice] = useState<MetamorphicStructure | ''>('');
  const [metaGradeIndex, setMetaGradeIndex] = useState<number>(0);
  const [metaGradeTouched, setMetaGradeTouched] = useState(false);
  const metaGradeChoice: MetamorphicGrade | '' = metaGradeTouched
    ? (METAMORPHIC_GRADE_OPTIONS[metaGradeIndex]?.value ?? 'low')
    : '';
  const [metaStructureConfirmed, setMetaStructureConfirmed] = useState(false);
  const [metaToast, setMetaToast] = useState<string | null>(null);
  const [foliationChoice, setFoliationChoice] = useState<FoliationGrade | ''>('');
  const [metaAcidTested, setMetaAcidTested] = useState(false);
  const [metaGlassTested, setMetaGlassTested] = useState(false);

  // Final submission & completion modal
  const [selectedRockId, setSelectedRockId] = useState<string>('');
  const [submissionFeedback, setSubmissionFeedback] = useState<string | null>(null);
  const [caseSolved, setCaseSolved] = useState(false);
  const [observationChecks, setObservationChecks] = useState<RockObservationCheck[] | null>(null);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const schedule = (fn: () => void, ms: number) => {
    timersRef.current.push(setTimeout(fn, ms));
  };
  useEffect(() => () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const resetCase = (nextIndex: number) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setCaseIndex(nextIndex);
    setPhase(1);
    setUnlocking(false);
    setGivenUp(false);
    setConfirmGiveUp(false);

    setPhase1Tool('fabric');
    setFabricLoupeUsed(false);
    setMacroFabricChoice('');
    setCohesionTested(false);
    setPhase1AcidTested(false);
    setAcidDropping(false);
    setAcidBubbling(false);
    setSelectedFamily('');
    setFamilyFeedback(null);

    setIgneousTool('loupe');
    setIgneousLoupeInspected(false);
    setIgneousTextureChoice('');
    setPorphyryChoice('');
    setPorphyriticRoll(Math.random());
    setDensityTested(false);
    setDensityObservation('');
    setColorSliderValue(50);
    setSilicaChoice('');

    setSedStep(1);
    setSedLoupeInspected(false);
    setSedOriginChoice('');
    setSedOriginConfirmed(false);
    setSedOriginFeedback(null);
    setClastChoice('');
    setSedAcidTested(false);
    setSedGlassTested(false);
    setSedEnvStepActive(false);
    setSelectedEnvZones([]);
    setEnvEvaluation(null);

    setMetaStep(1);
    setMetaLoupeInspected(false);
    setMetaStructureChoice('');
    setMetaGradeIndex(0);
    setMetaGradeTouched(false);
    setMetaStructureConfirmed(false);
    setMetaToast(null);
    setFoliationChoice('');
    setMetaAcidTested(false);
    setMetaGlassTested(false);

    setSelectedRockId('');
    setSubmissionFeedback(null);
    setCaseSolved(false);
    setObservationChecks(null);
  };

  const nextCase = () => {
    if ((caseIndex + 1) % caseDeck.length === 0) {
      setCaseDeck(shuffleCases(rockSpecimens, currentSpecimen?.id));
    }
    resetCase(caseIndex + 1);
  };

  const triggerAcidDrop = (onDone: () => void) => {
    if (!profile) return;
    setAcidDropping(true);
    schedule(() => {
      setAcidDropping(false);
      if (profile.acidReaction === 'vigorous') {
        setAcidBubbling(true);
      }
      onDone();
    }, 480);
  };

  const handleLockFamily = () => {
    if (!profile || !selectedFamily) return;
    if (selectedFamily === profile.family) {
      setFamilyFeedback(null);
      setUnlocking(true);
      schedule(() => {
        setUnlocking(false);
        setPhase(2);
        setAcidBubbling(false);
      }, 900);
    } else {
      const hint =
        profile.grainCohesion === 'gritty'
          ? 'Your cohesion check showed gritty/crumbled grains — typical of clastic sedimentary rocks.'
          : profile.macroFabric === 'foliated-banded'
            ? 'Notice the parallel bands or aligned sheets in the fabric scan.'
            : profile.acidReaction === 'vigorous'
              ? 'Strong fizzing with HCl points to carbonate rocks (Limestone or Marble).'
              : 'Re-check the macro-fabric scan and cohesion results before locking in.';
      setFamilyFeedback(`Not ${selectedFamily}. ${hint}`);
    }
  };

  const handleSedOriginLock = () => {
    if (!profile || !sedOriginChoice) return;
    if (sedOriginChoice === profile.sedimentaryOrigin) {
      setSedOriginConfirmed(true);
      setSedOriginFeedback(`Correct! This is a ${sedOriginChoice.charAt(0).toUpperCase() + sedOriginChoice.slice(1)} sedimentary rock.`);
      setSedStep(3);
    } else {
      setSedOriginFeedback('Not quite — drag the hand-lens over the rock and look closely for grains/pebbles, smooth microcrystalline texture, or shell fossils.');
    }
  };

  const handleMetaStructureLock = () => {
    if (!profile || !metaStructureChoice) return;
    if (metaStructureChoice === profile.metamorphicStructure) {
      setMetaStructureConfirmed(true);
      setMetaToast(
        metaStructureChoice === 'foliated'
          ? 'Confirmed: Foliated structure! Foliation Grade Analyzer unlocked.'
          : 'Confirmed: Non-Foliated structure! Acid & Glass Scratch tools unlocked.',
      );
      setMetaStep(3);
    } else {
      setMetaToast('Look closer with the Texture Zoom loupe: check whether minerals are aligned in bands/sheets or form a uniform sugary mosaic.');
    }
  };

  const familyCandidates = useMemo(() => {
    if (!profile) return [];
    return rockSpecimens.filter((s) => {
      const p = getRockLabProfile(s.id);
      return p?.family === profile.family;
    });
  }, [rockSpecimens, profile]);

  const handleSubmitRock = () => {
    if (!currentSpecimen || !profile || !selectedRockId) return;
    if (selectedRockId === currentSpecimen.id) {
      let checks: RockObservationCheck[] = [];
      if (profile.family === 'igneous') {
        checks = verifyIgneousObservations(profile, {
          texture: igneousTextureChoice,
          porphyry: porphyryChoice,
          expectedPorphyritic: caseIsPorphyritic,
          density: densityObservation,
          silica: silicaChoice,
        });
      } else if (profile.family === 'sedimentary') {
        checks = verifySedimentaryObservations(profile, {
          origin: sedOriginChoice,
          clast: clastChoice,
          acidTested: sedAcidTested,
          glassTested: sedGlassTested,
        });
        setObservationChecks(checks);
        setSubmissionFeedback(null);
        setSedEnvStepActive(true);
        return;
      } else {
        checks = verifyMetamorphicObservations(profile, {
          structure: metaStructureChoice,
          metamorphicGrade: metaGradeChoice,
          foliationGrade: foliationChoice,
          acidTested: metaAcidTested,
          glassTested: metaGlassTested,
        });
      }
      setObservationChecks(checks);
      setSubmissionFeedback(null);
      setCaseSolved(true);
      setSolvedCasesCount((c) => c + 1);
    } else {
      const chosen = rockSpecimens.find((r) => r.id === selectedRockId);
      setSubmissionFeedback(
        `${chosen?.name ?? 'That rock'} does not match all of your recorded lab tests. Review your Lab Notebook observations and try again.`,
      );
    }
  };

  if (!currentSpecimen || !profile) return null;

  const sliderSilicaLabel =
    colorSliderValue <= 35 ? 'Felsic / Light' : colorSliderValue <= 65 ? 'Intermediate' : 'Mafic / Dark';

  return (
    <div className="detective-wrap" data-testid="rock-lab-workspace">
      {/* Header */}
      <section className="detective-header" aria-labelledby="rock-lab-title">
        <div>
          <Button
            variant="ghost"
            className="top-note"
            type="button"
            onClick={onExit}
            style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer', marginBottom: 8 }}
          >
            <ArrowLeft size={12} /> Return to Lab Selection
          </Button>
          <p className="eyebrow">Macro-Petrological Workbench · {phase === 1 ? 'Phase 1: Grand Family Deduction' : `Phase 2: ${profile.family.toUpperCase()} Sub-Lab`}</p>
          <h1 className="page-title" id="rock-lab-title">Rock Lab Mode</h1>
          <p className="page-subtitle">
            {phase === 1
              ? 'Run macro-tests on the unknown rock to deduce whether it is Igneous, Sedimentary, or Metamorphic.'
              : `Family locked: ${profile.family.toUpperCase()}. Use the specialized sub-lab tools to identify the exact rock.`}
          </p>
        </div>

        <div className="detective-actions-row">
          <div className="score-pill" aria-label="Rock lab progress">
            <span className="score-icon"><Award size={15} /></span>
            <span className="score-text">
              Rocks Solved<strong>{solvedCasesCount} Completed</strong>
            </span>
          </div>
          <Button variant="outline" onClick={() => setConfirmGiveUp(true)} disabled={caseSolved || givenUp}>
            <FileQuestion size={16} /> Give up
          </Button>
        </div>
      </section>

      {/* Unlock transition animation banner */}
      {unlocking && (
        <div className="rock-unlock-banner" role="status" data-testid="phase-unlock-animation">
          <Unlock size={20} />
          <span>
            {profile.family.toUpperCase()} Sub-Lab Unlocked! Loading specialized petrological tools...
          </span>
        </div>
      )}

      {/* PHASE 1: GRAND FAMILY DEDUCTION */}
      {phase === 1 && (
        <div className="detective-grid" data-testid="rock-lab-phase-1">
          <section className="lab-table-card">
            <div className="lab-table-top">
              <div className="lab-table-tag">
                <Sparkles size={14} />
                <span className="eyebrow">Phase 1 · Macro-Test Bench</span>
              </div>
              <span className="case-id-badge">CASE #{String(caseIndex + 1).padStart(2, '0')} · UNKNOWN ROCK</span>
            </div>

            <div className="lab-table-stage" data-testid="rock-lab-stage">
              {phase1Tool === 'fabric' && fabricLoupeUsed && (
                <div className="eyepiece-loupe-view" aria-hidden="true">
                  <MacroFabricVisual profile={profile} />
                </div>
              )}

              {acidDropping && <div className="falling-droplet" aria-hidden="true" />}
              {acidBubbling && (
                <div className="effervescent-bubbles-container fizz-strong" role="img" aria-label="Violent effervescence">
                  <span className="acid-bubble" style={{ left: '22%', animationDelay: '0s', ['--bx' as string]: '-10px' }} />
                  <span className="acid-bubble" style={{ left: '40%', animationDelay: '0.15s', ['--bx' as string]: '10px' }} />
                  <span className="acid-bubble" style={{ left: '58%', animationDelay: '0.3s', ['--bx' as string]: '-8px' }} />
                  <span className="acid-bubble" style={{ left: '75%', animationDelay: '0.2s', ['--bx' as string]: '12px' }} />
                </div>
              )}

              <div className="specimen-pedestal">
                <div className="pedestal-plate" />
                <svg
                  ref={rockRef}
                  className="unknown-rock-svg"
                  viewBox="0 0 240 200"
                  aria-label="Unknown rock specimen"
                >
                  <path
                    d="M44 132 L62 62 L120 34 L182 58 L206 116 L176 164 L92 172 Z"
                    fill={profile.silhouetteHue}
                    stroke="#2f2d29"
                    strokeWidth="3"
                  />
                  <path d="M62 62 L122 108 L182 58" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
                  <path d="M122 108 L176 164 M122 108 L92 172" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="2" />
                </svg>
              </div>

              {phase1Tool === 'fabric' && (
                <DraggableLoupeOverlay
                  rockRef={rockRef}
                  unlocked={fabricLoupeUsed}
                  onInspect={() => setFabricLoupeUsed(true)}
                  label="Drag magnifying loupe over rock for fabric scan"
                />
              )}
              {phase1Tool === 'cohesion' && (
                <GrainCohesionGesture
                  rockRef={rockRef}
                  tested={cohesionTested}
                  isGritty={profile.grainCohesion === 'gritty'}
                  onComplete={() => setCohesionTested(true)}
                />
              )}
              {phase1Tool === 'acid' && (
                <RockAcidDropperGesture
                  rockRef={rockRef}
                  tested={phase1AcidTested}
                  onComplete={() => triggerAcidDrop(() => setPhase1AcidTested(true))}
                />
              )}
            </div>

            {/* Active Phase 1 Tool Controls */}
            <div className="tool-stage-overlay">
              {phase1Tool === 'fabric' && (
                <div>
                  <div className="tool-stage-header">
                    <h3 className="tool-stage-title"><Search size={18} /> 1. Fabric &amp; Structure Scan</h3>
                    <span className="tool-stage-help">Drag the loupe over the rock, then record what you see</span>
                  </div>
                  <div className="rock-option-grid">
                    {MACRO_FABRIC_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`rock-choice-pill ${macroFabricChoice === opt.value ? 'selected' : ''}`}
                        onClick={() => setMacroFabricChoice(opt.value)}
                        data-testid={`macro-fabric-${opt.value}`}
                      >
                        <strong>{opt.label}</strong>
                        <span>{opt.clue}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {phase1Tool === 'cohesion' && (
                <div>
                  <div className="tool-stage-header">
                    <h3 className="tool-stage-title"><Hand size={18} /> 2. Grain Cohesion Check</h3>
                    <span className="tool-stage-help">Drag the thumb icon across the specimen surface</span>
                  </div>
                  {cohesionTested && (
                    <div className="answer-feedback correct" style={{ marginTop: 10 }}>
                      <div className="feedback-title">
                        <Check size={14} />{' '}
                        {profile.grainCohesion === 'gritty'
                          ? 'Grains & sand shed from surface'
                          : 'No grains fall — crystals locked'}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {phase1Tool === 'acid' && (
                <div>
                  <div className="tool-stage-header">
                    <h3 className="tool-stage-title"><FlaskConical size={18} /> 3. HCl Acid Dropper Test</h3>
                    <span className="tool-stage-help">Drag and hold the dropper over the rock</span>
                  </div>
                  {phase1AcidTested && (
                    <div className="answer-feedback correct" style={{ marginTop: 10 }}>
                      <div className="feedback-title">
                        <Droplet size={14} />{' '}
                        {profile.acidReaction === 'vigorous'
                          ? 'Violent Effervescence / Bubbling!'
                          : 'No Reaction with 10% HCl'}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Right Sidebar: Macro-Test Selector & Family Lock-in */}
          <aside className="diagnostic-sidebar">
            <div className="sidebar-header-card">
              <p className="eyebrow">Phase 1 Macro-Kit</p>
              <h2 className="sidebar-header-title">Grand Family Deduction</h2>
              <p style={{ margin: '6px 0 0', fontSize: 11, color: '#737e74', lineHeight: 1.4 }}>
                Use the 3 macro-tests to classify the specimen family and unlock its specialty sub-lab.
              </p>
            </div>

            <div className="sidebar-tools-list">
              <Button
                variant="ghost"
                type="button"
                className={`diagnostic-tool-btn ${phase1Tool === 'fabric' ? 'active' : ''}`}
                onClick={() => setPhase1Tool('fabric')}
                data-testid="phase1-tool-fabric"
              >
                <div className="tool-btn-icon-box">🔍</div>
                <div className="tool-btn-content">
                  <span className="tool-btn-title">Fabric &amp; Structure Scan</span>
                  <span className="tool-btn-subtitle">Visual Texture Loupe</span>
                </div>
                <span className={`tool-btn-status ${fabricLoupeUsed ? 'completed' : ''}`}>
                  {fabricLoupeUsed ? 'Scanned' : 'Ready'}
                </span>
              </Button>

              <Button
                variant="ghost"
                type="button"
                className={`diagnostic-tool-btn ${phase1Tool === 'cohesion' ? 'active' : ''}`}
                onClick={() => setPhase1Tool('cohesion')}
                data-testid="phase1-tool-cohesion"
              >
                <div className="tool-btn-icon-box">✋</div>
                <div className="tool-btn-content">
                  <span className="tool-btn-title">Grain Cohesion Check</span>
                  <span className="tool-btn-subtitle">Rub &amp; Scratch Test</span>
                </div>
                <span className={`tool-btn-status ${cohesionTested ? 'completed' : ''}`}>
                  {cohesionTested ? (profile.grainCohesion === 'gritty' ? 'Gritty' : 'Solid') : 'Ready'}
                </span>
              </Button>

              <Button
                variant="ghost"
                type="button"
                className={`diagnostic-tool-btn ${phase1Tool === 'acid' ? 'active' : ''}`}
                onClick={() => setPhase1Tool('acid')}
                data-testid="phase1-tool-acid"
              >
                <div className="tool-btn-icon-box">🧪</div>
                <div className="tool-btn-content">
                  <span className="tool-btn-title">HCl Acid Dropper</span>
                  <span className="tool-btn-subtitle">Carbonate Effervescence</span>
                </div>
                <span className={`tool-btn-status ${phase1AcidTested ? 'completed' : ''}`}>
                  {phase1AcidTested ? (profile.acidReaction === 'vigorous' ? 'Fizzes' : 'Inert') : 'Ready'}
                </span>
              </Button>
            </div>

            <div className="family-lockin-card">
              <p className="eyebrow" style={{ marginBottom: 8 }}>Lock In Rock Family</p>
              <div className="family-choice-row">
                {(['igneous', 'sedimentary', 'metamorphic'] as RockFamily[]).map((fam) => (
                  <button
                    key={fam}
                    type="button"
                    className={`family-pill-btn ${selectedFamily === fam ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedFamily(fam);
                      setFamilyFeedback(null);
                    }}
                    data-testid={`select-family-${fam}`}
                  >
                    {fam.charAt(0).toUpperCase() + fam.slice(1)}
                  </button>
                ))}
              </div>
              {familyFeedback && (
                <p className="feedback-copy" style={{ color: '#9c2f2f', fontSize: 11, marginTop: 8 }}>
                  {familyFeedback}
                </p>
              )}
              <Button
                variant="ghost"
                type="button"
                className="open-logbook-btn"
                style={{ marginTop: 12 }}
                disabled={!selectedFamily || unlocking}
                onClick={handleLockFamily}
                data-testid="lock-family-button"
              >
                <Unlock size={15} /> Lock In Family &amp; Unlock Lab
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* PHASE 2: SPECIALTY SUB-LABS */}
      {phase === 2 && (
        <div className="rock-sublab-shell" data-testid={`rock-sublab-${profile.family}`}>
          {/* === A. IGNEOUS SUB-LAB === */}
          {profile.family === 'igneous' && (
            <div className="detective-grid">
              <section className="lab-table-card">
                <div className="lab-table-top">
                  <div className="lab-table-tag">
                    <Sparkles size={14} />
                    <span className="eyebrow">Igneous Specialty Sub-Lab</span>
                  </div>
                  <span className="case-id-badge">CASE #{String(caseIndex + 1).padStart(2, '0')} · IGNEOUS</span>
                </div>

                <div className="lab-table-stage">
                  {igneousTool === 'loupe' && igneousLoupeInspected && (
                    <div className="eyepiece-loupe-view" aria-hidden="true">
                      <IgneousGrainVisual profile={profile} porphyritic={caseIsPorphyritic} />
                    </div>
                  )}

                  <div className="specimen-pedestal">
                    <div className="pedestal-plate" />
                    <svg ref={rockRef} className="unknown-rock-svg" viewBox="0 0 240 200" aria-label="Unknown igneous rock">
                      <path
                        d="M44 132 L62 62 L120 34 L182 58 L206 116 L176 164 L92 172 Z"
                        fill={profile.silhouetteHue}
                        stroke="#2f2d29"
                        strokeWidth="3"
                      />
                    </svg>
                  </div>

                  {igneousTool === 'loupe' && (
                    <DraggableLoupeOverlay
                      rockRef={rockRef}
                      unlocked={igneousLoupeInspected}
                      onInspect={() => setIgneousLoupeInspected(true)}
                      label="Drag Grain-Size Loupe over rock"
                    />
                  )}
                </div>

                <div className="tool-stage-overlay">
                  {igneousTool === 'loupe' && (
                    <div>
                      <div className="tool-stage-header">
                        <h3 className="tool-stage-title"><Search size={18} /> Grain-Size Loupe</h3>
                        <span className="tool-stage-help">Drag the loupe over the rock and classify its texture</span>
                      </div>
                      <label className="observation-label" htmlFor="igneous-texture-select">Texture Classification</label>
                      <select
                        id="igneous-texture-select"
                        className="geological-dropdown"
                        value={igneousTextureChoice}
                        onChange={(e) => setIgneousTextureChoice(e.target.value as IgneousTexture | '')}
                        data-testid="igneous-texture-select"
                      >
                        <option value="">Select Igneous Texture...</option>
                        {IGNEOUS_TEXTURE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>

                      <label className="observation-label" htmlFor="igneous-porphyry-select" style={{ marginTop: 10 }}>
                        Porphyry Check (Larger phenocrysts in matrix?)
                      </label>
                      <select
                        id="igneous-porphyry-select"
                        className="geological-dropdown"
                        value={porphyryChoice}
                        onChange={(e) => setPorphyryChoice(e.target.value as PorphyryCheck | '')}
                        data-testid="igneous-porphyry-select"
                      >
                        <option value="">Select Porphyry Check...</option>
                        <option value="non-porphyritic">Non-porphyritic</option>
                        <option value="porphyritic">Porphyritic</option>
                      </select>
                    </div>
                  )}

                  {igneousTool === 'density' && (
                    <div>
                      <div className="tool-stage-header">
                        <h3 className="tool-stage-title">💧 Density Tank (Float Test)</h3>
                        <span className="tool-stage-help">Drag the rock into the water tank</span>
                      </div>
                      <DensityTankTest
                        specimenName={currentSpecimen.name}
                        hue={profile.silhouetteHue}
                        floats={Boolean(profile.floatsInWater)}
                        tested={densityTested}
                        onComplete={() => {
                          setDensityTested(true);
                          setDensityObservation(profile.floatsInWater ? 'floats' : 'sinks');
                        }}
                      />
                    </div>
                  )}

                  {igneousTool === 'color-index' && (
                    <div>
                      <div className="tool-stage-header">
                        <h3 className="tool-stage-title">🎨 Color Index &amp; Silica Slider</h3>
                        <span className="tool-stage-help">Slide to compare mineral darkness and classify silica content</span>
                      </div>
                      <div className="color-index-panel">
                        <div className="color-index-swatches">
                          <div
                            className="color-index-sample"
                            style={{ backgroundColor: profile.silhouetteHue }}
                            title="Specimen reference tone"
                          >
                            Specimen Tone
                          </div>
                          <div
                            className="color-index-sample"
                            style={{
                              backgroundColor: `rgb(${Math.round(230 - colorSliderValue * 1.85)}, ${Math.round(225 - colorSliderValue * 1.85)}, ${Math.round(218 - colorSliderValue * 1.82)})`,
                              color: colorSliderValue > 55 ? '#f5f3ee' : '#2b3930',
                            }}
                          >
                            Slider ({colorSliderValue}% Dark) · {sliderSilicaLabel}
                          </div>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={colorSliderValue}
                          onChange={(e) => setColorSliderValue(Number(e.target.value))}
                          className="color-index-range"
                          aria-label="Color index dark mineral percentage"
                          data-testid="color-index-slider"
                        />
                        {profile.colorIndexNote && (
                          <p className="tool-stage-help" style={{ marginTop: 6 }}>{profile.colorIndexNote}</p>
                        )}
                        <div className="family-choice-row" style={{ marginTop: 10 }}>
                          {IGNEOUS_SILICA_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              className={`family-pill-btn ${silicaChoice === opt.value ? 'selected' : ''}`}
                              onClick={() => setSilicaChoice(opt.value)}
                              data-testid={`silica-choice-${opt.value}`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              <aside className="diagnostic-sidebar">
                <div className="sidebar-header-card">
                  <p className="eyebrow">Igneous Toolkit</p>
                  <h2 className="sidebar-header-title">Specialty Tests</h2>
                </div>
                <div className="sidebar-tools-list">
                  <Button
                    variant="ghost"
                    type="button"
                    className={`diagnostic-tool-btn ${igneousTool === 'loupe' ? 'active' : ''}`}
                    onClick={() => setIgneousTool('loupe')}
                    data-testid="igneous-tool-loupe"
                  >
                    <div className="tool-btn-icon-box">🔍</div>
                    <div className="tool-btn-content">
                      <span className="tool-btn-title">Grain-Size Loupe</span>
                      <span className="tool-btn-subtitle">Phaneritic / Aphanitic / Glassy / Vesicular</span>
                    </div>
                    <span className={`tool-btn-status ${igneousTextureChoice ? 'completed' : ''}`}>
                      {igneousTextureChoice ? 'Logged' : 'Ready'}
                    </span>
                  </Button>

                  <Button
                    variant="ghost"
                    type="button"
                    className={`diagnostic-tool-btn ${igneousTool === 'density' ? 'active' : ''}`}
                    onClick={() => setIgneousTool('density')}
                    data-testid="igneous-tool-density"
                  >
                    <div className="tool-btn-icon-box">💧</div>
                    <div className="tool-btn-content">
                      <span className="tool-btn-title">Density Tank</span>
                      <span className="tool-btn-subtitle">Float vs. Sink Buoyancy</span>
                    </div>
                    <span className={`tool-btn-status ${densityTested ? 'completed' : ''}`}>
                      {densityTested ? (profile.floatsInWater ? 'Floats' : 'Sinks') : 'Ready'}
                    </span>
                  </Button>

                  <Button
                    variant="ghost"
                    type="button"
                    className={`diagnostic-tool-btn ${igneousTool === 'color-index' ? 'active' : ''}`}
                    onClick={() => setIgneousTool('color-index')}
                    data-testid="igneous-tool-color"
                  >
                    <div className="tool-btn-icon-box">🎨</div>
                    <div className="tool-btn-content">
                      <span className="tool-btn-title">Color Index Slider</span>
                      <span className="tool-btn-subtitle">Felsic / Intermediate / Mafic</span>
                    </div>
                    <span className={`tool-btn-status ${silicaChoice ? 'completed' : ''}`}>
                      {silicaChoice ? 'Logged' : 'Ready'}
                    </span>
                  </Button>
                </div>

                {/* Igneous Submission Grid */}
                <div className="family-lockin-card">
                  <p className="eyebrow" style={{ marginBottom: 8 }}>Identify Igneous Rock</p>
                  <div className="rock-submission-grid" data-testid="igneous-submission-grid">
                    {familyCandidates.map((cand) => (
                      <button
                        key={cand.id}
                        type="button"
                        className={`rock-grid-btn ${selectedRockId === cand.id ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedRockId(cand.id);
                          setSubmissionFeedback(null);
                        }}
                        data-testid={`submit-candidate-${cand.id}`}
                      >
                        {cand.name}
                      </button>
                    ))}
                  </div>
                  {submissionFeedback && (
                    <p className="feedback-copy" style={{ color: '#9c2f2f', fontSize: 11, marginTop: 8 }}>
                      {submissionFeedback}
                    </p>
                  )}
                  <Button
                    variant="ghost"
                    type="button"
                    className="open-logbook-btn"
                    style={{ marginTop: 12 }}
                    disabled={!selectedRockId}
                    onClick={handleSubmitRock}
                    data-testid="confirm-rock-identification"
                  >
                    <CheckCircle2 size={15} /> Confirm Rock Identity
                  </Button>
                </div>
              </aside>
            </div>
          )}

          {/* === B. SEDIMENTARY SUB-LAB === */}
          {profile.family === 'sedimentary' && (
            <div>
              <StepProgressBar
                steps={[
                  'Step 1: Hand-Lens Texture Inspection',
                  'Step 2: Origin Classification',
                  'Step 3: Diagnostic Tool & Identification',
                ]}
                currentStep={sedStep}
              />

              <div className="detective-grid">
                <section className="lab-table-card">
                  <div className="lab-table-top">
                    <div className="lab-table-tag">
                      <Sparkles size={14} />
                      <span className="eyebrow">Sedimentary Specialty Sub-Lab</span>
                    </div>
                    <span className="case-id-badge">CASE #{String(caseIndex + 1).padStart(2, '0')} · SEDIMENTARY</span>
                  </div>

                  <div className="lab-table-stage">
                    {sedLoupeInspected && (
                      <div className="eyepiece-loupe-view" aria-hidden="true">
                        <SedimentaryLensVisual profile={profile} />
                      </div>
                    )}

                    {acidDropping && <div className="falling-droplet" aria-hidden="true" />}
                    {acidBubbling && (
                      <div className="effervescent-bubbles-container fizz-strong" role="img" aria-label="Violent fizzing">
                        <span className="acid-bubble" style={{ left: '25%', animationDelay: '0s', ['--bx' as string]: '-8px' }} />
                        <span className="acid-bubble" style={{ left: '50%', animationDelay: '0.2s', ['--bx' as string]: '10px' }} />
                        <span className="acid-bubble" style={{ left: '72%', animationDelay: '0.3s', ['--bx' as string]: '-10px' }} />
                      </div>
                    )}

                    <div className="specimen-pedestal">
                      <div className="pedestal-plate" />
                      <svg ref={rockRef} className="unknown-rock-svg" viewBox="0 0 240 200" aria-label="Unknown sedimentary rock">
                        <path
                          d="M44 132 L62 62 L120 34 L182 58 L206 116 L176 164 L92 172 Z"
                          fill={profile.silhouetteHue}
                          stroke="#2f2d29"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>

                    {sedStep <= 2 && (
                      <DraggableLoupeOverlay
                        rockRef={rockRef}
                        unlocked={sedLoupeInspected}
                        onInspect={() => {
                          setSedLoupeInspected(true);
                          if (sedStep === 1) setSedStep(2);
                        }}
                        label="Drag hand-lens over sedimentary rock"
                      />
                    )}

                    {sedStep === 3 && (sedOriginChoice === 'chemical' || sedOriginChoice === 'biochemical') && (
                      <RockAcidDropperGesture
                        rockRef={rockRef}
                        tested={sedAcidTested}
                        onComplete={() => triggerAcidDrop(() => setSedAcidTested(true))}
                      />
                    )}
                  </div>

                  <div className="tool-stage-overlay">
                    {sedStep <= 2 && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title"><Search size={18} /> Hand-Lens &amp; Origin Classification</h3>
                          <span className="tool-stage-help">Drag the magnifying loupe over the rock, then lock in its origin</span>
                        </div>
                        <ul className="sed-guidance-list">
                          <li>Do you see sand grains or pebbles? → <strong>Clastic</strong></li>
                          <li>Is it a smooth, uniform block with no grains? → <strong>Chemical</strong></li>
                          <li>Do you see shell bits or fossils? → <strong>Biochemical</strong></li>
                        </ul>
                        <div className="family-choice-row" style={{ marginTop: 10 }}>
                          {(['clastic', 'chemical', 'biochemical'] as SedimentaryOrigin[]).map((orig) => (
                            <button
                              key={orig}
                              type="button"
                              className={`family-pill-btn ${sedOriginChoice === orig ? 'selected' : ''}`}
                              onClick={() => {
                                setSedOriginChoice(orig);
                                setSedOriginFeedback(null);
                              }}
                              data-testid={`sed-origin-${orig}`}
                            >
                              {orig.charAt(0).toUpperCase() + orig.slice(1)}
                            </button>
                          ))}
                        </div>
                        {sedOriginFeedback && (
                          <p className="feedback-copy" style={{ color: sedOriginConfirmed ? '#2b5e36' : '#9c2f2f', fontSize: 11, marginTop: 8 }}>
                            {sedOriginFeedback}
                          </p>
                        )}
                        <Button
                          variant="ghost"
                          type="button"
                          className="next-button"
                          style={{ marginTop: 10 }}
                          disabled={!sedOriginChoice}
                          onClick={handleSedOriginLock}
                          data-testid="lock-sed-origin-btn"
                        >
                          Lock In Origin <ArrowRight size={14} />
                        </Button>
                      </div>
                    )}

                    {sedStep === 3 && sedOriginChoice === 'clastic' && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title">🪨 Clast &amp; Grain Analyzer</h3>
                          <span className="tool-stage-help">Select the clast size and shape observed</span>
                        </div>
                        <div className="rock-option-grid">
                          {[
                            { value: 'coarse-angular' as ClastProfile, label: 'Coarse + Sharp/Angular Fragments', hint: 'Points to Breccia' },
                            { value: 'coarse-rounded' as ClastProfile, label: 'Coarse + Smooth/Rounded Pebbles', hint: 'Points to Conglomerate' },
                            { value: 'medium-sand' as ClastProfile, label: 'Medium Sand Grains (Gritty Texture)', hint: 'Points to Sandstone' },
                            { value: 'fine-mud' as ClastProfile, label: 'Fine Mud/Clay (Splits into thin flat sheets)', hint: 'Points to Shale' },
                          ].map((item) => (
                            <button
                              key={item.value}
                              type="button"
                              className={`rock-choice-pill ${clastChoice === item.value ? 'selected' : ''}`}
                              onClick={() => setClastChoice(item.value)}
                              data-testid={`clast-option-${item.value}`}
                            >
                              <strong>{item.label}</strong>
                              <span>{item.hint}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {sedStep === 3 && sedOriginChoice === 'chemical' && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title"><FlaskConical size={18} /> Chemical Toolkit: HCl Acid + Glass Scratch Plate</h3>
                          <span className="tool-stage-help">Drag the HCl dropper over the rock above, and drag the specimen across the glass plate below</span>
                        </div>
                        <div className="dual-physical-tests">
                          <div className="acid-side-card" data-testid="sed-acid-status-card">
                            <span className="acid-side-icon"><FlaskConical size={20} /></span>
                            <div className="glass-scratch-side-result">
                              <strong>10% HCl Acid Dropper</strong>
                              <span>
                                {sedAcidTested
                                  ? profile.acidReaction === 'vigorous'
                                    ? 'Violent Effervescence / Bubbling'
                                    : 'No reaction with 10% HCl'
                                  : 'Drag & hold the flask icon over the rock above'}
                              </span>
                            </div>
                          </div>
                          <GlassScratchPlateTest
                            hue={profile.silhouetteHue}
                            scratchesGlass={profile.scratchesGlass}
                            tested={sedGlassTested}
                            onComplete={() => setSedGlassTested(true)}
                          />
                        </div>
                      </div>
                    )}

                    {sedStep === 3 && sedOriginChoice === 'biochemical' && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title"><FlaskConical size={18} /> Biochemical Toolkit: HCl Acid Dropper + Shell Inspector</h3>
                          <span className="tool-stage-help">Drag the HCl dropper over the specimen above</span>
                        </div>
                        <p className="feedback-copy">
                          Shell Inspector: Fossilized shell fragments embedded in fine carbonate matrix.
                        </p>
                        {sedAcidTested && (
                          <div className="answer-feedback correct" style={{ marginTop: 8 }}>
                            <div className="feedback-title">
                              <Droplet size={14} /> Violent Effervescence / Bubbling on shell fragments
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </section>

                <aside className="diagnostic-sidebar">
                  <div className="family-lockin-card">
                    <p className="eyebrow" style={{ marginBottom: 8 }}>Identify Sedimentary Rock</p>
                    <div className="rock-submission-grid" data-testid="sedimentary-submission-grid">
                      {familyCandidates.map((cand) => (
                        <button
                          key={cand.id}
                          type="button"
                          className={`rock-grid-btn ${selectedRockId === cand.id ? 'selected' : ''}`}
                          onClick={() => {
                            setSelectedRockId(cand.id);
                            setSubmissionFeedback(null);
                          }}
                          disabled={sedEnvStepActive}
                          data-testid={`submit-candidate-${cand.id}`}
                        >
                          {cand.name}
                        </button>
                      ))}
                    </div>
                    {submissionFeedback && (
                      <p className="feedback-copy" style={{ color: '#9c2f2f', fontSize: 11, marginTop: 8 }}>
                        {submissionFeedback}
                      </p>
                    )}
                    <Button
                      variant="ghost"
                      type="button"
                      className="open-logbook-btn"
                      style={{ marginTop: 12 }}
                      disabled={!selectedRockId || sedEnvStepActive}
                      onClick={handleSubmitRock}
                      data-testid="confirm-rock-identification"
                    >
                      <CheckCircle2 size={15} /> Confirm Identification
                    </Button>
                  </div>
                </aside>
              </div>

              {/* BONUS STEP: DEPOSITIONAL ENVIRONMENT MAP */}
              {sedEnvStepActive && (
                <section className="depo-env-panel" data-testid="depositional-environment-step">
                  <div className="tool-stage-header">
                    <div>
                      <p className="eyebrow">Bonus Deduction · {currentSpecimen.name} Confirmed</p>
                      <h3 className="tool-stage-title">Depositional Environment Map</h3>
                    </div>
                    <span className="tool-stage-help">
                      Based on your lab clues, select all environments where this rock could form.
                    </span>
                  </div>

                  <DepositionalEnvironmentMap
                    selectedZones={selectedEnvZones}
                    locked={Boolean(envEvaluation)}
                    zoneResults={envEvaluation?.zoneResults ?? null}
                    onToggleZone={(zone) => {
                      setSelectedEnvZones((prev) =>
                        prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone],
                      );
                    }}
                  />

                  {!envEvaluation ? (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
                      <Button
                        variant="ghost"
                        type="button"
                        className="next-button"
                        disabled={selectedEnvZones.length === 0}
                        onClick={() => {
                          const evalRes = evaluateEnvironmentSelection(
                            selectedEnvZones,
                            profile.validEnvironments ?? [],
                            profile.environmentExplanations,
                          );
                          setEnvEvaluation(evalRes);
                        }}
                        data-testid="lock-environments-button"
                      >
                        Lock In Environments <ArrowRight size={14} />
                      </Button>
                    </div>
                  ) : (
                    <div className="depo-eval-summary" data-testid="depositional-evaluation-results">
                      <div className="depo-eval-score">
                        <strong>
                          {envEvaluation.tier === 'exact'
                            ? 'Exact Match! Full Environment Bonus (+1.0)'
                            : envEvaluation.tier === 'partial'
                              ? `Partial Match (+${envEvaluation.score})`
                              : 'No valid environments matched (+0)'}
                        </strong>
                      </div>
                      <ul className="depo-explanation-list">
                        {envEvaluation.zoneResults.map((zr) => (
                          <li key={zr.zone} className={`depo-exp-item depo-exp-${zr.status}`}>
                            <strong>{zr.label} ({zr.status}):</strong> {zr.explanation}
                          </li>
                        ))}
                      </ul>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
                        <Button
                          variant="ghost"
                          type="button"
                          className="next-button"
                          onClick={() => {
                            setCaseSolved(true);
                            setSolvedCasesCount((c) => c + 1);
                          }}
                          data-testid="proceed-completion-modal"
                        >
                          View Completion Summary <ArrowRight size={14} />
                        </Button>
                      </div>
                    </div>
                  )}
                </section>
              )}
            </div>
          )}

          {/* === C. METAMORPHIC SUB-LAB === */}
          {profile.family === 'metamorphic' && (
            <div>
              <StepProgressBar
                steps={[
                  'Step 1: Fabric & Alignment Scan',
                  'Step 2: Structure Classification',
                  'Step 3: Diagnostic Tool & Identification',
                ]}
                currentStep={metaStep}
              />

              <div className="detective-grid">
                <section className="lab-table-card">
                  <div className="lab-table-top">
                    <div className="lab-table-tag">
                      <Sparkles size={14} />
                      <span className="eyebrow">Metamorphic Specialty Sub-Lab</span>
                    </div>
                    <span className="case-id-badge">CASE #{String(caseIndex + 1).padStart(2, '0')} · METAMORPHIC</span>
                  </div>

                  <div className="lab-table-stage">
                    {metaLoupeInspected && (
                      <div className="eyepiece-loupe-view" aria-hidden="true">
                        <MetamorphicFabricVisual profile={profile} />
                      </div>
                    )}

                    {acidDropping && <div className="falling-droplet" aria-hidden="true" />}
                    {acidBubbling && (
                      <div className="effervescent-bubbles-container fizz-strong" role="img" aria-label="Violent fizzing">
                        <span className="acid-bubble" style={{ left: '25%', animationDelay: '0s', ['--bx' as string]: '-8px' }} />
                        <span className="acid-bubble" style={{ left: '50%', animationDelay: '0.2s', ['--bx' as string]: '10px' }} />
                        <span className="acid-bubble" style={{ left: '72%', animationDelay: '0.3s', ['--bx' as string]: '-10px' }} />
                      </div>
                    )}

                    <div className="specimen-pedestal">
                      <div className="pedestal-plate" />
                      <svg ref={rockRef} className="unknown-rock-svg" viewBox="0 0 240 200" aria-label="Unknown metamorphic rock">
                        <path
                          d="M44 132 L62 62 L120 34 L182 58 L206 116 L176 164 L92 172 Z"
                          fill={profile.silhouetteHue}
                          stroke="#2f2d29"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>

                    {metaStep <= 2 && (
                      <DraggableLoupeOverlay
                        rockRef={rockRef}
                        unlocked={metaLoupeInspected}
                        onInspect={() => {
                          setMetaLoupeInspected(true);
                          if (metaStep === 1) setMetaStep(2);
                        }}
                        label="Drag Texture Zoom Loupe over metamorphic rock"
                      />
                    )}

                    {metaStep === 3 && metaStructureChoice === 'non-foliated' && (
                      <RockAcidDropperGesture
                        rockRef={rockRef}
                        tested={metaAcidTested}
                        onComplete={() => triggerAcidDrop(() => setMetaAcidTested(true))}
                      />
                    )}
                  </div>

                  <div className="tool-stage-overlay">
                    {metaStep <= 2 && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title"><Search size={18} /> Fabric Scan &amp; Structure Classification</h3>
                          <span className="tool-stage-help">Drag the Texture Zoom loupe over the rock, then classify structure</span>
                        </div>
                        <div className="rock-option-grid">
                          <button
                            type="button"
                            className={`rock-choice-pill ${metaStructureChoice === 'foliated' ? 'selected' : ''}`}
                            onClick={() => {
                              setMetaStructureChoice('foliated');
                              setMetaToast(null);
                            }}
                            data-testid="meta-structure-foliated"
                          >
                            <strong>Foliated (Contains aligned bands, stripes, or sheet layers)</strong>
                            <span>Parallel lines, wavy bands, or shimmering mica sheets</span>
                          </button>
                          <button
                            type="button"
                            className={`rock-choice-pill ${metaStructureChoice === 'non-foliated' ? 'selected' : ''}`}
                            onClick={() => {
                              setMetaStructureChoice('non-foliated');
                              setMetaToast(null);
                            }}
                            data-testid="meta-structure-non-foliated"
                          >
                            <strong>Non-Foliated (Massive, uniform structure with no bands or layers)</strong>
                            <span>Uniform interlocking sugary crystals, zero stripes</span>
                          </button>
                        </div>
                        <div className="meta-grade-slider-box">
                          <label className="observation-label" htmlFor="meta-grade-slider">
                            Metamorphic Grade: <strong>{METAMORPHIC_GRADE_OPTIONS[metaGradeIndex]?.label}</strong>
                          </label>
                          <input
                            id="meta-grade-slider"
                            type="range"
                            min={0}
                            max={3}
                            step={1}
                            value={metaGradeIndex}
                            onChange={(e) => {
                              setMetaGradeIndex(Number(e.target.value));
                              setMetaGradeTouched(true);
                            }}
                            className="color-index-range"
                            data-testid="metamorphic-grade-slider"
                          />
                          <div className="meta-grade-ticks">
                            {METAMORPHIC_GRADE_OPTIONS.map((g, i) => (
                              <span key={g.value} className={metaGradeIndex === i ? 'active' : ''}>
                                {g.label}
                              </span>
                            ))}
                          </div>
                        </div>

                        {metaToast && (
                          <div className={`answer-feedback ${metaStructureConfirmed ? 'correct' : 'incorrect'}`} style={{ marginTop: 10 }}>
                            <div className="feedback-title">{metaToast}</div>
                          </div>
                        )}
                        <Button
                          variant="ghost"
                          type="button"
                          className="next-button"
                          style={{ marginTop: 10 }}
                          disabled={!metaStructureChoice}
                          onClick={handleMetaStructureLock}
                          data-testid="lock-meta-structure-btn"
                        >
                          Confirm Structure <ArrowRight size={14} />
                        </Button>
                      </div>
                    )}

                    {metaStep === 3 && metaStructureChoice === 'foliated' && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title">🪨 Foliation Grade &amp; Banding Analyzer</h3>
                          <span className="tool-stage-help">Select the foliation grade observed</span>
                        </div>
                        <div className="rock-option-grid">
                          <button
                            type="button"
                            className={`rock-choice-pill ${foliationChoice === 'schistosity-mica' ? 'selected' : ''}`}
                            onClick={() => setFoliationChoice('schistosity-mica')}
                            data-testid="foliation-schist"
                          >
                            <strong>Shimmering mica flakes, medium-coarse wavy mineral alignment</strong>
                            <span>Identifies Schist</span>
                          </button>
                          <button
                            type="button"
                            className={`rock-choice-pill ${foliationChoice === 'gneissic-banding' ? 'selected' : ''}`}
                            onClick={() => setFoliationChoice('gneissic-banding')}
                            data-testid="foliation-gneiss"
                          >
                            <strong>Striking zebra-stripe alternating light (quartz/feldspar) and dark (biotite/hornblende) bands</strong>
                            <span>Identifies Gneiss</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {metaStep === 3 && metaStructureChoice === 'non-foliated' && (
                      <div>
                        <div className="tool-stage-header">
                          <h3 className="tool-stage-title"><FlaskConical size={18} /> Non-Foliated Toolkit: HCl Acid + Glass Scratch Plate</h3>
                          <span className="tool-stage-help">Drag the HCl dropper over the rock above, and drag the specimen across the glass plate below</span>
                        </div>
                        <div className="dual-physical-tests">
                          <div className="acid-side-card" data-testid="meta-acid-status-card">
                            <span className="acid-side-icon"><FlaskConical size={20} /></span>
                            <div className="glass-scratch-side-result">
                              <strong>10% HCl Acid Dropper</strong>
                              <span>
                                {metaAcidTested
                                  ? profile.acidReaction === 'vigorous'
                                    ? 'Violent Effervescence / Bubbling'
                                    : 'No reaction with 10% HCl'
                                  : 'Drag & hold the flask icon over the rock above'}
                              </span>
                            </div>
                          </div>
                          <GlassScratchPlateTest
                            hue={profile.silhouetteHue}
                            scratchesGlass={profile.scratchesGlass}
                            tested={metaGlassTested}
                            onComplete={() => setMetaGlassTested(true)}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                <aside className="diagnostic-sidebar">
                  <div className="family-lockin-card">
                    <p className="eyebrow" style={{ marginBottom: 8 }}>Identify Metamorphic Rock</p>
                    <div className="rock-submission-grid" data-testid="metamorphic-submission-grid">
                      {familyCandidates.map((cand) => (
                        <button
                          key={cand.id}
                          type="button"
                          className={`rock-grid-btn ${selectedRockId === cand.id ? 'selected' : ''}`}
                          onClick={() => {
                            setSelectedRockId(cand.id);
                            setSubmissionFeedback(null);
                          }}
                          data-testid={`submit-candidate-${cand.id}`}
                        >
                          {cand.name}
                        </button>
                      ))}
                    </div>
                    {submissionFeedback && (
                      <p className="feedback-copy" style={{ color: '#9c2f2f', fontSize: 11, marginTop: 8 }}>
                        {submissionFeedback}
                      </p>
                    )}
                    <Button
                      variant="ghost"
                      type="button"
                      className="open-logbook-btn"
                      style={{ marginTop: 12 }}
                      disabled={!selectedRockId}
                      onClick={handleSubmitRock}
                      data-testid="confirm-rock-identification"
                    >
                      <CheckCircle2 size={15} /> Confirm Identification
                    </Button>
                  </div>
                </aside>
              </div>
            </div>
          )}

          {/* LAB NOTEBOOK AT BOTTOM OF SCREEN */}
          <section className="rock-lab-notebook" aria-label="Lab Notebook" data-testid="rock-lab-notebook">
            <div className="rock-notebook-header">
              <BookOpen size={18} />
              <h3>Lab Notebook · Logged Observations</h3>
            </div>
            <div className="rock-notebook-grid">
              <div className="logbook-evidence-item">
                <div className="evidence-item-header">
                  <span className="evidence-item-title">Grand Family</span>
                  <span className="mono-label">Locked</span>
                </div>
                <div className="evidence-item-val">{profile.family.toUpperCase()}</div>
              </div>

              {profile.family === 'igneous' && (
                <>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Grain-Size Texture</span>
                      <span className="mono-label">{igneousTextureChoice ? 'Recorded' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">
                      {igneousTextureChoice || 'Not recorded'}
                      {porphyryChoice ? ` · ${porphyryChoice}` : ''}
                    </div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Density Tank</span>
                      <span className="mono-label">{densityTested ? 'Recorded' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">{densityTested ? (profile.floatsInWater ? 'Floats' : 'Sinks') : 'Not tested'}</div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Color Index / Silica</span>
                      <span className="mono-label">{silicaChoice ? 'Recorded' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">{silicaChoice || 'Not recorded'}</div>
                  </div>
                </>
              )}

              {profile.family === 'sedimentary' && (
                <>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Origin</span>
                      <span className="mono-label">{sedOriginConfirmed ? 'Locked' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">{sedOriginChoice || 'Not classified'}</div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Clast Shape / Size</span>
                      <span className="mono-label">{clastChoice ? 'Recorded' : 'N/A'}</span>
                    </div>
                    <div className="evidence-item-val">{clastChoice || '—'}</div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Acid / Hardness</span>
                      <span className="mono-label">{sedAcidTested || sedGlassTested ? 'Recorded' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">
                      {sedAcidTested ? (profile.acidReaction === 'vigorous' ? 'Fizzes' : 'No fizz') : 'Acid: —'} ·{' '}
                      {sedGlassTested ? (profile.scratchesGlass ? 'Scratches glass' : 'Soft (<6.5)') : 'Glass: —'}
                    </div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Depositional Map</span>
                      <span className="mono-label">{envEvaluation ? 'Evaluated' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">
                      {envEvaluation
                        ? `${envEvaluation.tier.toUpperCase()} (${selectedEnvZones.join(', ')})`
                        : selectedEnvZones.length > 0
                          ? selectedEnvZones.join(', ')
                          : 'Not selected'}
                    </div>
                  </div>
                </>
              )}

              {profile.family === 'metamorphic' && (
                <>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Structure &amp; Grade</span>
                      <span className="mono-label">{metaStructureConfirmed ? 'Locked' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">
                      {metaStructureChoice || 'Not classified'}
                      {metaGradeChoice ? ` · ${metaGradeChoice}` : ''}
                    </div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Foliation Grade</span>
                      <span className="mono-label">{foliationChoice ? 'Recorded' : 'N/A'}</span>
                    </div>
                    <div className="evidence-item-val">{foliationChoice || '—'}</div>
                  </div>
                  <div className="logbook-evidence-item">
                    <div className="evidence-item-header">
                      <span className="evidence-item-title">Acid / Hardness</span>
                      <span className="mono-label">{metaAcidTested || metaGlassTested ? 'Recorded' : 'Pending'}</span>
                    </div>
                    <div className="evidence-item-val">
                      {metaAcidTested ? (profile.acidReaction === 'vigorous' ? 'Fizzes' : 'No fizz') : 'Acid: —'} ·{' '}
                      {metaGlassTested ? (profile.scratchesGlass ? 'Scratches glass' : 'Soft (<6.5)') : 'Glass: —'}
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      {/* GIVE UP MODAL */}
      {confirmGiveUp && (
        <div className="logbook-overlay" role="dialog" aria-modal="true" aria-labelledby="rock-give-up-title">
          <div className="give-up-modal">
            <h2 id="rock-give-up-title">Give up this case?</h2>
            <p>The rock specimen will be revealed. This case won’t count as solved.</p>
            <div className="give-up-actions">
              <Button variant="outline" onClick={() => setConfirmGiveUp(false)}>Keep investigating</Button>
              <Button onClick={() => { setGivenUp(true); setConfirmGiveUp(false); }}>Reveal specimen</Button>
            </div>
          </div>
        </div>
      )}

      {/* COMPLETION / RESULTS MODAL */}
      {(caseSolved || givenUp) && (
        <div className="logbook-overlay" role="dialog" aria-modal="true" data-testid="rock-completion-modal">
          <div className="logbook-modal" style={{ maxWidth: 680 }}>
            <div className="logbook-modal-header">
              <h2 className="logbook-modal-title">
                <CheckCircle2 size={22} /> {givenUp ? 'Case Closed · Specimen Revealed' : 'Rock Identification Confirmed!'}
              </h2>
            </div>
            <div style={{ padding: 24, textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'var(--app-font-serif)', fontSize: 30, margin: '4px 0', color: '#2b3930' }}>
                {currentSpecimen.name}
              </h3>
              <p style={{ fontSize: 12, color: '#68736a', margin: '0 0 14px' }}>
                {currentSpecimen.kind}
              </p>

              <img
                className="hypothesis-reward-photo"
                src={currentSpecimen.image}
                alt={currentSpecimen.alt}
                data-testid="rock-reward-photo"
              />

              {profile.depositionalEnvironment && (
                <div className="fact-card" style={{ textAlign: 'left', marginTop: 14 }}>
                  <div className="fact-label">Depositional Environment</div>
                  <p className="fact-copy">{profile.depositionalEnvironment}</p>
                </div>
              )}

              {profile.transformationStory && (
                <div className="fact-card" style={{ textAlign: 'left', marginTop: 14 }}>
                  <div className="fact-label">Geological Transformation Story</div>
                  <p className="fact-copy">
                    {profile.parentRock ? `Parent Rock: ${profile.parentRock}. ` : ''}
                    {profile.transformationStory}
                  </p>
                </div>
              )}

              <p style={{ fontSize: 12, lineHeight: 1.5, color: '#435146', margin: '12px auto' }}>
                {currentSpecimen.fact}
              </p>

              {observationChecks && observationChecks.length > 0 && (
                <section className="observation-review" aria-label="Observation verification">
                  <h4>Observation verification</h4>
                  <p>{observationChecks.filter((c) => c.status === 'correct').length} of {observationChecks.length} observations correct</p>
                  <dl>
                    {observationChecks.map((check) => (
                      <div key={check.property} className={`observation-check observation-check-${check.status}`}>
                        <dt>{check.property}</dt>
                        <dd>
                          <strong>
                            {check.status === 'correct' ? 'Correct' : check.status === 'incorrect' ? 'Incorrect' : 'Not recorded'}
                          </strong>
                          <span>Your selection: {check.selected || 'Unknown'}</span>
                          {check.status !== 'correct' && <span>Expected: {check.expected}</span>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center' }}>
                <Button
                  variant="ghost"
                  type="button"
                  className="mode-start-button"
                  onClick={nextCase}
                  style={{ width: 'auto', minHeight: 40, padding: '0 20px' }}
                  data-testid="rock-next-case-button"
                >
                  Investigate Next Rock <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
