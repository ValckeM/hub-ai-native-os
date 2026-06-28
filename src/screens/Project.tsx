import { useStore } from '../store'
import { fonts } from '../theme'

export function Project() {
  const go = useStore((s) => s.go)
  const goProjects = () => go('projects')
  const goTasks = () => go('tasks')
  const openRun = () => go('agentrun')
  const goNeedsYou = () => go('needsyou')
  const goNotes = () => go('notes')
  const goPerson = () => go('person')

  const h2: React.CSSProperties = {
    fontFamily: fonts.serif,
    fontWeight: 600,
    fontSize: '18px',
    margin: '0 0 4px',
    borderBottom: '1px solid #e7e0d3',
    paddingBottom: '9px',
  }
  const h2b: React.CSSProperties = { ...h2, margin: '26px 0 4px' }
  const personAvatar: React.CSSProperties = {
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
  }

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto' }}>
      <div style={{ maxWidth: '880px', margin: '0 auto', padding: '30px 40px 70px' }}>
        <div onClick={goProjects} style={{ fontSize: '12.5px', color: '#a59a86', cursor: 'pointer', marginBottom: '16px' }}>
          ← Projects
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
          <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '28px', margin: 0 }}>Vendor Selection — Q3</h1>
          <span style={{ fontSize: '11.5px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '20px', padding: '4px 11px' }}>
            On track · due Tue
          </span>
        </div>
        <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#6b6257', margin: '8px 0 26px', maxWidth: '620px' }}>
          Narrow the vendor longlist to three finalists, get Matthias's call, and brief the board on the 9th. Researcher is
          comparing; Doc Reviewer is redlining the draft contract.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '30px' }}>
          <div>
            <h2 style={h2}>Open tasks</h2>
            <div onClick={goTasks} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c0573f' }} />
              <span style={{ flex: 1, fontSize: '14px' }}>Send vendor shortlist to Sarah</span>
              <span style={{ fontSize: '11px', color: '#a59a86' }}>Tue</span>
            </div>
            <div onClick={openRun} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5b7a6b' }} />
              <span style={{ flex: 1, fontSize: '14px' }}>Compare vendor pricing</span>
              <span style={{ fontSize: '11px', color: '#5b7a6b' }}>◆ agent</span>
            </div>
            <div onClick={goNeedsYou} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#cc9a3f' }} />
              <span style={{ flex: 1, fontSize: '14px' }}>Draft recommendation memo</span>
              <span style={{ fontSize: '11px', color: '#5b7a6b' }}>review</span>
            </div>
            <h2 style={h2b}>Recent notes</h2>
            <div onClick={goNotes} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
              <span style={{ color: '#a59a86' }}>✎</span>
              <span style={{ flex: 1, fontSize: '14px' }}>Meeting — Sarah Vermeer (28 Jun)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px' }}>
              <span style={{ color: '#a59a86' }}>✎</span>
              <span style={{ flex: 1, fontSize: '14px' }}>Vendor scorecard criteria</span>
            </div>
          </div>
          <div>
            <h2 style={h2}>Agents</h2>
            <div onClick={openRun} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
              <div style={{ width: '26px', height: '26px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>◆</div>
              <span style={{ flex: 1, fontSize: '14px' }}>Researcher</span>
              <span style={{ fontSize: '11px', color: '#5b7a6b' }}>running</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px' }}>
              <div style={{ width: '26px', height: '26px', borderRadius: '7px', background: '#c9b89a', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>◆</div>
              <span style={{ flex: 1, fontSize: '14px' }}>Doc Reviewer</span>
              <span style={{ fontSize: '11px', color: '#a59a86' }}>idle</span>
            </div>
            <h2 style={h2b}>People</h2>
            <div onClick={goPerson} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
              <div style={{ ...personAvatar, background: '#c9b89a', color: '#4a4234' }}>SV</div>
              <span style={{ flex: 1, fontSize: '14px' }}>Sarah Vermeer</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px', borderBottom: '1px solid #efe9dd' }}>
              <div style={{ ...personAvatar, background: '#b8a98f' }}>TD</div>
              <span style={{ flex: 1, fontSize: '14px' }}>Tom De Wilde</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px' }}>
              <div style={{ ...personAvatar, background: '#8fa994' }}>PN</div>
              <span style={{ flex: 1, fontSize: '14px' }}>Priya Nair</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
