import { DEPOSITIONAL_ZONES, type DepositionalZone, type RockLabProfile } from '../rock-lab-data';
import type { EnvironmentZoneResult } from '../rock-lab-rules';

/**
 * Neutral magnified macro-fabric view revealed by dragging the Phase 1 Loupe over the rock.
 */
export function MacroFabricVisual({ profile }: { profile: RockLabProfile }) {
  const mode = profile.macroFabric;

  return (
    <div className="loupe-zoom-circle" role="img" aria-label="Magnified macro-fabric inspection" data-testid="macro-fabric-visual">
      <div className="rock-loupe-surface">
        <svg viewBox="0 0 240 240" className="rock-loupe-svg" aria-hidden="true">
          {mode === 'speckled-vesicular' && profile.igneousTexture === 'vesicular' && (
            <>
              <rect width="240" height="240" fill="#6b6862" />
              {[
                [42, 46, 16], [98, 34, 11], [164, 52, 19], [206, 84, 10],
                [55, 110, 14], [122, 95, 22], [186, 134, 15], [38, 174, 12],
                [95, 165, 18], [156, 194, 13], [202, 196, 16], [126, 212, 9],
              ].map(([cx, cy, r], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={r} fill="#2b2926" opacity="0.72" />
                  <circle cx={(cx ?? 0) - 2} cy={(cy ?? 0) - 2} r={(r ?? 4) * 0.7} fill="#46433e" opacity="0.45" />
                </g>
              ))}
            </>
          )}

          {mode === 'speckled-vesicular' && profile.igneousTexture !== 'vesicular' && (
            <>
              <rect width="240" height="240" fill="#8e8a82" />
              {Array.from({ length: 42 }, (_, i) => {
                const x = (i * 53) % 220 + 10;
                const y = (i * 79) % 220 + 10;
                const fill = i % 3 === 0 ? '#dcd7cc' : i % 3 === 1 ? '#3a3c3e' : '#9c968b';
                return (
                  <polygon
                    key={i}
                    points={`${x},${y - 12} ${x + 12},${y} ${x + 4},${y + 13} ${x - 10},${y + 6}`}
                    fill={fill}
                    stroke="#5a564f"
                    strokeWidth="1.2"
                  />
                );
              })}
            </>
          )}

          {mode === 'clastic-layered' && (
            <>
              <rect width="240" height="240" fill="#8b7d6b" />
              <path d="M0 70 Q120 62 240 74" stroke="#635749" strokeWidth="2" fill="none" opacity="0.5" />
              <path d="M0 148 Q120 156 240 142" stroke="#635749" strokeWidth="2" fill="none" opacity="0.5" />
              {Array.from({ length: 34 }, (_, i) => {
                const x = (i * 47) % 210 + 15;
                const y = (i * 67) % 210 + 15;
                const r = profile.clastProfile === 'fine-mud' ? 2.5 : profile.clastProfile === 'medium-sand' ? 5.5 : 11 + (i % 6);
                const isAngular = profile.clastProfile === 'coarse-angular';
                return isAngular ? (
                  <polygon
                    key={i}
                    points={`${x - r},${y + r * 0.4} ${x},${y - r} ${x + r},${y + r * 0.2} ${x + r * 0.3},${y + r}`}
                    fill={i % 2 === 0 ? '#b7aa97' : '#574e44'}
                    stroke="#3f3830"
                    strokeWidth="1"
                  />
                ) : (
                  <ellipse
                    key={i}
                    cx={x}
                    cy={y}
                    rx={r}
                    ry={r * 0.72}
                    fill={i % 2 === 0 ? '#bfb29e' : '#5c5247'}
                    stroke="#3f3830"
                    strokeWidth="1"
                  />
                );
              })}
            </>
          )}

          {mode === 'foliated-banded' && (
            <>
              <rect width="240" height="240" fill="#6a6864" />
              {Array.from({ length: 12 }, (_, i) => {
                const y = i * 22 - 10;
                const isLight = i % 2 === 0;
                return (
                  <path
                    key={i}
                    d={`M-10 ${y} Q60 ${y + (i % 2 === 0 ? 14 : -10)} 120 ${y + 4} T250 ${y} L250 ${y + 18} T120 ${y + 22} Q60 ${y + 28} -10 ${y + 18} Z`}
                    fill={isLight ? '#cac6bc' : '#323437'}
                    opacity="0.88"
                  />
                );
              })}
            </>
          )}

          {mode === 'uniform-massive' && (
            <>
              <rect width="240" height="240" fill="#9a9891" />
              {Array.from({ length: 48 }, (_, i) => {
                const x = (i * 41) % 220 + 10;
                const y = (i * 61) % 220 + 10;
                return (
                  <polygon
                    key={i}
                    points={`${x},${y - 7} ${x + 7},${y} ${x},${y + 7} ${x - 7},${y}`}
                    fill={i % 3 === 0 ? '#d8d5cc' : '#b2afa7'}
                    opacity="0.7"
                  />
                );
              })}
            </>
          )}
        </svg>
        <div className="surface-shine" />
      </div>
    </div>
  );
}

/**
 * Igneous Sub-Lab: Grain-Size Loupe visual.
 */
export function IgneousGrainVisual({
  profile,
  porphyritic = false,
}: {
  profile: RockLabProfile;
  porphyritic?: boolean;
}) {
  const tex = profile.igneousTexture ?? 'aphanitic';
  return (
    <div className="loupe-zoom-circle" role="img" aria-label="Igneous grain size loupe" data-testid="igneous-grain-visual">
      <div className="rock-loupe-surface">
        <svg viewBox="0 0 240 240" className="rock-loupe-svg" aria-hidden="true">
          {tex === 'phaneritic' && (
            <>
              <rect width="240" height="240" fill="#8b877f" />
              {Array.from({ length: 30 }, (_, i) => {
                const x = (i * 57) % 210 + 15;
                const y = (i * 83) % 210 + 15;
                const palette = profile.silicaClass === 'mafic'
                  ? ['#2b332e', '#46524b', '#6d776f']
                  : ['#e1d9cc', '#c7b2a6', '#3c3a37'];
                return (
                  <polygon
                    key={i}
                    points={`${x - 16},${y - 8} ${x + 6},${y - 18} ${x + 19},${y + 4} ${x + 2},${y + 18} ${x - 14},${y + 10}`}
                    fill={palette[i % 3]}
                    stroke="#262626"
                    strokeWidth="1.2"
                  />
                );
              })}
            </>
          )}
          {tex === 'aphanitic' && (
            <>
              <rect width="240" height="240" fill={profile.silhouetteHue} />
              {Array.from({ length: 110 }, (_, i) => (
                <circle
                  key={i}
                  cx={(i * 31) % 240}
                  cy={(i * 67) % 240}
                  r={1.5 + (i % 2)}
                  fill={i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.18)'}
                />
              ))}
            </>
          )}
          {porphyritic && (
            <g data-testid="porphyry-phenocrysts">
              {[
                [64, 66, 22, -15],
                [162, 74, 24, 20],
                [112, 134, 26, 8],
                [60, 178, 20, 32],
                [178, 172, 22, -24],
              ].map(([cx = 0, cy = 0, s = 20, rot = 0], idx) => (
                <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
                  <polygon
                    points={`-${s * 0.55},-${s * 0.75} ${s * 0.55},-${s * 0.75} ${s * 0.75},0 ${s * 0.45},${s * 0.75} -${s * 0.45},${s * 0.75} -${s * 0.75},0`}
                    fill={idx % 2 === 0 ? '#ede8dc' : '#d2cabd'}
                    stroke="#24221f"
                    strokeWidth="1.8"
                  />
                  <line x1={-s * 0.35} y1={-s * 0.35} x2={s * 0.35} y2={s * 0.35} stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
                </g>
              ))}
            </g>
          )}
          {tex === 'glassy' && (
            <>
              <defs>
                <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1b1e22" />
                  <stop offset="50%" stopColor="#3c424b" />
                  <stop offset="100%" stopColor="#141619" />
                </linearGradient>
              </defs>
              <rect width="240" height="240" fill="url(#glassGrad)" />
              <path d="M20 180 Q95 75 215 110" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" fill="none" />
              <path d="M35 198 Q105 105 210 135" stroke="rgba(255,255,255,0.16)" strokeWidth="1.8" fill="none" />
              <path d="M55 214 Q115 135 200 158" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" fill="none" />
            </>
          )}
          {tex === 'vesicular' && (
            <>
              <rect width="240" height="240" fill={profile.silhouetteHue} />
              {Array.from({ length: 28 }, (_, i) => {
                const cx = (i * 49) % 210 + 15;
                const cy = (i * 73) % 210 + 15;
                const r = 6 + (i % 10);
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r={r} fill="rgba(18,16,14,0.68)" />
                    <circle cx={cx - 1.5} cy={cy - 1.5} r={r * 0.65} fill="rgba(0,0,0,0.35)" />
                  </g>
                );
              })}
            </>
          )}
        </svg>
        <div className="surface-shine" />
      </div>
    </div>
  );
}

/**
 * Sedimentary Sub-Lab: Hand-Lens visual (Clastic grains, Chemical uniform, Biochemical shells).
 */
export function SedimentaryLensVisual({ profile }: { profile: RockLabProfile }) {
  const origin = profile.sedimentaryOrigin ?? 'clastic';
  return (
    <div className="loupe-zoom-circle" role="img" aria-label="Sedimentary hand-lens inspection" data-testid="sedimentary-lens-visual">
      <div className="rock-loupe-surface">
        <svg viewBox="0 0 240 240" className="rock-loupe-svg" aria-hidden="true">
          {origin === 'clastic' && (
            <>
              <rect width="240" height="240" fill={profile.silhouetteHue} />
              {profile.clastProfile === 'fine-mud' ? (
                Array.from({ length: 16 }, (_, i) => (
                  <line key={i} x1="0" y1={i * 16} x2="240" y2={i * 16 + 4} stroke="rgba(25,28,30,0.45)" strokeWidth="2" />
                ))
              ) : (
                Array.from({ length: 26 }, (_, i) => {
                  const x = (i * 53) % 205 + 18;
                  const y = (i * 71) % 205 + 18;
                  const size = profile.clastProfile === 'medium-sand' ? 6 : 16 + (i % 8);
                  return profile.clastProfile === 'coarse-angular' ? (
                    <polygon
                      key={i}
                      points={`${x - size},${y + 3} ${x - 2},${y - size} ${x + size},${y - 2} ${x + 4},${y + size}`}
                      fill={i % 2 === 0 ? '#c8ba9f' : '#5e5347'}
                      stroke="#2f2923"
                      strokeWidth="1.2"
                    />
                  ) : (
                    <ellipse
                      key={i}
                      cx={x}
                      cy={y}
                      rx={size}
                      ry={size * 0.78}
                      fill={i % 2 === 0 ? '#d2c2a8' : '#736553'}
                      stroke="#3d342b"
                      strokeWidth="1.2"
                    />
                  );
                })
              )}
            </>
          )}

          {origin === 'chemical' && (
            <>
              <rect width="240" height="240" fill={profile.silhouetteHue} />
              <path d="M25 170 Q110 70 210 120" stroke="rgba(255,255,255,0.22)" strokeWidth="2" fill="none" />
              <path d="M55 190 Q130 110 205 150" stroke="rgba(0,0,0,0.16)" strokeWidth="1.5" fill="none" />
            </>
          )}

          {origin === 'biochemical' && (
            <>
              <rect width="240" height="240" fill={profile.silhouetteHue} />
              {[
                [60, 70, 0], [150, 60, 35], [110, 130, -20], [180, 165, 15], [65, 175, -40],
              ].map(([x, y, rot], idx) => (
                <g key={idx} transform={`translate(${x}, ${y}) rotate(${rot})`}>
                  <path d="M-20 10 Q0 -22 20 10 Z" fill="#ebe6da" stroke="#7d7768" strokeWidth="1.5" />
                  <line x1="0" y1="-8" x2="-10" y2="10" stroke="#968f7f" strokeWidth="1" />
                  <line x1="0" y1="-8" x2="0" y2="10" stroke="#968f7f" strokeWidth="1" />
                  <line x1="0" y1="-8" x2="10" y2="10" stroke="#968f7f" strokeWidth="1" />
                </g>
              ))}
            </>
          )}
        </svg>
        <div className="surface-shine" />
      </div>
    </div>
  );
}

/**
 * Metamorphic Sub-Lab: Texture Zoom / Loupe visual.
 */
export function MetamorphicFabricVisual({ profile }: { profile: RockLabProfile }) {
  const isFoliated = profile.metamorphicStructure === 'foliated';
  const isGneiss = profile.foliationGrade === 'gneissic-banding';

  return (
    <div className="loupe-zoom-circle" role="img" aria-label="Metamorphic fabric zoom loupe" data-testid="metamorphic-fabric-visual">
      <div className="rock-loupe-surface">
        <svg viewBox="0 0 240 240" className="rock-loupe-svg" aria-hidden="true">
          {isFoliated && isGneiss && (
            <>
              <rect width="240" height="240" fill="#464542" />
              {Array.from({ length: 10 }, (_, i) => {
                const y = i * 26 - 8;
                return (
                  <path
                    key={i}
                    d={`M-10 ${y} Q70 ${y + 12} 135 ${y - 6} T250 ${y + 4} L250 ${y + 18} T135 ${y + 8} Q70 ${y + 26} -10 ${y + 14} Z`}
                    fill={i % 2 === 0 ? '#e3dfd5' : '#252629'}
                  />
                );
              })}
            </>
          )}

          {isFoliated && !isGneiss && (
            <>
              <rect width="240" height="240" fill="#636863" />
              {Array.from({ length: 22 }, (_, i) => {
                const y = i * 12;
                return (
                  <path
                    key={i}
                    d={`M-10 ${y} Q80 ${y + (i % 2 === 0 ? 7 : -6)} 160 ${y + 2} T250 ${y}`}
                    stroke={i % 3 === 0 ? '#d8dcd7' : '#3a3f3b'}
                    strokeWidth="2.4"
                    fill="none"
                  />
                );
              })}
            </>
          )}

          {!isFoliated && (
            <>
              <rect width="240" height="240" fill={profile.silhouetteHue} />
              {Array.from({ length: 46 }, (_, i) => {
                const x = (i * 43) % 218 + 12;
                const y = (i * 67) % 218 + 12;
                return (
                  <polygon
                    key={i}
                    points={`${x},${y - 8} ${x + 8},${y} ${x},${y + 8} ${x - 8},${y}`}
                    fill={i % 2 === 0 ? 'rgba(255,255,255,0.34)' : 'rgba(0,0,0,0.08)'}
                    stroke="rgba(120,115,105,0.22)"
                    strokeWidth="0.8"
                  />
                );
              })}
            </>
          )}
        </svg>
        <div className="surface-shine" />
      </div>
    </div>
  );
}

/**
 * Sedimentary Sub-Lab Bonus Step:
 * Single continuous SVG landscape with 7 clickable depositional environment hotspot pins.
 */
export function DepositionalEnvironmentMap({
  selectedZones,
  locked,
  zoneResults,
  onToggleZone,
}: {
  selectedZones: DepositionalZone[];
  locked: boolean;
  zoneResults: EnvironmentZoneResult[] | null;
  onToggleZone: (zone: DepositionalZone) => void;
}) {
  const resultMap = new Map(zoneResults?.map((r) => [r.zone, r]) ?? []);

  return (
    <div className="depo-map-wrap" data-testid="depositional-environment-map">
      <svg
        viewBox="0 0 640 260"
        className="depo-map-svg"
        role="img"
        aria-label="Continuous geological depositional environment map"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8f1f5" />
            <stop offset="100%" stopColor="#f6f4ec" />
          </linearGradient>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#72b4d4" />
            <stop offset="60%" stopColor="#3c83ad" />
            <stop offset="100%" stopColor="#1e4e6e" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="640" height="260" fill="url(#skyGrad)" rx="12" />

        {/* Mountain Uplands & Alluvial Fan */}
        <path d="M0 260 L0 64 L54 24 L106 82 L145 102 L145 260 Z" fill="#7a7368" />
        <path d="M54 24 L74 52 L54 44 L36 56 Z" fill="#dcd7cd" />
        <path d="M52 104 L118 134 L86 146 L42 132 Z" fill="#a89882" />

        {/* Inland Sandy Dunes & Continental Slope */}
        <path d="M125 124 Q190 108 242 96 Q295 104 340 144 L340 260 L125 260 Z" fill="#d9c398" />
        <path d="M196 108 Q228 84 264 104 Q282 94 304 114" fill="none" stroke="#b89d6c" strokeWidth="2.5" />

        {/* River Channel & Delta */}
        <path
          d="M94 112 Q132 128 164 136 Q220 146 314 148 Q356 150 398 162"
          fill="none"
          stroke="#59a2c9"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M372 156 L418 148 M374 160 L422 164 M370 163 L414 176" stroke="#59a2c9" strokeWidth="4" strokeLinecap="round" />

        {/* Beach Shoreline */}
        <path d="M300 140 Q332 146 355 154 L355 170 L300 164 Z" fill="#edd9af" />

        {/* Ocean Basin Cross-Section */}
        <path d="M335 150 Q420 154 510 182 Q575 204 640 208 L640 260 L335 260 Z" fill="#9c8f78" />
        <path d="M335 148 L640 148 L640 208 Q575 204 510 182 Q420 154 335 150 Z" fill="url(#oceanGrad)" opacity="0.88" />

        {/* Coral Reef Shelf */}
        <g transform="translate(468, 166)">
          <path d="M-24 8 Q-14 -10 -4 8 Q4 -12 14 8 Q22 -6 28 8 Z" fill="#e68a73" opacity="0.9" />
          <circle cx="-10" cy="3" r="4" fill="#f3b68a" />
          <circle cx="12" cy="4" r="3.5" fill="#d66c75" />
        </g>

        {/* Hotspot Pins */}
        {DEPOSITIONAL_ZONES.map((zone) => {
          const isSelected = selectedZones.includes(zone.id);
          const result = resultMap.get(zone.id);
          const pinClass = locked && result
            ? `depo-pin-${result.status}`
            : isSelected
              ? 'depo-pin-selected'
              : 'depo-pin-idle';

          return (
            <g
              key={zone.id}
              transform={`translate(${zone.x}, ${zone.y})`}
              className={`depo-hotspot-pin ${pinClass}`}
              onClick={() => !locked && onToggleZone(zone.id)}
              role="button"
              tabIndex={locked ? -1 : 0}
              aria-pressed={isSelected}
              aria-label={`${zone.label}: ${zone.shortDesc}`}
              data-testid={`env-pin-${zone.id}`}
              onKeyDown={(e) => {
                if (!locked && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onToggleZone(zone.id);
                }
              }}
            >
              <circle r="13" className="depo-pin-ring" />
              <circle r="7" className="depo-pin-core" />
              <g transform="translate(0, -22)">
                <rect x="-48" y="-13" width="96" height="19" rx="6" className="depo-pin-pill" />
                <text textAnchor="middle" y="0" className="depo-pin-text">
                  {zone.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
