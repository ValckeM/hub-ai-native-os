import { useStore } from '../store'
import { fonts } from '../theme'

export function Projects() {
  const go = useStore((s) => s.go)
  const goProject = () => go('project')

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto', padding: '30px 38px 60px' }}>
      <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: '0 0 24px' }}>Projects</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '16px', maxWidth: '760px' }}>
        <div
          onClick={goProject}
          style={{
            background: '#fbf9f4',
            border: '1px solid #d9e2db',
            borderRadius: '14px',
            padding: '20px',
            cursor: 'pointer',
            boxShadow: '0 1px 2px rgba(40,34,24,.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '18px', margin: 0 }}>Vendor Selection — Q3</h2>
            <span style={{ fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '20px', padding: '3px 10px' }}>On track</span>
          </div>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#6b6257', margin: '0 0 14px' }}>
            Shortlist three vendors and brief the board. Decision due Tuesday.
          </p>
          <div style={{ display: 'flex', gap: '18px', fontSize: '12px', color: '#a59a86', borderTop: '1px solid #efe9dd', paddingTop: '12px' }}>
            <span>7 tasks</span>
            <span>4 notes</span>
            <span>2 agents</span>
            <span>3 people</span>
          </div>
        </div>
        <div
          style={{
            background: '#fbf9f4',
            border: '1px solid #e7e0d3',
            borderRadius: '14px',
            padding: '20px',
            boxShadow: '0 1px 2px rgba(40,34,24,.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '18px', margin: 0 }}>Team Offsite</h2>
            <span style={{ fontSize: '11px', color: '#8a8170', background: '#efe9dd', borderRadius: '20px', padding: '3px 10px' }}>Planning</span>
          </div>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#6b6257', margin: '0 0 14px' }}>
            Logistics and agenda for the Q3 team offsite.
          </p>
          <div style={{ display: 'flex', gap: '18px', fontSize: '12px', color: '#a59a86', borderTop: '1px solid #efe9dd', paddingTop: '12px' }}>
            <span>3 tasks</span>
            <span>1 note</span>
            <span>1 person</span>
          </div>
        </div>
      </div>
    </div>
  )
}
