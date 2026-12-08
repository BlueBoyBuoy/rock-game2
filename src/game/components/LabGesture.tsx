import { useEffect, useRef, useState, type RefObject } from 'react';
import { Hammer, FlaskConical, Magnet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scratchComplete, magnetComplete } from '../detective-rules';

type Point = { x: number; y: number };
export function LabGesture({ tool, rockRef, onComplete, disabled = false }: {
  tool: 'scratch' | 'hammer' | 'acid' | 'magnet';
  rockRef: RefObject<SVGSVGElement | null>;
  onComplete: () => void;
  disabled?: boolean;
}) {
  const [position, setPosition] = useState<Point | null>(null);
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ start: Point; previous: Point; distance: number; completed: boolean; pointerId: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callback = useRef(onComplete);
  callback.current = onComplete;
  const clearHold = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setHolding(false);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const overRock = (p: Point, above = false) => {
    const rect = rockRef.current?.getBoundingClientRect();
    return Boolean(rect && p.x >= rect.left && p.x <= rect.right && p.y >= (above ? rect.top - 100 : rect.top) && p.y <= (above ? rect.top + 20 : rect.bottom));
  };
  const finish = () => {
    if (!drag.current || drag.current.completed) return;
    drag.current.completed = true;
    callback.current();
    setProgress(100);
    clearHold();
  };
  const acidHold = (p: Point) => {
    if (!overRock(p, true)) { clearHold(); return; }
    if (!timer.current && !drag.current?.completed) {
      setHolding(true);
      timer.current = setTimeout(finish, 850);
    }
  };
  const label = tool === 'scratch' ? 'Scratch specimen manually' : tool === 'hammer' ? 'Drag hammer to specimen' : tool === 'magnet' ? 'Drag magnet near specimen' : 'Hold HCl beaker above specimen';
  return <>
    <Button variant="ghost" type="button" aria-label={label} title={label}
      disabled={disabled}
      className={`lab-gesture lab-gesture-${tool} ${holding ? 'holding' : ''}`}
      style={position ? { left: position.x, top: position.y, right: 'auto', transform: 'translate(-50%, -50%)' } : undefined}
      onPointerDown={e => {
        if (disabled) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        const p = { x: e.clientX, y: e.clientY };
        drag.current = { start: p, previous: p, distance: 0, completed: false, pointerId: e.pointerId };
        setProgress(0);
        if (tool === 'acid') acidHold(p);
      }}
      onPointerMove={e => {
        const state = drag.current;
        if (!state || state.pointerId !== e.pointerId || state.completed) return;
        const p = { x: e.clientX, y: e.clientY };
        if (tool !== 'scratch') {
          const rect = e.currentTarget.parentElement?.getBoundingClientRect();
          if (rect) setPosition({ x: p.x - rect.left, y: p.y - rect.top });
        }
        if (tool === 'scratch' && overRock(p) && overRock(state.previous)) {
          state.distance += Math.hypot(p.x - state.previous.x, p.y - state.previous.y);
          const width = rockRef.current?.getBoundingClientRect().width ?? 0;
          setProgress(Math.min(100, state.distance / (width * 0.65) * 100));
          if (scratchComplete(state.distance, width)) finish();
        }
        if (tool === 'acid') acidHold(p);
        if (tool === 'magnet') {
          const rect = rockRef.current?.getBoundingClientRect();
          const near = Boolean(rect && p.x >= rect.left - 45 && p.x <= rect.right + 45 && p.y >= rect.top - 45 && p.y <= rect.bottom + 45);
          if (magnetComplete(Math.hypot(p.x - state.start.x, p.y - state.start.y), near)) finish();
        }
        state.previous = p;
      }}
      onPointerUp={e => {
        if (tool === 'hammer' && drag.current && overRock({ x: e.clientX, y: e.clientY }) && Math.hypot(e.clientX - drag.current.start.x, e.clientY - drag.current.start.y) > 30) finish();
        drag.current = null;
        clearHold();
        setPosition(null);
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => { drag.current = null; clearHold(); setPosition(null); }}
      onKeyDown={e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (e.repeat || timer.current) return;
        setHolding(true);
        timer.current = setTimeout(() => { callback.current(); clearHold(); }, tool === 'acid' ? 850 : 700);
      }}
      onKeyUp={clearHold} onBlur={clearHold}
    >{tool === 'hammer' ? <Hammer /> : tool === 'acid' ? <FlaskConical /> : tool === 'magnet' ? <Magnet /> : null}</Button>
    {tool === 'scratch' && progress > 0 && progress < 100 && <progress className="scratch-gesture-progress" aria-label="Scratch stroke progress" value={progress} max={100} />}
  </>;
}