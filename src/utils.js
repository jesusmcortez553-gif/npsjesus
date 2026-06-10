export const MV = 80, MP = 82, MAG = 81
export const MIV = 96, MIP = 98, MIAG = 97
export const SWEEP = 240, START = 270

export const calcNPS = (p, d, n) => {
  const t = p + d + n
  return t ? +((( p - d) / t) * 100).toFixed(1) : null
}

export const calcPct = (v, t) => t ? +(v / t * 100).toFixed(1) : 0

export const encNeeded = (p, d, n, meta) => {
  const t = p + d + n
  const cur = calcNPS(p, d, n)
  if (cur !== null && cur >= meta) return 0
  for (let x = 1; x <= 500; x++)
    if (+((( p + x - d) / (t + x)) * 100).toFixed(1) >= meta) return x
  return '>500'
}

export const arcColor = (v, m) => {
  if (v === null) return null
  if (v >= m) return '#22c55e'
  if (v >= m - 10) return '#fbbf24'
  return '#ef4444'
}

export const chipCls = (v, m) => {
  if (v === null) return ''
  if (v >= m) return 'cg'
  if (v >= m - 10) return 'ca'
  return 'cr'
}

export const bannerType = (v, m) => {
  if (v === null) return 'warn'
  if (v >= m) return 'ok'
  if (v >= m - 10) return 'warn'
  return 'crit'
}

// Genera el path SVG del arco activo
// Start: 12:00 = SVG 270°, horario, sweep 240°
export const makeArcPath = (nps, cx, cy, r) => {
  if (nps === null) return ''
  const arcDeg = ((nps + 100) / 200) * SWEEP
  if (arcDeg < 0.5) return ''
  const svgDeg = (START + arcDeg) % 360
  const sx = cx + r * Math.cos(START * Math.PI / 180)
  const sy = cy + r * Math.sin(START * Math.PI / 180)
  const ex = cx + r * Math.cos(svgDeg * Math.PI / 180)
  const ey = cy + r * Math.sin(svgDeg * Math.PI / 180)
  const large = arcDeg > 180 ? 1 : 0
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`
}

export const getFecha = () => {
  const ms = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']
  const h = new Date()
  return `${h.getDate()} ${ms[h.getMonth()]} ${h.getFullYear()}`
}
