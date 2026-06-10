import { useState } from 'react'
import { Smile, Meh, Frown, MoreVertical, MapPin, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import Gauge from './Gauge'
import { calcNPS, calcPct, encNeeded, arcColor, chipCls, bannerType, MV, MP, MIV, MIP } from '../utils'

const S = {
  card: { background:'#fff', borderRadius:14, padding:16, marginBottom:12, boxShadow:'0 1px 6px rgba(0,0,0,.07)', border:'1px solid #f1f5f9' },
  inputsRow: { display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginBottom:12 },
  inpGroup: { display:'flex', flexDirection:'column', alignItems:'center', gap:3 },
  inpLbl: { fontSize:11, fontWeight:600 },
  canalRow: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:16 },
  gaugeSection: { display:'flex', alignItems:'center', gap:14, marginBottom:8 },
  gaugeRight: { flex:1 },
  faceRow: { display:'flex', alignItems:'center', gap:6, marginBottom:7, fontSize:13, color:'#475569' },
  faceVal: { fontWeight:500, minWidth:48 },
  faceCnt: { color:'#94a3b8' },
  note: { fontSize:11, color:'#94a3b8', marginTop:8, paddingTop:8, borderTop:'1px solid #f1f5f9' },
}

function NumInput({ value, onChange, color, bg, border }) {
  return (
    <input
      type="text" inputMode="numeric"
      value={value === 0 ? '' : value}
      placeholder="0"
      onChange={e => {
        const v = e.target.value.replace(/\D/g, '')
        onChange(v === '' ? 0 : Math.min(999, +v))
      }}
      style={{ width:'100%', padding:'8px 4px', fontSize:20, fontWeight:700, borderRadius:10,
        border:`1.5px solid ${border}`, textAlign:'center', outline:'none',
        fontFamily:'Inter,sans-serif', background:bg, color, MozAppearance:'textfield' }}
    />
  )
}

function Banner({ type, title, body }) {
  const cfg = {
    ok:   { bg:'linear-gradient(135deg,#16a34a,#22c55e)', shadow:'0 3px 12px rgba(22,163,74,.25)',  Icon: CheckCircle  },
    warn: { bg:'linear-gradient(135deg,#d97706,#f59e0b)', shadow:'0 3px 12px rgba(217,119,6,.25)',  Icon: AlertTriangle },
    crit: { bg:'linear-gradient(135deg,#dc2626,#ef4444)', shadow:'0 3px 12px rgba(220,38,38,.25)',  Icon: XCircle      },
  }
  const { bg, shadow, Icon } = cfg[type]
  return (
    <div style={{ background:bg, boxShadow:shadow, borderRadius:12, padding:'13px 15px', marginBottom:12, display:'flex', gap:11, alignItems:'flex-start' }}>
      <div style={{ background:'rgba(255,255,255,.2)', borderRadius:8, padding:6, flexShrink:0 }}>
        <Icon size={18} color="#fff" strokeWidth={2} />
      </div>
      <div>
        <div style={{ fontSize:13, fontWeight:700, color:'#fff', marginBottom:3 }}>{title}</div>
        <div style={{ fontSize:12, color:'rgba(255,255,255,.9)', lineHeight:1.6 }}>{body}</div>
      </div>
    </div>
  )
}

const CHIP_STYLES = {
  cg: { background:'#dcfce7', color:'#16a34a', border:'1px solid #86efac' },
  ca: { background:'#fef3c7', color:'#d97706', border:'1px solid #fcd34d' },
  cr: { background:'#fee2e2', color:'#dc2626', border:'1px solid #fca5a5' },
  '': { background:'#f1f5f9', color:'#64748b', border:'1px solid #e2e8f0' },
}

export default function Colaborador() {
  const [canal, setCanal] = useState('V')
  const [prom, setProm] = useState(0)
  const [neut, setNeut] = useState(0)
  const [det,  setDet]  = useState(0)

  const meta  = canal === 'V' ? MV  : MP
  const metaI = canal === 'V' ? MIV : MIP
  const t     = prom + det + neut
  const nps   = calcNPS(prom, det, neut)
  const fM    = t > 0 ? encNeeded(prom, det, neut, meta)  : null
  const fI    = t > 0 ? encNeeded(prom, det, neut, metaI) : null
  const cumpl = nps !== null ? Math.round((nps / meta) * 100) : 0
  const btype = bannerType(nps, meta)
  const col   = arcColor(nps, meta) || '#94a3b8'

  const bannerBody = () => {
    if (nps !== null && nps >= meta) {
      let res = '>200'
      for (let x = 1; x <= 200; x++)
        if (+((( prom - (det + x)) / (t + x)) * 100).toFixed(1) < meta) { res = x - 1; break }
      return `NPS ${nps} — ${cumpl}% cumplimiento. Aguantas ${res} detractor${res === 1 ? '' : 'es'} más. Para 120% (${metaI} NPS): ${fI === 0 ? '✓ ya lo alcanzaste' : `faltan ${fI} enc.`}`
    }
    return `NPS ${nps ?? '—'} — ${cumpl}% cumplimiento. Faltan ${fM} enc. para meta ${meta} (100%). Para 120% (${metaI} NPS): faltan ${fI} encuestas.`
  }

  const bannerTitle = { ok: '✓ En meta — buen trabajo', warn: 'Atención — cerca del límite', crit: 'Bajo meta — acción urgente' }

  const rows = [1, 5, 10, 15, 20]

  return (
    <div>
      {/* Card principal */}
      <div style={S.card}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:2 }}>
          <div>
            <div style={{ fontSize:15, fontWeight:600, color:'#1e293b' }}>
              NPS {canal === 'V' ? 'Ventanilla' : 'Plataforma'} PMO
            </div>
            <div style={{ fontSize:12, color:'#94a3b8', marginBottom:14 }}>Mes Actual: NPS</div>
          </div>
          <MoreVertical size={18} color="#94a3b8" />
        </div>

        {/* Inputs */}
        <div style={S.inputsRow}>
          {[
            { label:'Promotores', Icon:Smile,  val:prom, set:setProm, color:'#16a34a', bg:'#f0fdf4', border:'#86efac' },
            { label:'Neutros',    Icon:Meh,    val:neut, set:setNeut, color:'#d97706', bg:'#fffbeb', border:'#fcd34d' },
            { label:'Detractores',Icon:Frown,  val:det,  set:setDet,  color:'#dc2626', bg:'#fef2f2', border:'#fca5a5' },
          ].map(({ label, Icon, val, set, color, bg, border }) => (
            <div key={label} style={S.inpGroup}>
              <Icon size={16} color={color} strokeWidth={2} />
              <span style={{ ...S.inpLbl, color }}>{label}</span>
              <NumInput value={val} onChange={set} color={color} bg={bg} border={border} />
            </div>
          ))}
        </div>

        {/* Canal buttons */}
        <div style={S.canalRow}>
          {[
            { id:'V', label:'Ventanilla (meta 80)' },
            { id:'P', label:'Plataforma (meta 82)' },
          ].map(({ id, label }) => (
            <button key={id} onClick={() => setCanal(id)}
              style={{ padding:9, borderRadius:10, border:`2px solid ${canal===id?'#1a3fa8':'#e2e8f0'}`,
                background: canal===id?'#1a3fa8':'#fff', color:canal===id?'#fff':'#64748b',
                fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif' }}>
              {label}
            </button>
          ))}
        </div>

        {/* Gauge + caras */}
        <div style={S.gaugeSection}>
          <div style={{ flexShrink:0, width:160 }}>
            <Gauge nps={nps} meta={meta} size="big" />
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'#94a3b8', padding:'4px 4px 0' }}>
              <span>-100</span><span>100</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:4, fontSize:12, color:'#64748b', marginTop:6 }}>
              <MapPin size={13} color="#94a3b8" strokeWidth={2} />
              <span>Objetivo: {meta}.0</span>
            </div>
          </div>
          <div style={S.gaugeRight}>
            {[
              { Icon:Smile, val: t > 0 ? calcPct(prom,t)+'%' : '— %', cnt: t > 0 ? `(${prom})` : '(—)', color:'#475569' },
              { Icon:Meh,   val: t > 0 ? calcPct(neut,t)+'%' : '— %', cnt: t > 0 ? `(${neut})` : '(—)', color:'#475569' },
              { Icon:Frown, val: t > 0 ? calcPct(det, t)+'%' : '— %', cnt: t > 0 ? `(${det})`  : '(—)', color:'#475569' },
            ].map(({ Icon, val, cnt }, i) => (
              <div key={i} style={S.faceRow}>
                <Icon size={16} color="#64748b" strokeWidth={1.5} />
                <span style={S.faceVal}>{val}</span>
                <span style={S.faceCnt}>{cnt}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={S.note}>Los resultados son índices, no porcentajes.</div>
      </div>

      {/* Banner */}
      {t > 0 && (
        <Banner type={btype} title={bannerTitle[btype]} body={bannerBody()} />
      )}

      {/* Faltantes */}
      {t > 0 && fM !== 0 && fM !== null && (
        <div style={{ background:'#e8eef8', border:'1.5px solid #c5d4f0', borderRadius:12, padding:'14px 16px', display:'flex', alignItems:'center', gap:14, marginBottom:12 }}>
          <div style={{ fontSize:38, fontWeight:800, color:'#1a3fa8', lineHeight:1, flexShrink:0 }}>
            {fM === '>500' ? '500+' : fM}
          </div>
          <div style={{ fontSize:12, color:'#1a3fa8', lineHeight:1.7 }}>
            encuestas promotoras para <strong>meta {meta} NPS (100%)</strong>.<br />
            Para <strong>120% cumplimiento ({metaI} NPS)</strong>: {fI === '>500' ? 'más de 500' : fI} encuestas más.
          </div>
        </div>
      )}

      {/* Proyección */}
      {t > 0 && (
        <div style={{ ...S.card }}>
          <div style={{ fontSize:13, fontWeight:600, color:'#334155', marginBottom:2 }}>¿Cuánto sube si ingresan más promotores?</div>
          <div style={{ fontSize:11, color:'#94a3b8', marginBottom:12 }}>Mes Actual: Proyección NPS</div>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>{['Escenario','Total enc.','NPS','Cumplimiento'].map(h => (
                <th key={h} style={{ fontSize:10, fontWeight:700, color:'#94a3b8', textAlign: h==='Escenario'?'left':'center', padding:6, background:'#f8fafc', borderBottom:'1px solid #f1f5f9' }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {rows.map(ex => {
                const nv  = calcNPS(prom + ex, det, neut)
                const cp  = nv !== null ? Math.round((nv / meta) * 100) : 0
                const cls = chipCls(nv, meta)
                const c2  = arcColor(nv, meta) || '#94a3b8'
                return (
                  <tr key={ex}>
                    <td style={{ padding:'8px 6px', fontSize:11, fontWeight:600, color:'#475569', borderBottom:'.5px solid #f1f5f9' }}>
                      +{ex} promotor{ex > 1 ? 'es' : ''}
                    </td>
                    <td style={{ padding:'8px 6px', fontSize:12, textAlign:'center', borderBottom:'.5px solid #f1f5f9' }}>{t + ex}</td>
                    <td style={{ padding:'8px 6px', textAlign:'center', borderBottom:'.5px solid #f1f5f9' }}>
                      <span style={{ display:'inline-block', padding:'3px 10px', borderRadius:20, fontSize:12, fontWeight:700, ...CHIP_STYLES[cls] }}>
                        {nv ?? '—'}{nv !== null && nv >= meta ? ' ✓' : ''}{nv !== null && nv >= metaI ? ' 🌟' : ''}
                      </span>
                    </td>
                    <td style={{ padding:'8px 6px', fontSize:12, fontWeight:600, textAlign:'center', color:c2, borderBottom:'.5px solid #f1f5f9' }}>{cp}%</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
