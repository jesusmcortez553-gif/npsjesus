import { useState } from 'react'
import { User, Building2 } from 'lucide-react'
import Colaborador from './components/Colaborador'
import Agencia     from './components/Agencia'
import { getFecha } from './utils'

const TABS = [
  { id:'colaborador', label:'Colaborador', Icon:User      },
  { id:'agencia',     label:'Agencia',     Icon:Building2 },
]

export default function App() {
  const [tab, setTab] = useState('colaborador')

  return (
    <div style={{ maxWidth:500, margin:'0 auto', minHeight:'100vh', display:'flex', flexDirection:'column' }}>

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#1a3fa8,#2952c8)', padding:'14px 20px', display:'flex', alignItems:'center', gap:12, boxShadow:'0 2px 12px rgba(26,63,168,.3)', position:'sticky', top:0, zIndex:100 }}>
        <div style={{ background:'#f5a623', color:'#1a1a2e', fontSize:13, fontWeight:800, padding:'5px 10px', borderRadius:7, boxShadow:'0 2px 8px rgba(245,166,35,.4)' }}>
          ›BCP›
        </div>
        <div>
          <div style={{ color:'#fff', fontSize:15, fontWeight:700 }}>Calculadora NPS</div>
          <div style={{ color:'rgba(255,255,255,.6)', fontSize:11, marginTop:1 }}>Agencias PMO · {getFecha()}</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background:'#fff', borderBottom:'1.5px solid #e2e8f0', padding:'0 16px', display:'flex' }}>
        {TABS.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button key={id} onClick={() => setTab(id)}
              style={{ padding:'11px 14px', fontSize:13, fontWeight: active ? 600 : 500,
                color: active ? '#1a3fa8' : '#94a3b8',
                border:'none', background:'transparent', cursor:'pointer',
                borderBottom: active ? '3px solid #f5a623' : '3px solid transparent',
                marginBottom:-1.5, display:'flex', alignItems:'center', gap:6,
                fontFamily:'Inter,sans-serif', transition:'all .15s' }}>
              <Icon size={15} strokeWidth={active ? 2.5 : 1.8} />
              {label}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div style={{ flex:1, padding:'14px 14px 40px', overflowY:'auto' }}>
        {tab === 'colaborador' ? <Colaborador /> : <Agencia />}
      </div>
    </div>
  )
}
