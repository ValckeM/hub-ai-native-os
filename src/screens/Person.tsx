import { useStore } from '../store'
import { fonts } from '../theme'

export function Person() {
  const go = useStore((s) => s.go)
  const startNoteFromPerson = useStore((s) => s.startNoteFromPerson)
  const goPeople = () => go('people')
  const goNotes = () => go('notes')

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '30px 40px 70px' }}>
        <div onClick={goPeople} style={{ fontSize: '12.5px', color: '#a59a86', cursor: 'pointer', marginBottom: '18px' }}>
          ← People
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: '#c9b89a',
              color: '#4a4234',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 600,
            }}
          >
            SV
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '28px', margin: 0 }}>Sarah Vermeer</h1>
            <div style={{ fontSize: '13.5px', color: '#a59a86', marginTop: '2px' }}>
              VP Operations · last contact 2h ago · 7 notes · 4 open tasks
            </div>
          </div>
          <button
            onClick={startNoteFromPerson}
            style={{
              border: 'none',
              background: '#5b7a6b',
              color: '#fff',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: 500,
              padding: '11px 18px',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
            }}
          >
            <span style={{ fontSize: '15px' }}>✎</span>Start Note
          </button>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '24px',
            borderBottom: '1px solid #e7e0d3',
            margin: '22px 0 0',
            fontSize: '13.5px',
          }}
        >
          <span style={{ padding: '0 0 11px', borderBottom: '2px solid #5b7a6b', color: '#2b2922', fontWeight: 500 }}>Notes</span>
          <span style={{ padding: '0 0 11px', color: '#a59a86' }}>Tasks</span>
          <span style={{ padding: '0 0 11px', color: '#a59a86' }}>Meetings</span>
        </div>
        <div
          onClick={goNotes}
          style={{ display: 'flex', gap: '13px', padding: '15px 4px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
        >
          <span style={{ color: '#a59a86' }}>✎</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Meeting — Sarah Vermeer (28 Jun)</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86', marginTop: '2px' }}>Decisions, finalist comparison, next steps</div>
          </div>
          <span style={{ fontSize: '12px', color: '#a59a86' }}>today</span>
        </div>
        <div style={{ display: 'flex', gap: '13px', padding: '15px 4px', borderBottom: '1px solid #efe9dd' }}>
          <span style={{ color: '#a59a86' }}>✎</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Meeting — Sarah Vermeer (14 Jun)</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86', marginTop: '2px' }}>Kickoff &amp; scope for vendor selection</div>
          </div>
          <span style={{ fontSize: '12px', color: '#a59a86' }}>2w ago</span>
        </div>
        <div style={{ display: 'flex', gap: '13px', padding: '15px 4px' }}>
          <span style={{ color: '#a59a86' }}>⚑</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Send vendor shortlist to Sarah</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86', marginTop: '2px' }}>Open task · due Tuesday</div>
          </div>
          <span style={{ fontSize: '12px', color: '#c0573f' }}>due Tue</span>
        </div>
      </div>
    </div>
  )
}
