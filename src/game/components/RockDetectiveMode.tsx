import { useState, useRef, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LabGesture } from './LabGesture';
import { ObservationReview } from './ObservationReview';
import { LusterVisual, BreakVisual } from './DiagnosticVisuals';
import { LUSTER_OPTIONS, FRACTURE_OPTIONS, CLEAVAGE_OPTIONS, shuffleCases, eligibleCases, scratchBites, acidIntensity, solvedCredit, verifyObservations, type ObservationCheck } from '../detective-rules';
import type { SpecimenQuestion } from '../game-data';
import {
  getDiagnosticProperties,
  SCRATCH_TOOLS,
  type ScratchToolId,
} from '../detective-data';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Droplet,
  Eye,
  FileQuestion,
  FlaskConical,
  Hammer,
  HelpCircle,
  Magnet,
  Palette,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';

interface RockDetectiveModeProps {
  specimens: SpecimenQuestion[];
  onExit: () => void;
}

type ActiveTool = 'luster' | 'streak' | 'scratch' | 'hammer' | 'acid' | 'magnet' | null;

export function RockDetectiveMode({ specimens, onExit }: RockDetectiveModeProps) {
  const mineralSpecimens = useMemo(() => specimens.filter((s) => s.kind === 'Mineral'), [specimens]);
  const availableSpecimens = useMemo(() => eligibleCases(mineralSpecimens), [mineralSpecimens]);
  const [caseDeck, setCaseDeck] = useState(() => shuffleCases(availableSpecimens));
  const [caseIndex, setCaseIndex] = useState(0);
  const currentSpecimen = caseDeck[caseIndex % Math.max(1, caseDeck.length)] ?? mineralSpecimens[0];
  const diagnostic = useMemo(() => getDiagnosticProperties(currentSpecimen?.id ?? ''), [currentSpecimen?.id]);
  const rockRef = useRef<SVGSVGElement>(null);
  const [lusterSelection, setLusterSelection] = useState('');
  const [fractureSelection, setFractureSelection] = useState('');
  const [cleavageSelection, setCleavageSelection] = useState('');
  const [givenUp, setGivenUp] = useState(false);
  const [confirmGiveUp, setConfirmGiveUp] = useState(false);
  const [observedAcid, setObservedAcid] = useState<'strong' | 'weak' | 'none'>('none');
  // Active Tool selection
  const [activeTool, setActiveTool] = useState<ActiveTool>('streak');

  // Test states for current case
  const [streakProgress, setStreakProgress] = useState(0);
  const [streakUnlocked, setStreakUnlocked] = useState(false);
  const [isDraggingStreak, setIsDraggingStreak] = useState(false);
  const streakTrackRef = useRef<HTMLDivElement>(null);

  const [selectedScratchTool, setSelectedScratchTool] = useState<ScratchToolId>('penny');
  const [scratchHistory, setScratchHistory] = useState<Record<ScratchToolId, boolean>>({
    fingernail: false,
    penny: false,
    knife: false,
    glass: false,
  });
  const [scratchAnimating, setScratchAnimating] = useState(false);
  const [scratchResult, setScratchResult] = useState<{
    toolName: string;
    bites: boolean;
    message: string;
  } | null>(null);

  const [hammerStriking, setHammerStriking] = useState(false);
  const [hammerTested, setHammerTested] = useState(false);

  const [acidDropping, setAcidDropping] = useState(false);
  const [acidTested, setAcidTested] = useState(false);
  const [acidBubbling, setAcidBubbling] = useState(false);

  const [magnetActive, setMagnetActive] = useState(false);
  const [magnetTested, setMagnetTested] = useState(false);

  const [lusterTested, setLusterTested] = useState(false);

  // Logbook State
  const [isLogbookOpen, setIsLogbookOpen] = useState(false);
  const [logbookSearch, setLogbookSearch] = useState('');
  const [selectedHypothesis, setSelectedHypothesis] = useState<string | null>(null);
  const [hypothesisResult, setHypothesisResult] = useState<{
    correct: boolean;
    feedback: string;
  } | null>(null);
  const [caseSolved, setCaseSolved] = useState(false);
  const [observationChecks, setObservationChecks] = useState<ObservationCheck[] | null>(null);
  const [solvedCasesCount, setSolvedCasesCount] = useState(0);
  const pendingTests = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clearPendingTests = () => {
    pendingTests.current.forEach(clearTimeout);
    pendingTests.current = [];
  };
  useEffect(() => clearPendingTests, []);
  const scheduleTest = (callback: () => void, delay: number) => {
    pendingTests.current.push(setTimeout(callback, delay));
  };

  // Reset tests when advancing to next case
  const resetCaseState = (newIndex: number) => {
    clearPendingTests();
    setCaseIndex(newIndex);
    setLusterSelection('');
    setFractureSelection('');
    setCleavageSelection('');
    setGivenUp(false);
    setConfirmGiveUp(false);
    setLogbookSearch('');
    setObservedAcid('none');
    setScratchAnimating(false);
    setActiveTool('streak');
    setStreakProgress(0);
    setStreakUnlocked(false);
    setScratchHistory({ fingernail: false, penny: false, knife: false, glass: false });
    setScratchResult(null);
    setHammerTested(false);
    setHammerStriking(false);
    setAcidTested(false);
    setAcidDropping(false);
    setAcidBubbling(false);
    setMagnetTested(false);
    setMagnetActive(false);
    setLusterTested(false);
    setSelectedHypothesis(null);
    setHypothesisResult(null);
    setCaseSolved(false);
    setObservationChecks(null);
    setIsLogbookOpen(false);
  };

  const nextCase = () => {
    if ((caseIndex + 1) % caseDeck.length === 0) {
      setCaseDeck(shuffleCases(availableSpecimens, currentSpecimen?.id));
    }
    resetCaseState(caseIndex + 1);
  };

  // Hardness bounds calculator based on scratch history
  const hardnessBounds = useMemo(() => {
    let lowerBound = 0;
    let upperBound = 10;
    let anyTested = false;

    for (const tool of SCRATCH_TOOLS) {
      if (scratchHistory[tool.id]) {
        anyTested = true;
        if (scratchBites(tool.hardness, diagnostic.hardness)) {
          // Tool bit into mineral => Mineral hardness <= Tool hardness
          upperBound = Math.min(upperBound, tool.hardness);
        } else {
          // Tool slid off => Mineral hardness > Tool hardness
          lowerBound = Math.max(lowerBound, tool.hardness);
        }
      }
    }

    if (!anyTested) return 'Untested';
    if (lowerBound > 0 && upperBound < 10) return `${lowerBound} < Mohs ≤ ${upperBound}`;
    if (lowerBound > 0) return `Mohs > ${lowerBound}`;
    if (upperBound < 10) return `Mohs ≤ ${upperBound}`;
    return 'Narrowing...';
  }, [scratchHistory, diagnostic.hardness]);

  // Total tests completed count
  const testsCompletedCount = useMemo(() => {
    let count = 0;
    if (lusterTested) count++;
    if (streakUnlocked) count++;
    if (Object.values(scratchHistory).some(Boolean)) count++;
    if (hammerTested) count++;
    if (acidTested) count++;
    if (magnetTested) count++;
    return count;
  }, [lusterTested, streakUnlocked, scratchHistory, hammerTested, acidTested, magnetTested]);

  // STREAK SLIDER LOGIC
  const handleStreakPointerDown = (e: React.PointerEvent) => {
    setIsDraggingStreak(true);
    try {
      if (e.target && typeof (e.target as HTMLElement).setPointerCapture === 'function' && e.pointerId !== undefined) {
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }
    } catch {
      // safe fallback if simulated or unsupported pointer
    }
    updateStreakFromPointer(e.clientY);
  };

  const handleStreakPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingStreak) return;
    updateStreakFromPointer(e.clientY);
  };

  const handleStreakPointerUp = (e: React.PointerEvent) => {
    setIsDraggingStreak(false);
    try {
      if (e.target && typeof (e.target as HTMLElement).releasePointerCapture === 'function' && e.pointerId !== undefined) {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      }
    } catch {
      // safe fallback
    }
  };

  const updateStreakFromPointer = (clientY: number) => {
    if (!streakTrackRef.current) return;
    const rect = streakTrackRef.current.getBoundingClientRect();
    const offsetY = clientY - rect.top;
    const progress = Math.max(0, Math.min(100, Math.round((offsetY / rect.height) * 100)));
    setStreakProgress(progress);
    if (progress > 20 && !streakUnlocked) {
      setStreakUnlocked(true);
    }
  };

  const setProgressDirectly = (progress: number) => {
    setStreakProgress(progress);
    if (progress > 20 && !streakUnlocked) {
      setStreakUnlocked(true);
    }
  };

  // Interpolate color from neutral shadow to diagnostic color
  const currentStreakColor = useMemo(() => {
    if (streakProgress <= 15) {
      return 'rgba(70, 70, 70, 0.25)';
    }
    return diagnostic.streakColor;
  }, [streakProgress, diagnostic.streakColor]);

  // SCRATCH TEST EXECUTION
  const handlePerformScratch = () => {
    const tool = SCRATCH_TOOLS.find((t) => t.id === selectedScratchTool);
    if (!tool || scratchAnimating) return;

    setScratchAnimating(true);
    const bites = scratchBites(tool.hardness, diagnostic.hardness);
    const message = bites
      ? `The ${tool.name} bites into the specimen, leaving a distinct, dusty scratch line.`
      : `The ${tool.name} slides right off, leaving no mark. The tool itself is being dulled.`;

    scheduleTest(() => {
      setScratchHistory((prev) => ({ ...prev, [tool.id]: true }));
      setScratchResult({ toolName: tool.name, bites, message });
      setScratchAnimating(false);
    }, 700);
  };

  // HAMMER TEST EXECUTION
  const handleStrikeHammer = () => {
    if (hammerStriking) return;
    setHammerStriking(true);
    scheduleTest(() => {
      setHammerStriking(false);
      setHammerTested(true);
    }, 600);
  };

  // ACID TEST EXECUTION
  const handleDropAcid = () => {
    if (acidDropping) return;
    setAcidDropping(true);
    setAcidBubbling(false);

    scheduleTest(() => {
      setAcidDropping(false);
      setAcidTested(true);
      const hasPowder = SCRATCH_TOOLS.some(tool => scratchHistory[tool.id] && scratchBites(tool.hardness, diagnostic.hardness));
      const intensity = acidIntensity(diagnostic.acidReaction, hasPowder);
      setObservedAcid(intensity);
      setAcidBubbling(intensity !== 'none');
    }, 850);
  };

  // MAGNET TEST EXECUTION
  const handleTestMagnet = () => {
    if (magnetActive) return;
    setMagnetActive(true);
    scheduleTest(() => {
      setMagnetTested(true);
    }, 600);
  };

  // LUSTER VIEW TRIGGER
  const handleViewLuster = () => {
    setActiveTool('luster');
    setLusterTested(true);
  };

  // LOGBOOK HYPOTHESIS SUBMISSION
  const handleHypothesisSubmit = () => {
    if (!selectedHypothesis || !currentSpecimen || caseSolved || givenUp) return;
    const isMatch = selectedHypothesis.toLowerCase() === currentSpecimen.name.toLowerCase();

    if (isMatch) {
      setHypothesisResult({
        correct: true,
        feedback: `Brilliant geological deduction! You correctly identified the unknown specimen as ${currentSpecimen.name}.`,
      });
      setCaseSolved(true);
      setObservationChecks(verifyObservations(diagnostic, { luster: lusterSelection, cleavage: cleavageSelection, fracture: fractureSelection }));
      setSolvedCasesCount((c) => c + solvedCredit('identified'));
    } else {
      // Construct an authentic geological mismatch reason
      const chosen = specimens.find((s) => s.name.toLowerCase() === selectedHypothesis.toLowerCase());
      const chosenDiag = chosen ? getDiagnosticProperties(chosen.id) : null;
      let reason = `Your recorded laboratory findings contradict this choice.`;
      if (chosenDiag && chosenDiag.hardness !== diagnostic.hardness) {
        reason = `${selectedHypothesis} has a Mohs hardness of ${chosenDiag.hardness}, whereas your scratch testing showed evidence of a different hardness profile.`;
      } else if (chosenDiag && chosenDiag.streakColor !== diagnostic.streakColor) {
        reason = `${selectedHypothesis} typically leaves a ${chosenDiag.streakName} streak, but your streak plate demonstrated a different diagnostic powder!`;
      } else if (chosenDiag && chosenDiag.isMagnetic !== diagnostic.isMagnetic) {
        reason = `${selectedHypothesis} does not match the magnetic attraction observed on your workbench.`;
      } else if (chosenDiag && chosenDiag.acidReaction !== diagnostic.acidReaction) {
        reason = `${selectedHypothesis} has a different chemical response to hydrochloric acid.`;
      }

      setHypothesisResult({
        correct: false,
        feedback: `Hypothesis Rejected: ${reason} Review your field notes and test another mineral.`,
      });
    }
  };

  // Filtered list of candidate minerals for Logbook (minerals only)
  const filteredCandidates = useMemo(() => {
    return mineralSpecimens.filter((s) => s.name.toLowerCase().includes(logbookSearch.toLowerCase()));
  }, [mineralSpecimens, logbookSearch]);

  if (!currentSpecimen) return null;

  return (
    <div className="detective-wrap" data-testid="detective-workspace">
      {/* Header bar */}
      <section className="detective-header" aria-labelledby="detective-title">
        <div>
          <Button variant="ghost"
            className="top-note"
            type="button"
            onClick={onExit}
            style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer', marginBottom: 8 }}
          >
            <ArrowLeft size={12} /> Return to Home Menu
          </Button>
          <p className="eyebrow">Geological Workbench · Hands-On Analysis</p>
          <h1 className="page-title" id="detective-title">Rock Detective Mode</h1>
          <p className="page-subtitle">
            An unknown mineral rests on your lab table. Apply diagnostic physical and chemical tests to deduce its identity.
          </p>
        </div>

        <div className="detective-actions-row">
          <div className="score-pill" aria-label="Field investigation progress">
            <span className="score-icon"><Award size={15} /></span>
            <span className="score-text">
              Cases Solved<strong>{solvedCasesCount} Completed</strong>
            </span>
          </div>

          <Button variant="outline" onClick={() => setConfirmGiveUp(true)} disabled={caseSolved || givenUp}>
            <FileQuestion size={16} /> Give up
          </Button>
        </div>
      </section>

      {/* Main 2-Column Grid */}
      <div className="detective-grid">
        {/* Left Column: Center Workspace / Lab Table */}
        <section className="lab-table-card" aria-label="Center Laboratory Workbench">
          <div className="lab-table-top">
            <div className="lab-table-tag">
              <Sparkles size={14} />
              <span className="eyebrow">Laboratory Table</span>
            </div>
            <span className="case-id-badge">
              CASE #{String(caseIndex + 1).padStart(2, '0')} · UNKNOWN SPECIMEN
            </span>
          </div>

          {/* Slate & Wooden Laboratory Table Surface */}
          <div className="lab-table-stage" data-testid="lab-table-surface">
            {/* Loupe Lens View Overlay when Luster tool is active */}
            {activeTool === 'luster' && (
              <div className="eyepiece-loupe-view" aria-hidden="true">
                <LusterVisual category={diagnostic.lusterCategory ?? 'earthy'} />
              </div>
            )}

            {/* Falling acid droplet animation */}
            {acidDropping && <div className="falling-droplet" aria-hidden="true" />}

            {/* Effervescent foaming bubbles when acid reacts */}
            {acidBubbling && (
              <div className={`effervescent-bubbles-container fizz-${observedAcid}`} role="img" aria-label={observedAcid === 'strong' ? 'Strong fizzing' : 'Weak fizzing'}>
                <span className="acid-bubble" style={{ left: '20%', animationDelay: '0s', ['--bx' as string]: '-12px' }} />
                <span className="acid-bubble" style={{ left: '35%', animationDelay: '0.2s', ['--bx' as string]: '8px' }} />
                <span className="acid-bubble" style={{ left: '50%', animationDelay: '0.4s', ['--bx' as string]: '-6px' }} />
                <span className="acid-bubble" style={{ left: '65%', animationDelay: '0.1s', ['--bx' as string]: '14px' }} />
                <span className="acid-bubble" style={{ left: '80%', animationDelay: '0.35s', ['--bx' as string]: '-10px' }} />
              </div>
            )}

            {/* The Unknown Specimen Pedestal and Generic Shadow Asset */}
            <div
              className={`specimen-pedestal ${hammerStriking ? 'specimen-shaking' : ''} ${
                magnetActive && diagnostic.isMagnetic === 'strong' ? 'specimen-magnetic-snap' : ''
              }`}
            >
              <div className="pedestal-plate" />

              {/* Generic Grey Faceted Rock Silhouette */}
              <svg
                ref={rockRef}
                className="unknown-specimen-svg"
                viewBox="0 0 160 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                data-testid="unknown-specimen-asset"
              >
                {/* 3D Polyhedral Rock Faces */}
                <path d="M25 80 L55 25 L105 20 L135 70 L115 120 L45 115 Z" fill="var(--specimen-base)" />
                <path d="M55 25 L85 55 L45 115 L25 80 Z" fill="#606864" opacity="0.65" />
                <path d="M55 25 L105 20 L110 65 L85 55 Z" fill="#7a847f" opacity="0.9" />
                <path d="M105 20 L135 70 L110 65 Z" fill="#444b48" opacity="0.8" />
                <path d="M110 65 L135 70 L115 120 L85 95 Z" fill="#383e3b" opacity="0.7" />
                <path d="M85 55 L110 65 L85 95 L45 115 Z" fill="#545d58" opacity="0.85" />
                <path d="M85 95 L115 120 L45 115 Z" fill="#2f3432" opacity="0.8" />

                {/* Subtle highlight sheen */}
                <path d="M56 26 L84 54" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M104 22 L109 64" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" />

                {/* Dynamic Scratch Lines if scratched */}
                {SCRATCH_TOOLS.some(tool => scratchHistory[tool.id] && scratchBites(tool.hardness, diagnostic.hardness)) && (
                  <path
                    d="M60 45 L95 75 M70 42 L105 72"
                    stroke="#eae7dc"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="2 1"
                    opacity="0.9"
                  />
                )}

                {/* Dynamic Cracking Fracture lines if hammered */}
                {hammerTested && (
                  <path
                    d="M85 55 L78 80 L92 98 M78 80 L62 90 M92 98 L110 115"
                    stroke="#1a1c1a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>

              <div className="unknown-label-tag">Unknown Specimen</div>
            </div>
            {(activeTool === 'scratch' || activeTool === 'hammer' || activeTool === 'acid' || activeTool === 'magnet') &&
              <LabGesture key={`${caseIndex}-${activeTool}-${selectedScratchTool}`} tool={activeTool} rockRef={rockRef}
                disabled={scratchAnimating || hammerStriking || acidDropping || caseSolved || givenUp}
                onComplete={activeTool === 'scratch' ? handlePerformScratch : activeTool === 'hammer' ? handleStrikeHammer : activeTool === 'magnet' ? handleTestMagnet : handleDropAcid} />}
            {hammerTested && activeTool === 'hammer' && <BreakVisual type={diagnostic.cleavageType} />}
          </div>

          {/* Active Tool Control Stage Overlay */}
          <div className="tool-stage-overlay">
            {/* 1. LUSTER EYEPIECE VIEW */}
            {activeTool === 'luster' && (
              <div>
                <div className="tool-stage-header">
                  <h3 className="tool-stage-title">
                    <Eye size={18} /> 🪨 Luster Eyepiece Inspection
                  </h3>
                  <span className="tool-stage-help">10x Jeweler’s Loupe Magnification</span>
                </div>
                <label className="observation-label" htmlFor="luster-choice">Luster observation</label>
                <select id="luster-choice" className="geological-dropdown" value={lusterSelection} onChange={e => setLusterSelection(e.target.value)}>
                  <option value="">Luster: Unknown</option>
                  {LUSTER_OPTIONS.map(option => <option key={option.value} value={option.label}>{option.label}</option>)}
                </select>
              </div>
            )}

            {/* 2. STREAK SLIDER */}
            {activeTool === 'streak' && (
              <div>
                <div className="tool-stage-header">
                  <h3 className="tool-stage-title">
                    <Palette size={18} /> 🎨 Porcelain Streak Plate Test
                  </h3>
                  <span className="tool-stage-help">Drag the stylus down across the plate to draw a streak</span>
                </div>

                <div className="streak-workbench" style={{ marginTop: 10 }}>
                  {/* Unglazed White Porcelain Tile */}
                  <div className="streak-plate-container">
                    <span className="porcelain-plate-label">Unglazed Porcelain (Mohs 6.5)</span>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', width: '100%', justifyContent: 'center' }}>
                      <div
                        className="porcelain-plate-track"
                        ref={streakTrackRef}
                        onPointerDown={handleStreakPointerDown}
                        onPointerMove={handleStreakPointerMove}
                        onPointerUp={handleStreakPointerUp}
                        onClick={(e) => updateStreakFromPointer(e.clientY)}
                        data-testid="streak-plate-track"
                      >
                        {/* Drawn Streak Line */}
                        <div
                          className="streak-powder-line"
                          style={{
                            height: `${Math.max(6, (streakProgress / 100) * 160)}px`,
                            backgroundColor: currentStreakColor,
                            opacity: streakProgress > 0 ? 0.95 : 0,
                          }}
                        />

                        {/* Custom Drag Stylus Handle */}
                        <div
                          className="streak-stylus-handle"
                          style={{
                            top: `${Math.max(6, Math.min(144, (streakProgress / 100) * 144))}px`,
                          }}
                          aria-label="Drag mineral across porcelain"
                        >
                          DRAG ↓
                        </div>
                      </div>

                      {/* Diagnostic Slider Control */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: 180, justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 9, fontFamily: 'var(--app-font-mono)', color: '#888' }}>Start</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={streakProgress}
                          onChange={(e) => setProgressDirectly(Number(e.target.value))}
                          style={{
                            writingMode: 'vertical-lr',
                            direction: 'rtl',
                            height: 125,
                            width: 22,
                            accentColor: 'var(--moss)',
                            cursor: 'pointer',
                          }}
                          aria-label="Streak pressure slider"
                          data-testid="streak-range-slider"
                        />
                        <span style={{ fontSize: 9, fontFamily: 'var(--app-font-mono)', color: '#888' }}>End</span>
                      </div>
                    </div>
                  </div>

                  {/* Diagnostic Streak Outcome Card */}
                  <div className="streak-result-box">
                    {streakUnlocked ? (
                      <div className="streak-color-swatch-card" data-testid="streak-color-swatch">
                        <div
                          className="streak-color-swatch-preview"
                          style={{ backgroundColor: diagnostic.streakColor }}
                        />
                        <div className="streak-color-details">
                          <h4 className="streak-color-name">{diagnostic.streakName}</h4>
                          <span className="streak-hex-code">{diagnostic.streakColor}</span>
                          <p className="streak-explanation">{diagnostic.streakNote}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="answer-feedback" style={{ background: '#f0eee7', color: '#68736a' }}>
                        <div className="feedback-title">
                          <HelpCircle size={14} /> Streak Undrawn
                        </div>
                        <p className="feedback-copy">
                          Press and drag the stylus downward across the white porcelain plate to test the mineral’s true powder color.
                        </p>
                        <Button variant="ghost"
                          type="button"
                          className="next-button"
                          onClick={() => {
                            let p = 0;
                            const interval = setInterval(() => {
                              p += 15;
                              setProgressDirectly(Math.min(100, p));
                              if (p >= 100) clearInterval(interval);
                            }, 40);
                          }}
                          style={{ minHeight: 34, marginTop: 10, padding: '0 14px', fontSize: 11 }}
                          data-testid="draw-streak-button"
                        >
                          <Palette size={13} /> Drag Stylus Down Plate
                        </Button>
                      </div>
                    )}

                    {streakProgress > 0 && (
                      <Button variant="ghost"
                        type="button"
                        className="secondary-action"
                        onClick={() => {
                          setStreakProgress(0);
                          setStreakUnlocked(false);
                        }}
                        style={{ alignSelf: 'flex-start', minHeight: 34, fontSize: 10, padding: '0 12px' }}
                      >
                        <RotateCcw size={12} /> Wipe Porcelain Clean
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 3. SCRATCH TOOL MATRIX */}
            {activeTool === 'scratch' && (
              <div>
                <div className="tool-stage-header">
                  <h3 className="tool-stage-title">
                    <Sparkles size={18} /> 🔪 Mohs Hardness Scratch Kit
                  </h3>
                  <span className="tool-stage-help">Select a reference tool to scratch the specimen</span>
                </div>

                <div className="scratch-matrix-grid" style={{ marginTop: 10 }}>
                  {SCRATCH_TOOLS.map((tool) => {
                    const isSelected = selectedScratchTool === tool.id;
                    const tested = scratchHistory[tool.id];
                    return (
                      <Button variant="ghost"
                        key={tool.id}
                        type="button"
                        className={`scratch-tool-btn ${isSelected ? 'active' : ''}`}
                        onClick={() => setSelectedScratchTool(tool.id)}
                        data-testid={`scratch-tool-${tool.id}`}
                      >
                        <span className="scratch-tool-icon">{tool.icon}</span>
                        <span className="scratch-tool-name">{tool.name}</span>
                        <span className="scratch-tool-mohs">Mohs {tool.hardness}</span>
                        {tested && (
                          <span
                            style={{
                              marginTop: 4,
                              fontSize: 9,
                              fontWeight: 700,
                              color: scratchBites(tool.hardness, diagnostic.hardness) ? '#385f41' : '#a34c3c',
                            }}
                          >
                            {scratchBites(tool.hardness, diagnostic.hardness) ? '✓ Scratched' : '✕ Slid off'}
                          </span>
                        )}
                      </Button>
                    );
                  })}
                </div>

                <div className="scratch-action-bar">
                  <span className="scratch-bound-pill">Current Bound: {hardnessBounds}</span>
                </div>

                {scratchResult && (
                  <div
                    className={`answer-feedback ${scratchResult.bites ? 'correct' : 'incorrect'}`}
                    style={{ marginTop: 10 }}
                    data-testid="scratch-result-feedback"
                  >
                    <div className="feedback-title">
                      {scratchResult.bites ? <Check size={14} /> : <X size={14} />}
                      {scratchResult.bites ? 'Hardness Test: Scratch Produced' : 'Hardness Test: Resisted Scratch'}
                    </div>
                    <p className="feedback-copy">{scratchResult.message}</p>
                  </div>
                )}
              </div>
            )}

            {/* 4. ROCK HAMMER (CLEAVAGE & FRACTURE) */}
            {activeTool === 'hammer' && (
              <div>
                <div className="tool-stage-header">
                  <h3 className="tool-stage-title">
                    <Hammer size={18} /> 🔨 Rock Hammer Cleavage &amp; Fracture Test
                  </h3>
                  <span className="tool-stage-help">Strike to observe crystal break geometry</span>
                </div>

                <div className="break-selections">
                  <label className="observation-label" htmlFor="fracture-choice">Fracture observation</label>
                  <select id="fracture-choice" className="geological-dropdown" value={fractureSelection} disabled={!hammerTested} onChange={e => setFractureSelection(e.target.value)}>
                    <option value="">Fracture: Unknown</option>
                    <option value="None observed">None observed</option>
                    {FRACTURE_OPTIONS.map(value => <option key={value}>{value}</option>)}
                  </select>
                  <label className="observation-label" htmlFor="cleavage-choice">Cleavage observation</label>
                  <select id="cleavage-choice" className="geological-dropdown" value={cleavageSelection} disabled={!hammerTested} onChange={e => setCleavageSelection(e.target.value)}>
                    <option value="">Cleavage: Unknown</option>
                    {CLEAVAGE_OPTIONS.map(value => <option key={value}>{value}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* 5. HCL ACID DROPPER */}
            {activeTool === 'acid' && (
              <div>
                <div className="tool-stage-header">
                  <h3 className="tool-stage-title">
                    <FlaskConical size={18} /> 🧪 10% Dilute HCl Acid Reaction Test
                  </h3>
                  <span className="tool-stage-help">Tests for effervescence in carbonate minerals</span>
                </div>


                {acidTested && (
                  <div
                    className={`answer-feedback ${observedAcid !== 'none' ? 'correct' : 'skipped'}`}
                    style={{ marginTop: 10 }}
                    data-testid="acid-result-feedback"
                  >
                    <div className="feedback-title">
                      <Droplet size={14} /> Acid Response: {observedAcid === 'strong' ? 'Strong fizzing' : observedAcid === 'weak' ? 'Weak fizzing' : 'No visible reaction'}
                    </div>
                    <p className="feedback-copy">{observedAcid === 'strong' ? 'Dense bubbles rise rapidly from the surface.' : observedAcid === 'weak' ? 'Small, sparse bubbles rise from the scratched powder.' : 'The surface remains still.'}</p>
                  </div>
                )}
              </div>
            )}

            {/* 6. MAGNET */}
            {activeTool === 'magnet' && (
              <div>
                <div className="tool-stage-header">
                  <h3 className="tool-stage-title">
                    <Magnet size={18} /> 🧲 Neodymium Magnet Field Test
                  </h3>
                  <span className="tool-stage-help">Tests for ferromagnetism and iron oxide content</span>
                </div>

                {magnetTested && (
                  <div
                    className={`answer-feedback ${diagnostic.isMagnetic === 'strong' ? 'correct' : 'skipped'}`}
                    style={{ marginTop: 10 }}
                    data-testid="magnet-result-feedback"
                  >
                    <div className="feedback-title">
                      <Magnet size={14} /> Magnetic Response: {diagnostic.isMagnetic.toUpperCase()}
                    </div>
                    <p className="feedback-copy">"{diagnostic.magnetDescription}"</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right Column: Diagnostic Sidebar */}
        <aside className="diagnostic-sidebar" aria-label="Diagnostic Tool Sidebar">
          <div className="sidebar-header-card">
            <p className="eyebrow">Diagnostic Kit</p>
            <h2 className="sidebar-header-title">Fieldwork Tools</h2>
            <p style={{ margin: '6px 0 0', fontSize: 11, color: '#737e74', lineHeight: 1.4 }}>
              Select any tool to apply its test on the unknown rock.
            </p>
          </div>

          <div className="sidebar-tools-list">
            {/* 1. Luster Eyepiece */}
            <Button variant="ghost"
              type="button"
              className={`diagnostic-tool-btn ${activeTool === 'luster' ? 'active' : ''}`}
              onClick={handleViewLuster}
              data-testid="sidebar-tool-luster"
            >
              <div className="tool-btn-icon-box">🪨</div>
              <div className="tool-btn-content">
                <span className="tool-btn-title">Luster Eyepiece</span>
                <span className="tool-btn-subtitle">10x Reflection &amp; Sheen</span>
              </div>
              <span className={`tool-btn-status ${lusterTested ? 'completed' : ''}`}>
                {lusterTested ? 'Tested' : 'Ready'}
              </span>
            </Button>

            {/* 2. Streak Plate */}
            <Button variant="ghost"
              type="button"
              className={`diagnostic-tool-btn ${activeTool === 'streak' ? 'active' : ''}`}
              onClick={() => setActiveTool('streak')}
              data-testid="sidebar-tool-streak"
            >
              <div className="tool-btn-icon-box">🎨</div>
              <div className="tool-btn-content">
                <span className="tool-btn-title">Streak Plate</span>
                <span className="tool-btn-subtitle">Unglazed Porcelain Tile</span>
              </div>
              <span className={`tool-btn-status ${streakUnlocked ? 'completed' : ''}`}>
                {streakUnlocked ? diagnostic.streakName : 'Ready'}
              </span>
            </Button>

            {/* 3. Scratch Kit */}
            <Button variant="ghost"
              type="button"
              className={`diagnostic-tool-btn ${activeTool === 'scratch' ? 'active' : ''}`}
              onClick={() => setActiveTool('scratch')}
              data-testid="sidebar-tool-scratch"
            >
              <div className="tool-btn-icon-box">🔪</div>
              <div className="tool-btn-content">
                <span className="tool-btn-title">Scratch Kit</span>
                <span className="tool-btn-subtitle">Mohs 2.5, 3.5, 5.5, 6.5</span>
              </div>
              <span className={`tool-btn-status ${Object.values(scratchHistory).some(Boolean) ? 'completed' : ''}`}>
                {hardnessBounds}
              </span>
            </Button>

            {/* 4. Rock Hammer */}
            <Button variant="ghost"
              type="button"
              className={`diagnostic-tool-btn ${activeTool === 'hammer' ? 'active' : ''}`}
              onClick={() => setActiveTool('hammer')}
              data-testid="sidebar-tool-hammer"
            >
              <div className="tool-btn-icon-box">🔨</div>
              <div className="tool-btn-content">
                <span className="tool-btn-title">Rock Hammer</span>
                <span className="tool-btn-subtitle">Cleavage &amp; Fracture Strike</span>
              </div>
              <span className={`tool-btn-status ${hammerTested ? 'completed' : ''}`}>
                {hammerTested ? 'Tested' : 'Ready'}
              </span>
            </Button>

            {/* 5. HCl Acid Dropper */}
            <Button variant="ghost"
              type="button"
              className={`diagnostic-tool-btn ${activeTool === 'acid' ? 'active' : ''}`}
              onClick={() => setActiveTool('acid')}
              data-testid="sidebar-tool-acid"
            >
              <div className="tool-btn-icon-box">🧪</div>
              <div className="tool-btn-content">
                <span className="tool-btn-title">HCl Acid Dropper</span>
                <span className="tool-btn-subtitle">Dilute Carbonate Reaction</span>
              </div>
              <span className={`tool-btn-status ${acidTested ? 'completed' : ''}`}>
                {acidTested ? 'Tested' : 'Ready'}
              </span>
            </Button>

            {/* 6. Magnet */}
            <Button variant="ghost"
              type="button"
              className={`diagnostic-tool-btn ${activeTool === 'magnet' ? 'active' : ''}`}
              onClick={() => setActiveTool('magnet')}
              data-testid="sidebar-tool-magnet"
            >
              <div className="tool-btn-icon-box">🧲</div>
              <div className="tool-btn-content">
                <span className="tool-btn-title">Magnet</span>
                <span className="tool-btn-subtitle">Ferromagnetic Pull</span>
              </div>
              <span className={`tool-btn-status ${magnetTested ? 'completed' : ''}`}>
                {magnetTested ? 'Tested' : 'Ready'}
              </span>
            </Button>
          </div>

          {/* Quick Logbook Button Card in sidebar */}
          <div
            style={{
              padding: 16,
              background: '#edf3eb',
              borderRadius: 14,
              border: '1px solid #c9d8c3',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#2b3930', marginBottom: 4 }}>
              Ready to submit your hypothesis?
            </div>
            <p style={{ fontSize: 10, color: '#657467', margin: '0 0 12px' }}>
              Open your field logbook to cross-reference gathered evidence against the mineral index.
            </p>
            <Button variant="ghost"
              type="button"
              className="open-logbook-btn"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => setIsLogbookOpen(true)}
              data-testid="open-logbook-button"
            >
              <BookOpen size={15} /> Open Field Logbook
            </Button>
          </div>
        </aside>
      </div>

      {confirmGiveUp && <div className="logbook-overlay" role="dialog" aria-modal="true" aria-labelledby="give-up-title">
        <div className="give-up-modal">
          <h2 id="give-up-title">Give up this case?</h2>
          <p>The specimen will be revealed. This case won’t count as solved.</p>
          <div className="give-up-actions">
            <Button variant="outline" onClick={() => setConfirmGiveUp(false)}>Keep investigating</Button>
            <Button onClick={() => { setGivenUp(true); setConfirmGiveUp(false); setIsLogbookOpen(true); }}>Reveal specimen</Button>
          </div>
        </div>
      </div>}
      {/* 5. THE LOGBOOK MODAL */}
      {isLogbookOpen && (
        <div className="logbook-overlay" role="dialog" aria-modal="true" data-testid="logbook-modal">
          <div className="logbook-modal">
            {/* Modal Header */}
            <div className="logbook-modal-header">
              <h2 className="logbook-modal-title">
                <BookOpen size={22} /> Geologist's Field Logbook
              </h2>
              <Button variant="ghost"
                type="button"
                className="logbook-close-btn"
                onClick={() => setIsLogbookOpen(false)}
                aria-label="Close Logbook"
              >
                <X size={16} />
              </Button>
            </div>

            {/* Dual Page Body */}
            <div className="logbook-body">
              {/* Left Page: Gathered Evidence */}
              <div className="logbook-evidence-page">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="eyebrow">Case File #{String(caseIndex + 1).padStart(2, '0')}</span>
                  <span className="mono-label">{testsCompletedCount} of 6 Tests Performed</span>
                </div>

                <div className="logbook-evidence-item">
                  <div className="evidence-item-header">
                    <span className="evidence-item-title">🪨 Luster (10x Loupe)</span>
                    <span className="mono-label">{lusterTested ? 'Recorded' : 'Pending'}</span>
                  </div>
                  <div className="evidence-item-val">{lusterSelection || (lusterTested ? 'Luster: Unknown' : 'Not tested yet')}</div>
                </div>

                <div className="logbook-evidence-item">
                  <div className="evidence-item-header">
                    <span className="evidence-item-title">🎨 Streak Plate</span>
                    <span className="mono-label">{streakUnlocked ? 'Recorded' : 'Pending'}</span>
                  </div>
                  <div className="evidence-item-val" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {streakUnlocked ? (
                      <>
                        <span
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: 3,
                            backgroundColor: diagnostic.streakColor,
                            display: 'inline-block',
                            border: '1px solid #ccc',
                          }}
                        />
                        <span>{diagnostic.streakName}</span>
                      </>
                    ) : (
                      'Not tested yet'
                    )}
                  </div>
                </div>

                <div className="logbook-evidence-item">
                  <div className="evidence-item-header">
                    <span className="evidence-item-title">🔪 Mohs Hardness</span>
                    <span className="mono-label">{Object.values(scratchHistory).some(Boolean) ? 'Recorded' : 'Pending'}</span>
                  </div>
                  <div className="evidence-item-val">{hardnessBounds}</div>
                </div>

                <div className="logbook-evidence-item">
                  <div className="evidence-item-header">
                    <span className="evidence-item-title">🔨 Cleavage &amp; Fracture</span>
                    <span className="mono-label">{hammerTested ? 'Recorded' : 'Pending'}</span>
                  </div>
                  <div className="evidence-item-val">{hammerTested ? `Fracture: ${fractureSelection || 'Unknown'} · Cleavage: ${cleavageSelection || 'Unknown'}` : 'Fracture: Unknown · Cleavage: Unknown'}</div>
                </div>

                <div className="logbook-evidence-item">
                  <div className="evidence-item-header">
                    <span className="evidence-item-title">🧪 10% HCl Acid</span>
                    <span className="mono-label">{acidTested ? 'Recorded' : 'Pending'}</span>
                  </div>
                  <div className="evidence-item-val">
                    {acidTested ? (
                      observedAcid === 'strong' ? 'Strong fizzing' : observedAcid === 'weak' ? 'Weak fizzing' : 'No visible reaction'
                    ) : (
                      'Not tested yet'
                    )}
                  </div>
                </div>

                <div className="logbook-evidence-item">
                  <div className="evidence-item-header">
                    <span className="evidence-item-title">🧲 Magnetic Pull</span>
                    <span className="mono-label">{magnetTested ? 'Recorded' : 'Pending'}</span>
                  </div>
                  <div className="evidence-item-val">
                    {magnetTested ? (diagnostic.isMagnetic === 'strong' ? 'Strong magnetic attraction' : 'No magnetic pull') : 'Not tested yet'}
                  </div>
                </div>
              </div>

              {/* Right Page: Candidate Selection & Submission */}
              <div className="logbook-hypothesis-page">
                {caseSolved || givenUp ? (
                  /* REWARD CARD REVEAL WHEN SOLVED */
                  <div className="hypothesis-reward-card" data-testid="hypothesis-reward-card">
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#385f41', fontSize: 12, fontWeight: 700 }}>
                      <CheckCircle2 size={18} /> {givenUp ? 'Case closed · Given up' : 'Identification Confirmed!'}
                    </div>
                    <h3 style={{ fontFamily: 'var(--app-font-serif)', fontSize: 28, margin: '8px 0', color: '#2b3930' }}>
                      {currentSpecimen.name}
                    </h3>
                    <p style={{ fontSize: 11, color: '#68736a', margin: '0 0 12px' }}>
                      {currentSpecimen.kind} · Mohs {diagnostic.hardness}
                    </p>

                    {/* The Wikipedia photo reward */}
                    <img
                      className="hypothesis-reward-photo"
                      src={currentSpecimen.image}
                      alt={currentSpecimen.alt}
                      data-testid="reward-specimen-photo"
                    />

                    <p style={{ fontSize: 11, lineHeight: 1.5, color: '#435146', maxWidth: 420, margin: '12px auto' }}>
                      {currentSpecimen.fact}
                    </p>

                    {caseSolved && observationChecks && <ObservationReview checks={observationChecks} />}

                    <div style={{ marginTop: 16, display: 'flex', gap: 10, justifyContent: 'center' }}>
                      <Button variant="ghost"
                        type="button"
                        className="mode-start-button"
                        onClick={nextCase}
                        style={{ width: 'auto', minHeight: 40, padding: '0 20px' }}
                        data-testid="next-case-button"
                      >
                        Investigate Next Case <ArrowRight size={14} />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontFamily: 'var(--app-font-serif)', fontSize: 20, margin: '0 0 4px', color: '#2b3930' }}>
                      Submit Hypothesis
                    </h3>
                    <p style={{ fontSize: 11, color: '#737e74', margin: '0 0 14px' }}>
                      Search the geological catalog and select the specimen that matches your field test findings.
                    </p>

                    <input
                      type="text"
                      className="hypothesis-search-input"
                      placeholder="Search mineral or rock name..."
                      value={logbookSearch}
                      onChange={(e) => setLogbookSearch(e.target.value)}
                      data-testid="logbook-search-input"
                    />

                    <div className="hypothesis-candidates-list" data-testid="hypothesis-candidate-list">
                      {filteredCandidates.map((s) => {
                        const isChosen = selectedHypothesis === s.name;
                        return (
                          <Button variant="ghost"
                            key={s.id}
                            type="button"
                            className={`hypothesis-candidate-btn ${isChosen ? 'selected' : ''}`}
                            onClick={() => setSelectedHypothesis(s.name)}
                            data-testid={`candidate-${s.id}`}
                          >
                            <div>
                              <div style={{ fontSize: 12, fontWeight: 600 }}>{s.name}</div>
                              <div style={{ fontSize: 9, color: '#7e877e' }}>{s.kind}</div>
                            </div>
                            {isChosen && <Check size={14} color="var(--moss)" />}
                          </Button>
                        );
                      })}
                    </div>

                    {hypothesisResult && !hypothesisResult.correct && (
                      <div className="answer-feedback incorrect" style={{ marginBottom: 14 }}>
                        <div className="feedback-title">
                          <X size={14} /> Fieldwork Discrepancy
                        </div>
                        <p className="feedback-copy">{hypothesisResult.feedback}</p>
                      </div>
                    )}

                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                      <Button variant="ghost"
                        type="button"
                        className="secondary-action"
                        onClick={() => setIsLogbookOpen(false)}
                      >
                        Resume Testing
                      </Button>
                      <Button variant="ghost"
                        type="button"
                        className="next-button"
                        onClick={handleHypothesisSubmit}
                        disabled={!selectedHypothesis}
                        data-testid="submit-hypothesis-button"
                      >
                        Confirm Identification <ChevronRight size={14} />
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
