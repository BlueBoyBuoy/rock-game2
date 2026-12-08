import { useEffect, useRef, useState, type RefObject } from 'react';
import { Eye, FlaskConical, Hand, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { rubCohesionComplete, glassScratchComplete } from '../rock-lab-rules';

type Point = { x: number; y: number };

/**
 * Draggable Magnifying Loupe over the rock specimen stage.
 * Renders a clean loupe icon (no 'Inspected' text).
 */
export function DraggableLoupeOverlay({
  rockRef,
  unlocked,
  onInspect,
  label = 'Drag Loupe over specimen',
}: {
  rockRef: RefObject<SVGSVGElement | null>;
  unlocked: boolean;
  onInspect: () => void;
  label?: string;
}) {
  const [pos, setPos] = useState<Point | null>(null);
  const dragging = useRef(false);

  const checkOverRock = (clientX: number, clientY: number) => {
    const rect = rockRef.current?.getBoundingClientRect();
    if (!rect) return false;
    return clientX >= rect.left - 15 && clientX <= rect.right + 15 && clientY >= rect.top - 15 && clientY <= rect.bottom + 15;
  };

  return (
    <Button
      variant="ghost"
      type="button"
      className={`lab-gesture lab-gesture-loupe ${unlocked ? 'inspected' : ''}`}
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', transform: 'translate(-50%, -50%)' } : undefined}
      onPointerDown={(e) => {
        e.preventDefault();
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        const parentRect = e.currentTarget.parentElement?.getBoundingClientRect();
        if (parentRect) {
          setPos({
            x: Math.max(28, Math.min(parentRect.width - 28, e.clientX - parentRect.left)),
            y: Math.max(28, Math.min(parentRect.height - 28, e.clientY - parentRect.top)),
          });
        }
        if (!unlocked && checkOverRock(e.clientX, e.clientY)) {
          onInspect();
        }
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!unlocked) onInspect();
        }
      }}
      data-testid="draggable-loupe"
      aria-label={label}
      title={label}
    >
      <Search size={28} />
    </Button>
  );
}

/**
 * Interactive Grain Cohesion Check:
 * Draggable thumb/hand icon (mirroring mineral lab's LabGesture) that rubs across the rock.
 * Visually shows falling sand/grain particles if gritty, or zero falling grains if solid.
 */
export function GrainCohesionGesture({
  rockRef,
  tested,
  isGritty,
  onComplete,
}: {
  rockRef: RefObject<SVGSVGElement | null>;
  tested: boolean;
  isGritty: boolean;
  onComplete: () => void;
}) {
  const [position, setPosition] = useState<Point | null>(null);
  const [rubbing, setRubbing] = useState(false);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ prev: Point; dist: number; done: boolean; pointerId: number } | null>(null);

  const overRock = (p: Point) => {
    const rect = rockRef.current?.getBoundingClientRect();
    return Boolean(rect && p.x >= rect.left && p.x <= rect.right && p.y >= rect.top && p.y <= rect.bottom);
  };

  return (
    <>
      <Button
        variant="ghost"
        type="button"
        aria-label="Drag thumb across specimen to test grain cohesion"
        title="Drag thumb across specimen to test grain cohesion"
        className={`lab-gesture lab-gesture-thumb ${rubbing ? 'holding' : ''} ${tested ? 'inspected' : ''}`}
        style={position ? { left: position.x, top: position.y, right: 'auto', transform: 'translate(-50%, -50%)' } : undefined}
        onPointerDown={(e) => {
          if (tested) return;
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          const p = { x: e.clientX, y: e.clientY };
          drag.current = { prev: p, dist: 0, done: false, pointerId: e.pointerId };
          setRubbing(true);
        }}
        onPointerMove={(e) => {
          const state = drag.current;
          if (!state || state.pointerId !== e.pointerId || state.done) return;
          const p = { x: e.clientX, y: e.clientY };
          const parentRect = e.currentTarget.parentElement?.getBoundingClientRect();
          if (parentRect) {
            setPosition({
              x: Math.max(24, Math.min(parentRect.width - 24, p.x - parentRect.left)),
              y: Math.max(24, Math.min(parentRect.height - 24, p.y - parentRect.top)),
            });
          }
          const rockRect = rockRef.current?.getBoundingClientRect();
          const width = rockRect?.width ?? 200;
          if (overRock(p)) {
            state.dist += Math.hypot(p.x - state.prev.x, p.y - state.prev.y);
            setProgress(Math.min(100, Math.round((state.dist / (width * 0.6)) * 100)));
            if (rubCohesionComplete(state.dist, width)) {
              state.done = true;
              onComplete();
            }
          }
          state.prev = p;
        }}
        onPointerUp={(e) => {
          drag.current = null;
          setRubbing(false);
          setPosition(null);
          e.currentTarget.releasePointerCapture?.(e.pointerId);
        }}
        onPointerCancel={() => {
          drag.current = null;
          setRubbing(false);
          setPosition(null);
        }}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !tested) {
            e.preventDefault();
            onComplete();
          }
        }}
        data-testid="cohesion-gesture-area"
      >
        <Hand size={34} />
      </Button>

      {!tested && progress > 0 && progress < 100 && (
        <progress className="scratch-gesture-progress" aria-label="Cohesion rub progress" value={progress} max={100} />
      )}

      {/* Visual grain shedding animation on the rock pedestal */}
      {tested && isGritty && (
        <div className="cohesion-grains-container" aria-label="Loose grains falling from rock" data-testid="cohesion-grains-falling">
          {[
            { left: '34%', delay: '0s', dx: '-10px' },
            { left: '42%', delay: '0.18s', dx: '6px' },
            { left: '48%', delay: '0.08s', dx: '-4px' },
            { left: '54%', delay: '0.26s', dx: '12px' },
            { left: '61%', delay: '0.12s', dx: '-8px' },
            { left: '45%', delay: '0.35s', dx: '4px' },
          ].map((g, idx) => (
            <span
              key={idx}
              className="cohesion-falling-grain"
              style={{ left: g.left, animationDelay: g.delay, ['--gx' as string]: g.dx }}
            />
          ))}
        </div>
      )}
    </>
  );
}

/**
 * Interactive Density Tank (Float Test):
 * Drag the rock specimen into the water tank; visually floats at surface or sinks to bottom without spoiler text.
 */
export function DensityTankTest({
  specimenName,
  hue,
  floats,
  tested,
  onComplete,
}: {
  specimenName: string;
  hue: string;
  floats: boolean;
  tested: boolean;
  onComplete: () => void;
}) {
  const [dragOffset, setDragOffset] = useState<Point | null>(null);
  const [dropped, setDropped] = useState(tested);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tankRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<Point | null>(null);

  const handleRelease = (clientX: number, clientY: number) => {
    if (!dragStart.current) return;
    dragStart.current = null;
    setDragOffset(null);
    const rect = tankRef.current?.getBoundingClientRect();
    if (rect && clientX >= rect.left - 24 && clientX <= rect.right + 24 && clientY >= rect.top - 24 && clientY <= rect.bottom + 24) {
      setDropped(true);
      onComplete();
    }
  };

  return (
    <div ref={wrapRef} className="density-tank-wrap" data-testid="density-tank-test">
      <div className="density-visual-layout">
        {!dropped && (
          <div className="density-launch-pad">
            <div
              role="button"
              tabIndex={0}
              aria-label="Drag rock into water tank"
              title="Drag rock into water tank"
              className={`density-rock-draggable ${dragOffset ? 'dragging' : ''}`}
              style={
                dragOffset
                  ? { transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)` }
                  : undefined
              }
              onPointerDown={(e) => {
                e.preventDefault();
                dragStart.current = { x: e.clientX, y: e.clientY };
                setDragOffset({ x: 0, y: 0 });
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragStart.current) return;
                setDragOffset({
                  x: e.clientX - dragStart.current.x,
                  y: e.clientY - dragStart.current.y,
                });
              }}
              onPointerUp={(e) => {
                handleRelease(e.clientX, e.clientY);
                e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onPointerCancel={() => {
                dragStart.current = null;
                setDragOffset(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setDropped(true);
                  onComplete();
                }
              }}
              data-testid="density-rock-draggable"
            >
              <svg viewBox="0 0 64 56" width="52" height="46" aria-hidden="true">
                <path
                  d="M10 38 L16 16 L34 8 L50 16 L56 34 L46 48 L22 50 Z"
                  fill={hue}
                  stroke="#2f2d29"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>
        )}

        <div
          ref={tankRef}
          className={`density-water-tank ${dragOffset ? 'drop-ready' : ''}`}
          data-testid="density-water-tank"
          aria-label={dropped ? (floats ? `${specimenName} floats at the water surface` : `${specimenName} sank to the bottom`) : 'Water density tank'}
        >
          <div className="water-surface-line" />
          <div className="water-body" />
          {dropped && (
            <div className={`tank-submerged-rock ${floats ? 'rock-floating' : 'rock-sinking'}`} title={specimenName}>
              <svg viewBox="0 0 64 56" width="46" height="40" aria-hidden="true">
                <path
                  d="M10 38 L16 16 L34 8 L50 16 L56 34 L46 48 L22 50 Z"
                  fill={hue}
                  stroke="#2f2d29"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Glass Scratch Plate Test:
 * Features a draggable rock stylus tool on the glass plate, with result text placed cleanly to the side.
 */
export function GlassScratchPlateTest({
  hue = '#6d675c',
  scratchesGlass,
  tested,
  onComplete,
}: {
  hue?: string;
  scratchesGlass: boolean;
  tested: boolean;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(tested ? 100 : 0);
  const [stylusX, setStylusX] = useState(28);
  const plateRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ prevX: number; dist: number; done: boolean; pointerId: number } | null>(null);

  return (
    <div className="glass-scratch-row" data-testid="glass-scratch-test">
      <div
        ref={plateRef}
        className={`glass-plate-surface ${tested ? 'tested' : ''}`}
        onPointerDown={(e) => {
          if (tested) return;
          e.preventDefault();
          drag.current = { prevX: e.clientX, dist: 0, done: false, pointerId: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current || drag.current.pointerId !== e.pointerId || drag.current.done) return;
          const rect = plateRef.current?.getBoundingClientRect();
          const width = rect?.width ?? 220;
          if (rect) {
            setStylusX(Math.max(20, Math.min(rect.width - 20, e.clientX - rect.left)));
          }
          drag.current.dist += Math.abs(e.clientX - drag.current.prevX);
          drag.current.prevX = e.clientX;
          const pct = Math.min(100, Math.round((drag.current.dist / (width * 0.55)) * 100));
          setProgress(pct);
          if (glassScratchComplete(drag.current.dist, width)) {
            drag.current.done = true;
            onComplete();
          }
        }}
        onPointerUp={(e) => {
          drag.current = null;
          e.currentTarget.releasePointerCapture?.(e.pointerId);
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !tested) {
            e.preventDefault();
            setProgress(100);
            onComplete();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Drag specimen across glass scratch plate"
        data-testid="glass-plate-drag-area"
      >
        <div className="glass-shine" />
        {tested && scratchesGlass && <div className="glass-scratch-gouge" />}
        <div className="glass-rock-stylus" style={{ left: stylusX }} aria-hidden="true">
          <svg viewBox="0 0 40 36" width="28" height="26">
            <path d="M6 26 L10 10 L22 4 L32 10 L36 22 L28 32 L14 33 Z" fill={hue} stroke="#2f2d29" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="glass-scratch-side-result" data-testid="glass-scratch-result">
        <strong>Glass Scratch Plate</strong>
        <span>
          {tested
            ? scratchesGlass
              ? 'Deep groove scratched into glass (Mohs > 6.5)'
              : 'Slides smoothly — does not scratch glass (Mohs < 6.5)'
            : `Drag the rock sample back and forth across the glass (${progress}%)`}
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Draggable HCl Acid Dropper for Rock Lab:
 * Mirrors LabGesture's draggable flask icon; hold over the specimen to release acid drop.
 */
export function RockAcidDropperGesture({
  rockRef,
  tested,
  onComplete,
}: {
  rockRef: RefObject<SVGSVGElement | null>;
  tested: boolean;
  onComplete: () => void;
}) {
  const [position, setPosition] = useState<Point | null>(null);
  const [holding, setHolding] = useState(false);
  const drag = useRef<{ done: boolean; pointerId: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const overRock = (p: Point) => {
    const rect = rockRef.current?.getBoundingClientRect();
    return Boolean(rect && p.x >= rect.left && p.x <= rect.right && p.y >= rect.top - 90 && p.y <= rect.bottom);
  };

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setHolding(false);
  };

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const tryStartAcid = (p: Point) => {
    if (!overRock(p)) {
      clearTimer();
      return;
    }
    if (!timer.current && !drag.current?.done) {
      setHolding(true);
      timer.current = setTimeout(() => {
        if (drag.current) drag.current.done = true;
        clearTimer();
        onComplete();
      }, 650);
    }
  };

  return (
    <Button
      variant="ghost"
      type="button"
      aria-label="Drag and hold HCl dropper above rock"
      title="Drag and hold HCl dropper above rock"
      disabled={tested}
      className={`lab-gesture lab-gesture-acid ${holding ? 'holding' : ''}`}
      style={position ? { left: position.x, top: position.y, right: 'auto', transform: 'translate(-50%, -50%)' } : undefined}
      onPointerDown={(e) => {
        if (tested) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { done: false, pointerId: e.pointerId };
        tryStartAcid({ x: e.clientX, y: e.clientY });
      }}
      onPointerMove={(e) => {
        const state = drag.current;
        if (!state || state.pointerId !== e.pointerId || state.done) return;
        const p = { x: e.clientX, y: e.clientY };
        const parentRect = e.currentTarget.parentElement?.getBoundingClientRect();
        if (parentRect) {
          setPosition({
            x: Math.max(24, Math.min(parentRect.width - 24, p.x - parentRect.left)),
            y: Math.max(24, Math.min(parentRect.height - 24, p.y - parentRect.top)),
          });
        }
        tryStartAcid(p);
      }}
      onPointerUp={(e) => {
        drag.current = null;
        clearTimer();
        setPosition(null);
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      }}
      onPointerCancel={() => {
        drag.current = null;
        clearTimer();
        setPosition(null);
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !tested) {
          e.preventDefault();
          onComplete();
        }
      }}
      data-testid="rock-acid-gesture-area"
    >
      <FlaskConical size={34} />
    </Button>
  );
}

/**
 * Stepper bar for 3-step sub-labs.
 */
export function StepProgressBar({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <nav className="rock-lab-stepper" aria-label="Sub-lab workflow steps">
      {steps.map((label, idx) => {
        const stepNum = idx + 1;
        const state = stepNum < currentStep ? 'done' : stepNum === currentStep ? 'active' : 'upcoming';
        return (
          <div key={label} className={`rock-lab-step ${state}`}>
            <span className="rock-lab-step-badge">{state === 'done' ? '✓' : stepNum}</span>
            <span className="rock-lab-step-label">{label}</span>
          </div>
        );
      })}
    </nav>
  );
}
export { Eye };
