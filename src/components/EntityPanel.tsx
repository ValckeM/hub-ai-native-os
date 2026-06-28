import { useStore } from '../store'
import { fonts } from '../theme'

const mono: React.CSSProperties = {
  fontFamily: fonts.mono,
  fontSize: '10px',
  letterSpacing: '0.06em',
  color: '#b3a892',
}

export function EntityPanel() {
  const panel = useStore((s) => s.panel)
  const close = useStore((s) => s.closePanel)
  const go = useStore((s) => s.go)
  if (!panel) return null

  const kind = panel === 'task' ? 'Task detail' : 'Note detail'

  return (
    <>
      <div onClick={close} style={{ position: 'absolute', inset: 0, background: 'rgba(40,34,24,.16)', zIndex: 30 }} />
      <aside
        className="scroll"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '392px',
          background: '#faf7f1',
          borderLeft: '1px solid #e7e0d3',
          boxShadow: '-18px 0 50px -30px rgba(40,34,24,.5)',
          zIndex: 31,
          overflow: 'auto',
          animation: 'panelIn .18s ease',
        }}
      >
        <div style={{ padding: '18px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <span style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#a59a86' }}>
              {kind}
            </span>
            <button
              onClick={close}
              style={{ marginLeft: 'auto', border: '1px solid #e0d8c8', background: '#fbf9f4', color: '#8a8170', width: '28px', height: '28px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}
            >
              ✕
            </button>
          </div>

          {panel === 'task' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#c0573f' }} />
                <span style={{ fontSize: '12px', color: '#7a715f' }}>High priority · Due Tuesday</span>
              </div>
              <h3 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '22px', margin: '0 0 14px', lineHeight: 1.25 }}>
                Send vendor shortlist to Sarah
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '16px' }}>
                <span style={{ fontSize: '12px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 10px' }}>⊕ Vendor Q3</span>
                <span style={{ fontSize: '12px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#c9b89a', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', color: '#4a4234' }}>
                    SV
                  </span>
                  Sarah Vermeer
                </span>
              </div>
              <div style={{ fontSize: '12px', color: '#7a715f', background: '#eef2ec', borderRadius: '9px', padding: '9px 12px', marginBottom: '16px' }}>
                ⏳ Waiting on you · Sarah is expecting this before your 10:00.
              </div>
              <div style={{ ...mono, marginBottom: '6px' }}>DESCRIPTION</div>
              <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#4a4434', margin: '0 0 18px' }}>
                Pull the three vendors Researcher shortlisted into a one-pager and send ahead of the sync so Sarah can review.
              </p>
              <div style={{ ...mono, marginBottom: '8px' }}>SUBTASKS</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', padding: '6px 0' }}>
                <span style={{ width: '16px', height: '16px', borderRadius: '5px', background: '#5b7a6b', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
                  ✓
                </span>
                <span style={{ color: '#a59a86', textDecoration: 'line-through' }}>Confirm shortlist with Researcher</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', padding: '6px 0' }}>
                <span style={{ width: '16px', height: '16px', borderRadius: '5px', border: '1.5px solid #d9cfbb' }} />
                Format one-pager
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', padding: '6px 0 16px' }}>
                <span style={{ width: '16px', height: '16px', borderRadius: '5px', border: '1.5px solid #d9cfbb' }} />
                Send to Sarah
              </div>
              <div style={{ ...mono, marginBottom: '6px' }}>SOURCE</div>
              <div
                onClick={() => go('notes')}
                style={{ display: 'flex', alignItems: 'center', gap: '9px', fontSize: '13px', color: '#5b7a6b', background: '#fbf9f4', border: '1px solid #ece5d8', borderRadius: '9px', padding: '9px 12px', cursor: 'pointer' }}
              >
                ↳ From Meeting — Sarah Vermeer (28 Jun)
              </div>
            </div>
          )}

          {panel === 'note' && (
            <div>
              <h3 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '22px', margin: '0 0 14px', lineHeight: 1.25 }}>
                Meeting — Sarah Vermeer
              </h3>
              <div style={{ ...mono, marginBottom: '8px' }}>LINKED</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '18px' }}>
                <span style={{ fontSize: '12px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 10px' }}>○ Sarah Vermeer</span>
                <span style={{ fontSize: '12px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 10px' }}>⊕ Vendor Q3</span>
              </div>
              <div style={{ ...mono, marginBottom: '8px' }}>SPAWNED TASKS · 3</div>
              <div style={{ fontSize: '14px', padding: '6px 0', color: '#4a4434' }}>→ Send vendor shortlist to Sarah</div>
              <div style={{ fontSize: '14px', padding: '6px 0', color: '#4a4434' }}>→ Share security review timeline</div>
              <div style={{ fontSize: '14px', padding: '6px 0 16px', color: '#4a4434' }}>→ Loop in Procurement before board</div>
              <div style={{ ...mono, marginBottom: '8px' }}>VERSION HISTORY</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '7px 0', borderTop: '1px solid #efe9dd' }}>
                <span style={{ color: '#5b7a6b' }}>✦</span>
                <div style={{ flex: 1 }}>AI Beautify · 2h ago</div>
                <span style={{ fontSize: '12px', color: '#5b7a6b', cursor: 'pointer' }}>restore</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '7px 0 16px', borderTop: '1px solid #efe9dd' }}>
                <span style={{ color: '#a59a86' }}>✎</span>
                <div style={{ flex: 1 }}>Created · 3h ago</div>
              </div>
              <div style={{ ...mono, marginBottom: '6px' }}>SOURCE</div>
              <div style={{ fontSize: '13px', color: '#7a715f', background: '#fbf9f4', border: '1px solid #ece5d8', borderRadius: '9px', padding: '9px 12px' }}>
                📎 Captured from Pocket
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
