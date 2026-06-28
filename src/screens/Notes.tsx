import { useStore } from '../store'
import { fonts } from '../theme'

export function Notes() {
  const go = useStore((s) => s.go)
  const openCapture = useStore((s) => s.openCapture)
  const openPanel = useStore((s) => s.openPanel)
  const extractTasks = useStore((s) => s.extractTasks)
  const toggleNotesFolders = useStore((s) => s.toggleNotesFolders)
  const toggleNotesList = useStore((s) => s.toggleNotesList)
  const notesFoldersOpen = useStore((s) => s.notesFoldersOpen)
  const notesListOpen = useStore((s) => s.notesListOpen)
  const newNote = useStore((s) => s.newNote)
  const noteExtracted = useStore((s) => s.noteExtracted)

  const nfDisp = notesFoldersOpen ? 'flex' : 'none'
  const nfRail = notesFoldersOpen ? 'none' : 'flex'
  const nlDisp = notesListOpen ? 'flex' : 'none'
  const nlRail = notesListOpen ? 'none' : 'flex'

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {/* folders rail (collapsed) */}
      <div style={{ display: nfRail, width: '38px', flexShrink: 0, borderRight: '1px solid #ece5d8', flexDirection: 'column', alignItems: 'center', paddingTop: '18px', gap: '10px' }}>
        <button onClick={toggleNotesFolders} title="Show folders" style={{ border: '1px solid #e0d8c8', background: '#fbf9f4', color: '#7a715f', width: '26px', height: '26px', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' }}>»</button>
        <span style={{ writingMode: 'vertical-rl', fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.08em', color: '#b3a892' }}>FOLDERS</span>
      </div>

      {/* folders */}
      <div className="scroll" style={{ display: nfDisp, flexDirection: 'column', width: '208px', flexShrink: 0, borderRight: '1px solid #ece5d8', overflow: 'auto', padding: '22px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px 8px' }}>
          <span style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.07em', color: '#b3a892' }}>LIBRARY</span>
          <button onClick={toggleNotesFolders} title="Collapse" style={{ border: 'none', background: 'transparent', color: '#b3a892', cursor: 'pointer', fontSize: '13px', lineHeight: 1 }}>«</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 9px', borderRadius: '8px', background: '#f3efe6', fontSize: '13.5px', fontWeight: 500 }}>
          <span>📥 Inbox</span>
          <span style={{ fontSize: '11px', color: '#fff', background: '#b07a4a', borderRadius: '9px', padding: '0 6px' }}>2</span>
        </div>
        <div style={{ padding: '7px 9px', fontSize: '13.5px', color: '#5a5346' }}>⭐ Starred</div>
        <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.07em', color: '#b3a892', padding: '16px 8px 8px' }}>FOLDERS</div>
        <div style={{ padding: '7px 9px', borderRadius: '8px', background: '#e3ddcf', fontSize: '13.5px', fontWeight: 500 }}>📁 Vendor Selection</div>
        <div style={{ padding: '7px 9px 7px 22px', fontSize: '13px', color: '#5a5346' }}>Meetings</div>
        <div style={{ padding: '7px 9px 7px 22px', fontSize: '13px', color: '#5a5346' }}>Research</div>
        <div style={{ padding: '7px 9px', fontSize: '13.5px', color: '#5a5346' }}>📁 Personal</div>
        <div style={{ padding: '7px 9px', fontSize: '13.5px', color: '#5a5346' }}>📁 Board &amp; ops</div>
        <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.07em', color: '#b3a892', padding: '16px 8px 8px' }}>TAGS</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', padding: '0 8px' }}>
          <span style={{ fontSize: '11.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>#vendor</span>
          <span style={{ fontSize: '11.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>#meeting</span>
          <span style={{ fontSize: '11.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>#q3</span>
        </div>
      </div>

      {/* note list rail (collapsed) */}
      <div style={{ display: nlRail, width: '38px', flexShrink: 0, borderRight: '1px solid #ece5d8', flexDirection: 'column', alignItems: 'center', paddingTop: '18px', gap: '10px' }}>
        <button onClick={toggleNotesList} title="Show note list" style={{ border: '1px solid #e0d8c8', background: '#fbf9f4', color: '#7a715f', width: '26px', height: '26px', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' }}>»</button>
        <span style={{ writingMode: 'vertical-rl', fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.08em', color: '#b3a892' }}>NOTES</span>
      </div>

      {/* note list */}
      <div className="scroll" style={{ display: nlDisp, flexDirection: 'column', width: '264px', flexShrink: 0, borderRight: '1px solid #ece5d8', overflow: 'auto' }}>
        <div style={{ padding: '20px 18px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>Vendor Selection</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <span style={{ fontSize: '12px', color: '#a59a86' }}>4 notes</span>
            <button onClick={toggleNotesList} title="Collapse" style={{ border: 'none', background: 'transparent', color: '#b3a892', cursor: 'pointer', fontSize: '13px', lineHeight: 1 }}>«</button>
          </span>
        </div>
        <button onClick={openCapture} style={{ margin: '2px 14px 8px', border: '1px dashed #d3c9b6', background: '#fbf9f4', color: '#5b7a6b', fontFamily: 'inherit', fontSize: '13px', fontWeight: 500, padding: '9px', borderRadius: '9px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px' }}>
          <span style={{ fontSize: '15px', lineHeight: 1 }}>+</span>New note
        </button>
        <div style={{ padding: '13px 18px', borderTop: '1px solid #efe9dd', background: '#f3efe6', borderLeft: '2px solid #5b7a6b' }}>
          <div style={{ fontSize: '14px', fontWeight: 600 }}>Meeting — Sarah Vermeer</div>
          <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '3px', lineHeight: 1.5 }}>Decisions, owners, and next steps from the 28 Jun sync…</div>
          <div style={{ fontSize: '11px', color: '#a59a86', marginTop: '6px' }}>28 Jun · Sarah Vermeer</div>
        </div>
        <div style={{ padding: '13px 18px', borderTop: '1px solid #efe9dd' }}>
          <div style={{ fontSize: '14px', fontWeight: 500 }}>Vendor scorecard criteria</div>
          <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '3px', lineHeight: 1.5 }}>Weighted model: security 40%, price 30%…</div>
          <div style={{ fontSize: '11px', color: '#a59a86', marginTop: '6px' }}>28 Jun · from Pocket</div>
        </div>
        <div style={{ padding: '13px 18px', borderTop: '1px solid #efe9dd' }}>
          <div style={{ fontSize: '14px', fontWeight: 500 }}>SaaS vendor benchmarks 2025</div>
          <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '3px', lineHeight: 1.5 }}>Clipped — pricing tables and SLAs…</div>
          <div style={{ fontSize: '11px', color: '#a59a86', marginTop: '6px' }}>27 Jun · web clip</div>
        </div>
        <div style={{ padding: '13px 18px', borderTop: '1px solid #efe9dd', borderBottom: '1px solid #efe9dd' }}>
          <div style={{ fontSize: '14px', fontWeight: 500 }}>Q3 board update — outline</div>
          <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '3px', lineHeight: 1.5 }}>Narrative + the three asks…</div>
          <div style={{ fontSize: '11px', color: '#a59a86', marginTop: '6px' }}>26 Jun</div>
        </div>
      </div>

      {/* editor */}
      <div className="scroll" style={{ flex: 1, overflow: 'auto' }}>
        {/* AI action bar */}
        <div style={{ position: 'sticky', top: 0, background: 'rgba(250,247,241,.86)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #ece5d8', padding: '11px 38px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 5 }}>
          <span style={{ fontFamily: fonts.mono, fontSize: '11px', color: '#a59a86' }}>Aa</span>
          <span style={{ width: '1px', height: '18px', background: '#e0d8c8', margin: '0 4px' }} />
          <span style={{ fontSize: '13px', color: '#5a5346', cursor: 'pointer', padding: '5px 10px', borderRadius: '8px', background: '#f3efe6' }}>✦ Beautify</span>
          <span style={{ fontSize: '13px', color: '#5a5346', cursor: 'pointer', padding: '5px 10px' }}>Summarize</span>
          <button onClick={extractTasks} style={{ fontFamily: 'inherit', fontSize: '13px', color: '#fff', cursor: 'pointer', padding: '6px 12px', border: 'none', borderRadius: '8px', background: '#5b7a6b', fontWeight: 500 }}>⚑ Extract Tasks</button>
          <span style={{ fontSize: '13px', color: '#5a5346', cursor: 'pointer', padding: '5px 10px' }}>Find related</span>
          <button onClick={() => openPanel('note')} style={{ marginLeft: 'auto', border: '1px solid #e0d8c8', background: '#fbf9f4', color: '#7a715f', fontFamily: 'inherit', fontSize: '12.5px', padding: '6px 11px', borderRadius: '8px', cursor: 'pointer' }}>Details</button>
          <span style={{ fontSize: '13px', color: '#5b7a6b', cursor: 'pointer', padding: '5px 10px' }}>Ask AI</span>
        </div>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '34px 38px 80px' }}>
          {newNote && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', background: '#eef2ec', border: '1px solid #cfe0d6', borderRadius: '10px', padding: '9px 13px', marginBottom: '22px', fontSize: '13px', color: '#3a4d42' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' }}>✓</span>
              New note started from <strong style={{ fontWeight: 600 }}>&nbsp;Sarah Vermeer&nbsp;</strong> · pre-linked, dated today, Meeting template applied.
            </div>
          )}
          <div style={{ fontFamily: fonts.mono, fontSize: '12px', letterSpacing: '0.05em', color: '#a59a86', marginBottom: '10px' }}>28 JUNE 2026 · 10:00</div>
          <h1 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '34px', margin: '0 0 14px', lineHeight: 1.2 }}>Meeting — Sarah Vermeer</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '26px', paddingBottom: '22px', borderBottom: '1px solid #ece5d8' }}>
            <span onClick={() => go('person')} style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#c9b89a', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', color: '#4a4234' }}>SV</span>Sarah Vermeer
            </span>
            <span onClick={() => go('project')} style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px', cursor: 'pointer' }}>⊕ Vendor Selection — Q3</span>
            <span style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px' }}>#meeting</span>
          </div>

          <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#3a342c', margin: '0 0 22px', fontFamily: fonts.serif }}>
            Quarterly sync with Sarah to lock the vendor shortlist ahead of the board update. We aligned on finalists, agreed owners, and set the security review in motion.
          </p>

          <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '21px', margin: '30px 0 12px' }}>Decisions</h2>
          <div style={{ background: '#eef2ec', borderLeft: '3px solid #5b7a6b', borderRadius: '0 11px 11px 0', padding: '15px 18px', marginBottom: '22px' }}>
            <div style={{ display: 'flex', gap: '11px', fontSize: '14.5px', lineHeight: 1.6, color: '#3a4d42', marginBottom: '8px' }}><span>✦</span><span>Shortlist narrowed to <strong>three finalists</strong>: Northwind, Meridian, Atlas.</span></div>
            <div style={{ display: 'flex', gap: '11px', fontSize: '14.5px', lineHeight: 1.6, color: '#3a4d42' }}><span>✦</span><span>Decision deadline: <strong>Tuesday</strong>, ahead of the board on the 9th.</span></div>
          </div>

          <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '21px', margin: '30px 0 12px' }}>Finalist comparison</h2>
          <div style={{ border: '1px solid #e7e0d3', borderRadius: '11px', overflow: 'hidden', marginBottom: '24px', fontSize: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', background: '#f3efe6', fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.04em', color: '#7a715f' }}>
              <div style={{ padding: '10px 14px' }}>VENDOR</div><div style={{ padding: '10px 14px' }}>SECURITY</div><div style={{ padding: '10px 14px' }}>PRICE</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', borderTop: '1px solid #ece5d8' }}>
              <div style={{ padding: '10px 14px' }}>Northwind</div><div style={{ padding: '10px 14px', color: '#6b6257' }}>Good</div><div style={{ padding: '10px 14px', color: '#5b7a6b' }}>$ Lowest</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', borderTop: '1px solid #ece5d8', background: '#fbfaf6' }}>
              <div style={{ padding: '10px 14px' }}>Meridian</div><div style={{ padding: '10px 14px', color: '#5b7a6b' }}>Strongest</div><div style={{ padding: '10px 14px', color: '#6b6257' }}>$$ Mid</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', borderTop: '1px solid #ece5d8' }}>
              <div style={{ padding: '10px 14px' }}>Atlas</div><div style={{ padding: '10px 14px', color: '#6b6257' }}>Good</div><div style={{ padding: '10px 14px', color: '#b06245' }}>$$$ High</div>
            </div>
          </div>

          <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '21px', margin: '30px 0 12px' }}>Next steps</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', fontSize: '15px', padding: '7px 0' }}><span style={{ width: '18px', height: '18px', borderRadius: '5px', border: '1.5px solid #d9cfbb', flexShrink: 0 }} />Send vendor shortlist to Sarah <span style={{ fontSize: '11px', color: '#a59a86', marginLeft: '4px' }}>— due Tue</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', fontSize: '15px', padding: '7px 0' }}><span style={{ width: '18px', height: '18px', borderRadius: '5px', border: '1.5px solid #d9cfbb', flexShrink: 0 }} />Share security review timeline</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', fontSize: '15px', padding: '7px 0' }}><span style={{ width: '18px', height: '18px', borderRadius: '5px', border: '1.5px solid #d9cfbb', flexShrink: 0 }} />Loop in Procurement before the board update</div>

          <figure style={{ margin: '26px 0 0' }}>
            <div style={{ height: '170px', borderRadius: '12px', background: 'repeating-linear-gradient(135deg,#f0ebe0,#f0ebe0 12px,#ece6d8 12px,#ece6d8 24px)', border: '1px solid #e7e0d3', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#b3a892', fontSize: '13px' }}>⛰ Whiteboard photo — scoring matrix</div>
            <figcaption style={{ fontSize: '12px', color: '#a59a86', marginTop: '7px' }}>Captured during the session · tap to expand</figcaption>
          </figure>

          {noteExtracted && (
            <div style={{ marginTop: '28px', background: '#fbf9f4', border: '1px solid #cfe0d6', borderRadius: '14px', padding: '18px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '12px' }}>
                <span style={{ width: '22px', height: '22px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>⚑</span>
                <span style={{ fontSize: '14.5px', fontWeight: 600 }}>3 tasks created</span>
                <span style={{ fontFamily: fonts.mono, fontSize: '10px', color: '#a59a86', marginLeft: 'auto' }}>EXTRACTED FROM THIS NOTE</span>
              </div>
              <div style={{ fontSize: '14px', color: '#4a4434', padding: '6px 0', borderTop: '1px solid #efe9dd' }}>→ Send vendor shortlist to Sarah <span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 8px', marginLeft: '6px' }}>Due Tue · Sarah</span></div>
              <div style={{ fontSize: '14px', color: '#4a4434', padding: '6px 0', borderTop: '1px solid #efe9dd' }}>→ Share security review timeline</div>
              <div style={{ fontSize: '14px', color: '#4a4434', padding: '6px 0 12px', borderTop: '1px solid #efe9dd' }}>→ Loop in Procurement before board</div>
              <button onClick={() => go('tasks')} style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13px', fontWeight: 500, padding: '8px 15px', borderRadius: '9px', cursor: 'pointer' }}>View in Tasks →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
