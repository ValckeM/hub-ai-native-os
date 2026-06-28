import { useStore } from '../store'
import { fonts } from '../theme'

export function Calendar() {
  const go = useStore((s) => s.go)
  const goNotes = () => go('notes')
  const goTasks = () => go('tasks')

  const dayHead: React.CSSProperties = { textAlign: 'center' }
  const headLabel: React.CSSProperties = { fontFamily: fonts.mono, fontSize: '11px', color: '#a59a86' }
  const column: React.CSSProperties = { minHeight: '340px', borderTop: '1px solid #ece5d8', paddingTop: '10px' }
  const event: React.CSSProperties = { background: '#f3efe6', borderRadius: '9px', padding: '9px 11px', fontSize: '12px' }

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto', padding: '28px 34px 50px' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '28px', margin: 0 }}>This week</h1>
        <span style={{ fontSize: '13.5px', color: '#a59a86' }}>23 – 29 June</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '12px' }}>
        <div style={dayHead}><div style={headLabel}>MON 23</div></div>
        <div style={dayHead}><div style={headLabel}>TUE 24</div></div>
        <div style={dayHead}><div style={headLabel}>WED 25</div></div>
        <div style={dayHead}><div style={headLabel}>THU 26</div></div>
        <div style={dayHead}>
          <div style={{ fontFamily: fonts.mono, fontSize: '11px', color: '#5b7a6b', fontWeight: 500 }}>SAT 28 · today</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '12px', marginTop: '12px', alignItems: 'start' }}>
        <div style={column}><div style={event}>09:00 Standup</div></div>
        <div style={column}><div style={{ ...event, marginBottom: '8px' }}>11:00 Vendor longlist</div></div>
        <div style={column} />
        <div style={column}><div style={event}>15:00 Security review</div></div>
        <div style={{ minHeight: '340px', borderTop: '2px solid #5b7a6b', paddingTop: '10px' }}>
          <div style={{ background: '#eef2ec', border: '1px solid #cfe0d6', borderRadius: '11px', padding: '11px 13px', marginBottom: '8px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#3a4d42' }}>10:00 · Sarah Vermeer</div>
            <div style={{ fontSize: '12px', color: '#5b7a6b', marginTop: '2px' }}>Vendor sync</div>
            <div style={{ marginTop: '9px', paddingTop: '9px', borderTop: '1px solid #d3e2d9' }}>
              <div style={{ fontFamily: fonts.mono, fontSize: '9px', letterSpacing: '0.05em', color: '#7a9082', marginBottom: '5px' }}>
                PREP ATTACHED
              </div>
              <div onClick={goNotes} style={{ fontSize: '11.5px', color: '#46584c', cursor: 'pointer' }}>✎ Last note — 14 Jun</div>
              <div onClick={goTasks} style={{ fontSize: '11.5px', color: '#46584c', cursor: 'pointer', marginTop: '3px' }}>
                ⚑ 1 open task with Sarah
              </div>
            </div>
          </div>
          <div style={{ ...event, marginBottom: '8px' }}>13:30 Design review</div>
          <div style={event}>16:00 1:1 Lena</div>
          <div style={{ border: '1px dashed #d9cfbb', borderRadius: '9px', padding: '9px 11px', fontSize: '11.5px', color: '#a59a86', marginTop: '8px', textAlign: 'center' }}>
            drag a task here →
          </div>
        </div>
      </div>
    </div>
  )
}
