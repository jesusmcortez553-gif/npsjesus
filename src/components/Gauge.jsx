import { makeArcPath, arcColor } from '../utils'

// Gauge grande (colaborador): cx=77.5 cy=77.5 r=62
// Gauge pequeño (agencia):    cx=55   cy=55   r=44
//
// Track 3 zonas (gauge grande):
//   Rojo claro   #fecaca: 12:00 → NPS 70  → (52.3, 134.1) large=1
//   Amarillo     #fef08a: NPS 70 → NPS 80  → (41.1, 127.7) large=0
//   Verde claro  #bbf7d0: NPS 80 → 4:00    → (131.2, 108.5) large=0
//
// Track zonas (gauge pequeño cx=55 cy=55 r=44):
//   Rojo:    (55,11) → (37.2,95.2) large=1
//   Amarillo: → (29.1,90.5)
//   Verde:    → (93,86.1)

const TRACK_BIG = {
  red:    { d: 'M 77.5 15.5 A 62 62 0 1 1 52.3 134.1' },
  amber:  { d: 'M 52.3 134.1 A 62 62 0 0 1 41.1 127.7' },
  green:  { d: 'M 41.1 127.7 A 62 62 0 0 1 131.2 108.5' },
  badge:  { cx: 131.2, cy: 108.5, r: 9 },
  npsLabel: { x: 77.5, y: 62 },
  val:    { x: 77.5, y: 98 },
  minus:  { x: 10,   y: 148 },
  plus:   { x: 145,  y: 148 },
}

const TRACK_SM = {
  red:    { d: 'M 55 11 A 44 44 0 1 1 37.2 95.2' },
  amber:  { d: 'M 37.2 95.2 A 44 44 0 0 1 29.1 90.5' },
  green:  { d: 'M 29.1 90.5 A 44 44 0 0 1 93 86.1' },
  badge:  { cx: 93, cy: 86.1, r: 7 },
  npsLabel: { x: 55, y: 46 },
  val:    { x: 55, y: 68 },
  minus:  { x: 14, y: 106 },
  plus:   { x: 96, y: 106 },
}

export default function Gauge({ nps, meta, size = 'big', promosPct, detsPct, showFaces = false }) {
  const cfg   = size === 'big' ? TRACK_BIG : TRACK_SM
  const cx    = size === 'big' ? 77.5 : 55
  const cy    = size === 'big' ? 77.5 : 55
  const r     = size === 'big' ? 62   : 44
  const sw    = size === 'big' ? 13   : 9
  const vbig  = size === 'big' ? '0 0 155 155' : '0 0 110 115'
  const fsize = size === 'big' ? 36   : 22
  const flbl  = size === 'big' ? 13   : 9
  const fbadge= size === 'big' ? 9    : 7
  const ffoot = size === 'big' ? 10   : 7

  const col   = arcColor(nps, meta) || '#94a3b8'
  const arcD  = makeArcPath(nps, cx, cy, r)

  return (
    <svg width="100%" viewBox={vbig}>
      {/* Track 3 zonas */}
      <path d={cfg.red.d}   fill="none" stroke="#fecaca" strokeWidth={sw} strokeLinecap="butt" />
      <path d={cfg.amber.d} fill="none" stroke="#fef08a" strokeWidth={sw} strokeLinecap="butt" />
      <path d={cfg.green.d} fill="none" stroke="#bbf7d0" strokeWidth={sw} strokeLinecap="butt" />

      {/* Arco activo */}
      {arcD && (
        <path d={arcD} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round" />
      )}

      {/* Badge ✦ fijo en 4:00 */}
      <circle cx={cfg.badge.cx} cy={cfg.badge.cy} r={cfg.badge.r}
        fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
      <text x={cfg.badge.cx} y={cfg.badge.cy}
        textAnchor="middle" dominantBaseline="central"
        fontSize={fbadge} fill="#94a3b8">✦</text>

      {/* Etiqueta NPS */}
      <text x={cfg.npsLabel.x} y={cfg.npsLabel.y}
        textAnchor="middle" fontSize={flbl}
        fill="#94a3b8" fontFamily="Inter,sans-serif" fontWeight="500">NPS</text>

      {/* Valor */}
      <text x={cfg.val.x} y={cfg.val.y}
        textAnchor="middle" fontSize={fsize}
        fontWeight="800" fill={col} fontFamily="Inter,sans-serif">
        {nps !== null ? nps : '—'}
      </text>

      {/* -100 / 100 */}
      <text x={cfg.minus.x} y={cfg.minus.y} textAnchor="middle" fontSize={ffoot} fill="#94a3b8">-100</text>
      <text x={cfg.plus.x}  y={cfg.plus.y}  textAnchor="middle" fontSize={ffoot} fill="#94a3b8">100</text>

      {/* Caras en gauge pequeño */}
      {showFaces && size === 'small' && (
        <>
          <text x="25" y="106" textAnchor="middle" fontSize="7" fill="#94a3b8">
            😊 <tspan>{promosPct ?? '—'}</tspan>
          </text>
          <text x="85" y="106" textAnchor="middle" fontSize="7" fill="#94a3b8">
            😞 <tspan>{detsPct ?? '—'}</tspan>
          </text>
        </>
      )}
    </svg>
  )
}
