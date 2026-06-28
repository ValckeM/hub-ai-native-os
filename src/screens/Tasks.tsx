import { useStore } from '../store'
import { fonts } from '../theme'

export function Tasks() {
  const go = useStore((s) => s.go)
  const openPanel = useStore((s) => s.openPanel)
  const openTaskComposer = useStore((s) => s.openTaskComposer)
  const setTaskView = useStore((s) => s.setTaskView)
  const taskView = useStore((s) => s.taskView)
  const noteExtracted = useStore((s) => s.noteExtracted)

  const isBoard = taskView === 'board'
  const isToday = taskView === 'today'
  const tabBoardBg = isBoard ? '#fbf9f4' : 'transparent'
  const tabBoardC = isBoard ? '#2b2922' : '#6b6257'
  const tabTodayBg = isToday ? '#fbf9f4' : 'transparent'
  const tabTodayC = isToday ? '#2b2922' : '#6b6257'
  const triageCount = noteExtracted ? 3 : 1

  const colHead = (label: string, count: number | string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
      <span style={{ fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#7a715f' }}>{label}</span>
      <span style={{ fontSize: '11px', color: '#a59a86' }}>{count}</span>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '24px 34px 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: 0 }}>Tasks</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={openTaskComposer} style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13px', fontWeight: 500, padding: '8px 14px', borderRadius: '9px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '15px', lineHeight: 1 }}>+</span>New task
            </button>
            <div style={{ display: 'flex', gap: '2px', background: '#f3efe6', border: '1px solid #e7e0d3', borderRadius: '10px', padding: '3px' }}>
              <span onClick={() => setTaskView('board')} style={{ fontSize: '12.5px', padding: '5px 12px', borderRadius: '7px', cursor: 'pointer', background: tabBoardBg, color: tabBoardC }}>Board</span>
              <span onClick={() => setTaskView('today')} style={{ fontSize: '12.5px', padding: '5px 12px', borderRadius: '7px', cursor: 'pointer', background: tabTodayBg, color: tabTodayC }}>Today</span>
              <span style={{ fontSize: '12.5px', padding: '5px 12px', borderRadius: '7px', cursor: 'pointer', color: '#9a8f7b' }}>By Project</span>
              <span style={{ fontSize: '12.5px', padding: '5px 12px', borderRadius: '7px', cursor: 'pointer', color: '#9a8f7b' }}>By Person</span>
              <span style={{ fontSize: '12.5px', padding: '5px 12px', borderRadius: '7px', cursor: 'pointer', color: '#9a8f7b' }}>By Agent</span>
            </div>
          </div>
        </div>
      </div>

      {isBoard && (
        <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '4px 34px 34px' }}>
          <div style={{ display: 'flex', gap: '18px', minWidth: 'max-content' }}>
            {/* Triage */}
            <div style={{ width: '266px', flexShrink: 0 }}>
              {colHead('Triage', triageCount)}
              {noteExtracted && (
                <>
                  <div style={{ background: '#fbf9f4', border: '1px solid #cfe0d6', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', boxShadow: '0 1px 2px rgba(40,34,24,.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '7px' }}><span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c0573f' }} /><span style={{ fontFamily: fonts.mono, fontSize: '9px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '5px', padding: '1px 6px' }}>NEW · FROM NOTE</span></div>
                    <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Send vendor shortlist to Sarah</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '9px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span><span style={{ fontSize: '11px', color: '#a59a86' }}>Tue</span><div style={{ marginLeft: 'auto', width: '21px', height: '21px', borderRadius: '50%', background: '#c9b89a', fontSize: '8px', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>SV</div></div>
                  </div>
                  <div style={{ background: '#fbf9f4', border: '1px solid #cfe0d6', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', boxShadow: '0 1px 2px rgba(40,34,24,.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '7px' }}><span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#cc9a3f' }} /><span style={{ fontFamily: fonts.mono, fontSize: '9px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '5px', padding: '1px 6px' }}>NEW · FROM NOTE</span></div>
                    <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Loop in Procurement before board</div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '9px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span></div>
                  </div>
                </>
              )}
              <div onClick={openTaskComposer} style={{ background: '#fbf9f4', border: '1px solid #e7e0d3', borderRadius: '11px', padding: '13px 14px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Review SaaS benchmark clip</div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '9px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span></div>
              </div>
              <div onClick={openTaskComposer} style={{ marginTop: '8px', border: '1px dashed #d3c9b6', borderRadius: '11px', padding: '9px', textAlign: 'center', color: '#a08f72', fontSize: '12.5px', cursor: 'pointer' }}>+ Add task</div>
            </div>

            {/* To do */}
            <div style={{ width: '266px', flexShrink: 0 }}>
              {colHead('To do', 3)}
              <div onClick={() => openPanel('task')} style={{ background: '#fbf9f4', border: '1px solid #e7e0d3', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '7px' }}><span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c0573f' }} /></div>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Prep Q3 board update</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '9px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span><span style={{ fontSize: '11px', color: '#a59a86' }}>Today</span><div style={{ marginLeft: 'auto', width: '21px', height: '21px', borderRadius: '50%', background: '#c9b89a', fontSize: '8px', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>M</div></div>
              </div>
              <div style={{ background: '#fbf9f4', border: '1px solid #e7e0d3', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Book flights for offsite</div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '9px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Personal</span></div>
              </div>
              <div style={{ background: '#fbf9f4', border: '1px solid #e7e0d3', borderRadius: '11px', padding: '13px 14px', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Draft offsite agenda</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '9px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Team</span><div style={{ marginLeft: 'auto', width: '21px', height: '21px', borderRadius: '50%', background: '#c9b89a', fontSize: '8px', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>LJ</div></div>
              </div>
              <div onClick={openTaskComposer} style={{ marginTop: '8px', border: '1px dashed #d3c9b6', borderRadius: '11px', padding: '9px', textAlign: 'center', color: '#a08f72', fontSize: '12.5px', cursor: 'pointer' }}>+ Add task</div>
            </div>

            {/* Agent working */}
            <div style={{ width: '266px', flexShrink: 0 }}>
              {colHead('Agent working', 2)}
              <div onClick={() => go('agentrun')} style={{ background: '#f3efe6', border: '1px solid #d9e2db', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Compare vendor pricing</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#e7e0d3', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span><div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1.6s ease-in-out infinite' }} /><div style={{ width: '21px', height: '21px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>◆</div></div></div>
                <div style={{ height: '4px', borderRadius: '3px', background: '#e2dccd', marginTop: '11px', overflow: 'hidden' }}><div style={{ height: '100%', background: '#5b7a6b', borderRadius: '3px', animation: 'barGrow 2.4s ease-in-out infinite alternate' }} /></div>
              </div>
              <div onClick={() => go('agentrun')} style={{ background: '#f3efe6', border: '1px solid #d9e2db', borderRadius: '11px', padding: '13px 14px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Summarize 4 benchmark reports</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}><div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1.6s ease-in-out infinite' }} /><div style={{ width: '21px', height: '21px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>◆</div></div></div>
              </div>
            </div>

            {/* Ready for review */}
            <div style={{ width: '266px', flexShrink: 0 }}>
              {colHead('Ready for review', 2)}
              <div onClick={() => go('needsyou')} style={{ background: '#fbf9f4', border: '1px solid #cfe0d6', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}><span style={{ fontFamily: fonts.mono, fontSize: '9px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '5px', padding: '1px 6px' }}>✓ REVIEW</span></div>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Draft vendor recommendation memo</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span><div style={{ marginLeft: 'auto', width: '21px', height: '21px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>◆</div></div>
              </div>
              <div onClick={() => go('needsyou')} style={{ background: '#fbf9f4', border: '1px solid #cfe0d6', borderRadius: '11px', padding: '13px 14px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(40,34,24,.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}><span style={{ fontFamily: fonts.mono, fontSize: '9px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '5px', padding: '1px 6px' }}>✓ REVIEW</span></div>
                <div style={{ fontSize: '14px', lineHeight: 1.4 }}>Reply to Tom about timeline</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}><div style={{ marginLeft: 'auto', width: '21px', height: '21px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>◆</div></div>
              </div>
            </div>

            {/* Done */}
            <div style={{ width: '266px', flexShrink: 0 }}>
              {colHead('Done', 2)}
              <div style={{ background: '#f7f4ee', border: '1px solid #ece5d8', borderRadius: '11px', padding: '13px 14px', marginBottom: '10px', opacity: 0.72 }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4, color: '#7a715f', textDecoration: 'line-through' }}>Schedule vendor sync with Sarah</div>
              </div>
              <div style={{ background: '#f7f4ee', border: '1px solid #ece5d8', borderRadius: '11px', padding: '13px 14px', opacity: 0.72 }}>
                <div style={{ fontSize: '14px', lineHeight: 1.4, color: '#7a715f', textDecoration: 'line-through' }}>Collect vendor longlist</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isToday && (
        <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '4px 34px 34px', maxWidth: '680px' }}>
          <div onClick={() => openPanel('task')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
            <span style={{ width: '18px', height: '18px', borderRadius: '5px', border: '1.5px solid #d9cfbb', flexShrink: 0 }} /><span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c0573f' }} /><span style={{ flex: 1, fontSize: '15px' }}>Send vendor shortlist to Sarah</span><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>Vendor Q3</span><span style={{ fontSize: '11px', color: '#a59a86' }}>Tue</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 3px', borderBottom: '1px solid #efe9dd' }}>
            <span style={{ width: '18px', height: '18px', borderRadius: '5px', border: '1.5px solid #d9cfbb', flexShrink: 0 }} /><span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c0573f' }} /><span style={{ flex: 1, fontSize: '15px' }}>Prep Q3 board update</span><span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>Vendor Q3</span><span style={{ fontSize: '11px', color: '#a59a86' }}>Today</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 3px', borderBottom: '1px solid #efe9dd' }}>
            <span style={{ width: '18px', height: '18px', borderRadius: '5px', border: '1.5px solid #d9cfbb', flexShrink: 0 }} /><span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#cc9a3f' }} /><span style={{ flex: 1, fontSize: '15px' }}>Reply to Tom about timeline</span><span style={{ fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '6px', padding: '2px 9px' }}>Ready · review</span>
          </div>
        </div>
      )}
    </div>
  )
}
