import type { CleavageType, LusterCategory } from '../detective-data';

// Scientific diagrams use neutral materials: surface structure and reflected
// light, rather than the specimen's identifying body colour, carry the clue.
export function LusterVisual({ category }: { category: LusterCategory }) {
  return (
    <div className="loupe-zoom-circle" role="img" aria-label="Magnified specimen surface" data-testid="luster-visual">
      <div className={`luster-surface luster-texture-${category}`}>
        <svg viewBox="0 0 240 240" className="surface-relief" aria-hidden="true">
          {category === 'silky' ? Array.from({ length: 32 }, (_, i) => <path key={i} d={`M${i * 8 - 30} 260 Q${i * 8 + 35} 110 ${i * 8 + 65} -20`} />) :
          category === 'earthy' ? Array.from({ length: 80 }, (_, i) => <circle key={i} cx={(i * 37) % 240} cy={(i * 71) % 240} r={2 + i % 4} />) :
          category === 'pearly' ? Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-20 ${i * 25} Q120 ${i * 25 + 40} 260 ${i * 25 - 10}`} />) :
          <><path d="M-10 100 65 18 132 68 210 12 250 115 172 162 108 235 25 192Z" /><path d="M65 18 82 123 132 68 172 162 250 115M82 123 25 192M82 123 108 235" /></>}
        </svg>
        <div className="surface-shine" />
      </div>
    </div>
  );
}

export function BreakVisual({ type }: { type: CleavageType }) {
  const paths: Record<CleavageType, string[]> = {
    conchoidal: ['M12 82Q20 8 96 18Q150 40 140 96Q74 130 12 82Z', 'M34 77Q42 30 96 38M50 81Q55 49 99 53M68 83Q69 68 98 68'],
    rhombohedral: ['M15 60 68 25 137 43 84 80Z', 'M15 60 84 80 72 125 3 105Z', 'M84 80 137 43 125 88 72 125Z'],
    cubic: ['M23 45 80 18 135 45 78 73Z', 'M23 45 78 73 78 125 23 98Z', 'M78 73 135 45 135 97 78 125Z'],
    octahedral: ['M78 12 13 74 78 62Z', 'M78 12 143 74 78 62Z', 'M13 74 78 130 78 62Z', 'M143 74 78 130 78 62Z'],
    basal: ['M10 48 110 25 145 55 44 78Z', 'M10 65 110 42 145 72 44 95Z', 'M10 83 110 60 145 90 44 113Z'],
    uneven: ['M13 55 33 42 49 19 77 35 110 23 143 61 118 88 130 108 76 119 47 101 17 110 25 80Z', 'M33 42 58 73 25 80M58 73 76 119M58 73 110 23M58 73 118 88'],
    splintery: ['M15 120 34 20 42 104Z', 'M49 115 65 7 78 123Z', 'M86 123 110 22 117 105Z', 'M124 115 146 46 150 128Z'],
    hackly: ['M10 103 26 65 18 38 56 57 62 13 85 50 130 27 109 64 148 85 113 94 128 125 88 109 55 129 52 97Z'],
  };
  return <div className="break-inspection" role="img" aria-label="Broken specimen surfaces" data-testid="break-visual">
    <svg viewBox="0 0 160 145" aria-hidden="true">{paths[type].map((d, i) => <path key={d} d={d} className={`fragment-face fragment-face-${i}`} />)}</svg>
    <svg viewBox="0 0 160 145" className="fragment-secondary" aria-hidden="true">{paths[type].map((d, i) => <path key={d} d={d} className={`fragment-face fragment-face-${i}`} />)}</svg>
  </div>;
}