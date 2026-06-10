import { useState } from 'react'
import { Smile, Meh, Frown, MoreVertical, MapPin, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import Gauge from './Gauge'
import { calcNPS, calcPct, arcColor, chipCls, bannerType, MV, MP, MAG, MIV, MIP, MIAG } from '../utils'

const S = {
  card: { background:'#fff', borderRadius:14, padding:16, marginBottom:12, boxShadow:'0 1px 6px rgba(0,0,0,.07)', border:'1px solid #f1f5f9' },
  inputsRow: { display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginBottom:12 },
  inpGroup: { display:'flex', flexDirection:'column', alignItems:'center', gap:3 },
  inpLbl: { fontSize:11, fontWeight:600 },
}

const CHIP_STYLES = {
  cg: { background:'#dcfce7', color:'#16a34a', border:'1px solid #86efac' },
  ca: { background:'#fef3c7', color:'#d97706', border:'1px solid #fcd34d' },
  cr: { background:'#fee2e2', color:'#dc2626', border:'1px solid #fca5a5' },
  '': { background:'#f1f5f9', color:'#64748b', border:'1px solid #e2e8f0' },
}

function NumInput({ value, onChange, color, bg, border }) {
  return (
    <input type="text" inputMode="numeric"
      value={value === 0 ? '' : value} placeholder="0"
      onChange={e => { const v = e.target.value.replace(/\D/g,''); onChange(v===''?0:Math.min(999,+v)) }}
      style={{ width:'100%', padding:'8px 4px', fontSize:20, fontWeight:700, borderRadius:10,
        border:`1.5px solid ${border}`, textAlign:'center', outline:'none',
        fontFamily:'Inter,sans-serif', background:bg, color }}
    />
  )
}

function InputCard({ title, sub, prom, neut, det, setProm, setNeut, setDet }) {
  return (
    <div style={S.card}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:2 }}>
        <div>
          <div style={{ fontSize:15, fontWeight:600, color:'#1e293b' }}>{title}</div>
          <div style={{ fontSize:12, color:'#94a3b8', marginBottom:14 }}>{sub}</div>
        </div>
        <MoreVertical size={18} color="#94a3b8" />
      </div>
      <div style={S.inputsRow}>
        {[
          { label:'Promotores', Icon:Smile, val:prom, set:setProm, color:'#16a34a', bg:'#f0fdf4', border:'#86efac' },
          { label:'Neutros',    Icon:Meh,   val:neut, set:setNeut, color:'#d97706', bg:'#fffbeb', border:'#fcd34d' },
          { label:'Detractores',Icon:Frown, val:det,  set:setDet,  color:'#dc2626', bg:'#fef2f2', border:'#fca5a5' },
        ].map(({ label, Icon, val, set, color, bg, border }) => (
          <div key={label} style={S.inpGroup}>
            <Icon size={16} color={color} strokeWidth={2} />
            <span style={{ ...S.inpLbl, color }}>{label}</span>
            <NumInput value={val} onChange={set} color={color} bg={bg} border={border} />
          </div>
        ))}
      </div>
    </div>
  )
}

function GaugeCard({ title, sub, obj, nps, meta, promosPct, detsPct }) {
  const col = arcColor(nps, meta) || '#94a3b8'
  return (
    <div style={{ background:'#fff', borderRadius:14, padding:'12px 8px 10px', textAlign:'center', boxShadow:'0 1px 6px rgba(0,0,0,.07)', border:'1px solid #f1f5f9' }}>
      <div style={{ fontSize:11, fontWeight:600, color:'#334155', marginBottom:2, lineHeight:1.3 }}>{title}</div>
      <div style={{ fontSize:10, color:'#94a3b8', marginBottom:4 }}>{sub}</div>
      <Gauge nps={nps} meta={meta} size="small" promosPct={promosPct} detsPct={detsPct} showFaces={!!promosPct} />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:4, fontSize:10, color:'#64748b', marginTop:4 }}>
        <MapPin size={11} color="#94a3b8" strokeWidth={2} />
        <span>Objetivo: {obj}</span>
      </div>
    </div>
  )
}

export default function Agencia() {
  const [vp, setVp] = useState(0); const [vn, setVn] = useState(0); const [vd, setVd] = useState(0)
  const [pp, setPp] = useState(0); const [pn, setPn] = useState(0); const [pd, setPd] = useState(0)

  const vt = vp + vd + vn, pt = pp + pd + pn
  const npsV = calcNPS(vp, vd, vn)
  const npsP = calcNPS(pp, pd, pn)
  const npsAG = npsV !== null && npsP !== null ? +((npsV + npsP) / 2).toFixed(1) : npsV ?? npsP
  const hasDatos = vt > 0 || pt > 0

  const btype = bannerType(npsAG, MAG)
  const BIcon = btype === 'ok' ? CheckCircle : btype === 'warn' ? AlertTriangle : XCircle
  const bGrad = { ok:'linear-gradient(135deg,#16a34a,#22c55e)', warn:'linear-gradient(135deg,#d97706,#f59e0b)', crit:'linear-gradient(135deg,#dc2626,#ef4444)' }
  const bShadow = { ok:'0 3px 12px rgba(22,163,74,.25)', warn:'0 3px 12px rgba(217,119,6,.25)', crit:'0 3px 12px rgba(220,38,38,.25)' }
  const bTitle = npsAG !== null && npsAG >= MAG ? '✓ Agencia en meta'
    : `Foco en ${npsV !== null && npsP !== null ? (npsV < npsP ? 'Ventanilla' : 'Plataforma') : (npsV !== null ? 'Ventanilla' : 'Plataforma')} — canal más bajo`
  const bBody = npsAG !== null && npsAG >= MAG
    ? `NPS ${npsAG} — V: ${npsV ?? '—'} · P: ${npsP ?? '—'}. Mantén el nivel.`
    : `NPS Agencia ${npsAG ?? '—'}. V: ${npsV ?? '—'} (meta ${MV}) · P: ${npsP ?? '—'} (meta ${MP}).`

  const rows = [1, 5, 10, 15, 20]

  return (
    <div>
      {/* Fórmula */}
      <div style={{ background:'#e8eef8', border:'1px solid #c5d4f0', borderRadius:10, padding:'10px 14px', fontSize:12, color:'#1a3fa8', marginBottom:14 }}>
        NPS Agencia = (NPS Ventanilla + NPS Plataforma) ÷ 2 &nbsp;·&nbsp; Peso <strong>50% / 50%</strong>
      </div>

      <InputCard title="NPS Ventanilla PMO" sub="Mes Actual: NPS · Objetivo 80.0"
        prom={vp} neut={vn} det={vd} setProm={setVp} setNeut={setVn} setDet={setVd} />
      <InputCard title="NPS Plataforma PMO" sub="Mes Actual: NPS · Objetivo 82.0"
        prom={pp} neut={pn} det={pd} setProm={setPp} setNeut={setPn} setDet={setPd} />

      {/* Etiqueta */}
      <div style={{ fontSize:11, fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'.06em', margin:'16px 0 8px' }}>
        Resultados de la campaña actual
      </div>

      {/* 3 Gauges */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:12 }}>
        <GaugeCard title="NPS Agencia PMO"   sub="Mes Actual: NPS Agencias" obj="81.0" nps={npsAG} meta={MAG} />
        <GaugeCard title="NPS Ventanilla PMO" sub="Mes Actual: NPS" obj="80.0" nps={npsV} meta={MV}
          promosPct={vt > 0 ? calcPct(vp,vt)+'%('+vp+')' : null}
          detsPct={vt > 0 ? calcPct(vd,vt)+'%('+vd+')' : null} />
        <GaugeCard title="NPS Plataforma PMO" sub="Mes Actual: NPS" obj="82.0" nps={npsP} meta={MP}
          promosPct={pt > 0 ? calcPct(pp,pt)+'%('+pp+')' : null}
          detsPct={pt > 0 ? calcPct(pd,pt)+'%('+pd+')' : null} />
      </div>

      <div style={{ background:'#fff', borderRadius:10, padding:'10px 14px', border:'1px solid #f1f5f9', marginBottom:12, fontSize:11, color:'#94a3b8' }}>
        Los resultados son índices, no porcentajes.
      </div>

      {/* Banner */}
      {hasDatos && (
        <div style={{ background:bGrad[btype], boxShadow:bShadow[btype], borderRadius:12, padding:'13px 15px', marginBottom:12, display:'flex', gap:11, alignItems:'flex-start' }}>
          <div style={{ background:'rgba(255,255,255,.2)', borderRadius:8, padding:6, flexShrink:0 }}>
            <BIcon size={18} color="#fff" strokeWidth={2} />
          </div>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:'#fff', marginBottom:3 }}>{bTitle}</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,.9)', lineHeight:1.6 }}>{bBody}</div>
          </div>
        </div>
      )}

      {/* Proyección */}
      {hasDatos && (
        <div style={S.card}>
          <div style={{ fontSize:13, fontWeight:600, color:'#334155', marginBottom:2 }}>¿Cuánto sube si ingresan más promotores?</div>
          <div style={{ fontSize:11, color:'#94a3b8', marginBottom:12 }}>Proyección NPS Agencia — encuestas al canal más bajo</div>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>{['Escenario','NPS Vent.','NPS Plat.','NPS Agencia'].map(h => (
                <th key={h} style={{ fontSize:10, fontWeight:700, color:'#94a3b8', textAlign:h==='Escenario'?'left':'center', padding:6, background:'#f8fafc', borderBottom:'1px solid #f1f5f9' }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {rows.map(ex => {
                let nvV = npsV, nvP = npsP
                if (npsV === null || (npsP !== null && npsV <= npsP)) nvV = calcNPS(vp+ex, vd, vn)
                else nvP = calcNPS(pp+ex, pd, pn)
                const nvAG = nvV !== null && nvP !== null ? +((nvV+nvP)/2).toFixed(1) : nvV ?? nvP
                const cls = chipCls(nvAG, MAG)
                return (
                  <tr key={ex}>
                    <td style={{ padding:'8px 6px', fontSize:11, fontWeight:600, color:'#475569', borderBottom:'.5px solid #f1f5f9' }}>+{ex} al canal bajo</td>
                    <td style={{ padding:'8px 6px', fontSize:12, fontWeight:600, textAlign:'center', color:arcColor(nvV,MV)||'#94a3b8', borderBottom:'.5px solid #f1f5f9' }}>{nvV ?? '—'}</td>
                    <td style={{ padding:'8px 6px', fontSize:12, fontWeight:600, textAlign:'center', color:arcColor(nvP,MP)||'#94a3b8', borderBottom:'.5px solid #f1f5f9' }}>{nvP ?? '—'}</td>
                    <td style={{ padding:'8px 6px', textAlign:'center', borderBottom:'.5px solid #f1f5f9' }}>
                      <span style={{ display:'inline-block', padding:'3px 10px', borderRadius:20, fontSize:12, fontWeight:700, ...CHIP_STYLES[cls] }}>
                        {nvAG ?? '—'}{nvAG !== null && nvAG >= MAG ? ' ✓' : ''}{nvAG !== null && nvAG >= MIAG ? ' 🌟' : ''}
                      </span>
                    </td>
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
