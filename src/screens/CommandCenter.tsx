import { useStore } from '../store'
import { fonts } from '../theme'

export function CommandCenter() {
  const go = useStore((s) => s.go)

  const goNeedsYou = () => go('needsyou')
  const goTasks = () => go('tasks')
  const goNotes = () => go('notes')
  const goAgents = () => go('agents')
  const goCalendar = () => go('calendar')
  const openRun = () => go('agentrun')
  const openOutbox = () => go('outbox')

  const sectionHead: React.CSSProperties = {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    borderBottom: '1px solid #e7e0d3',
    paddingBottom: '9px',
    marginBottom: '4px',
  }
  const h2: React.CSSProperties = {
    fontFamily: fonts.serif,
    fontWeight: 600,
    fontSize: '19px',
    margin: 0,
  }
  const linkMono: React.CSSProperties = {
    fontFamily: fonts.mono,
    fontSize: '11px',
    color: '#a59a86',
    cursor: 'pointer',
  }

  return (
    <div style={{ padding: '34px 40px 60px', maxWidth: '1180px' }}>
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: '12px',
          letterSpacing: '0.07em',
          textTransform: 'uppercase',
          color: '#a59a86',
          marginBottom: '7px',
        }}
      >
        Saturday · 28 June · 8:02
      </div>
      <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '36px', margin: '0 0 14px', color: '#2b2922' }}>
        Good morning, Matthias
      </h1>
      <p style={{ margin: '0 0 30px', fontSize: '15.5px', lineHeight: 1.68, color: '#6b6257', maxWidth: '680px' }}>
        While you slept, <span style={{ color: '#5b7a6b', fontWeight: 500 }}>Researcher</span> narrowed the vendor list to three and
        left one decision for you. Two drafts await your approval, and prep for your{' '}
        <span style={{ color: '#2b2922' }}>10:00 with Sarah</span> is ready.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '36px', alignItems: 'start' }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <section>
            <div style={sectionHead}>
              <h2 style={h2}>Needs you</h2>
              <span onClick={goNeedsYou} style={linkMono}>
                VIEW ALL →
              </span>
            </div>
            <div
              onClick={goNeedsYou}
              style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '13px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#b07a4a', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14.5px' }}>Researcher needs a decision — which vendor to prioritize?</div>
                <div style={{ fontSize: '12px', color: '#a59a86', marginTop: '3px' }}>Agent question · Researcher · 12m ago</div>
              </div>
              <span style={{ border: '1px solid #d9cfbb', background: '#fff', fontSize: '12px', color: '#5a5346', padding: '5px 12px', borderRadius: '8px' }}>
                Answer
              </span>
            </div>
            <div
              onClick={goNeedsYou}
              style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '13px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#5b7a6b', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14.5px' }}>Vendor recommendation memo ready for review</div>
                <div style={{ fontSize: '12px', color: '#a59a86', marginTop: '3px' }}>Review draft · Researcher · 1h ago</div>
              </div>
              <span style={{ border: '1px solid #d9cfbb', background: '#fff', fontSize: '12px', color: '#5a5346', padding: '5px 12px', borderRadius: '8px' }}>
                Review
              </span>
            </div>
            <div
              onClick={openOutbox}
              style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '13px 3px', cursor: 'pointer' }}
            >
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#8a8170', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14.5px' }}>6 drafted comments on Contract_v3.docx</div>
                <div style={{ fontSize: '12px', color: '#a59a86', marginTop: '3px' }}>Outbox approval · Doc Reviewer · 2h ago</div>
              </div>
              <span style={{ border: '1px solid #d9cfbb', background: '#fff', fontSize: '12px', color: '#5a5346', padding: '5px 12px', borderRadius: '8px' }}>
                Approve
              </span>
            </div>
          </section>

          <section>
            <div style={sectionHead}>
              <h2 style={h2}>Today's tasks</h2>
              <span onClick={goTasks} style={linkMono}>
                BOARD →
              </span>
            </div>
            <div
              onClick={goTasks}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#c0573f', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: '14.5px' }}>Send vendor shortlist to Sarah</span>
              <span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>Vendor Q3</span>
              <span style={{ fontSize: '11px', color: '#a59a86', width: '30px', textAlign: 'right' }}>Tue</span>
              <div style={{ width: '23px', height: '23px', borderRadius: '50%', background: '#c9b89a', fontSize: '9px', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                SV
              </div>
            </div>
            <div
              onClick={goTasks}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#cc9a3f', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: '14.5px' }}>Reply to Tom about timeline</span>
              <span style={{ fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '6px', padding: '2px 9px' }}>Ready · review</span>
              <span style={{ width: '30px' }} />
              <div title="Agent" style={{ width: '23px', height: '23px', borderRadius: '7px', background: '#5b7a6b', fontSize: '11px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ◆
              </div>
            </div>
            <div
              onClick={goTasks}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#9a9483', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: '14.5px' }}>Prep Q3 board update</span>
              <span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>Vendor Q3</span>
              <span style={{ fontSize: '11px', color: '#a59a86', width: '30px', textAlign: 'right' }}>Today</span>
              <div style={{ width: '23px' }} />
            </div>
            <div onClick={goTasks} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 3px', cursor: 'pointer' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#9a9483', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: '14.5px' }}>Book flights for offsite</span>
              <span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>Personal</span>
              <span style={{ width: '30px' }} />
              <div style={{ width: '23px' }} />
            </div>
          </section>

          <section>
            <div style={sectionHead}>
              <h2 style={h2}>Inbox to file</h2>
              <span style={{ fontFamily: fonts.mono, fontSize: '11px', color: '#a59a86' }}>2</span>
            </div>
            <div
              onClick={goNotes}
              style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '12px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ fontSize: '15px' }}>🎙</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14.5px' }}>Voice memo — “idea for vendor scorecard”</div>
                <div style={{ fontSize: '12px', color: '#a59a86', marginTop: '2px' }}>Pocket · 2 min · transcribed · Note Filer suggests 3 tasks</div>
              </div>
              <span style={{ border: '1px solid #d9cfbb', background: '#fff', fontSize: '12px', color: '#5a5346', padding: '5px 12px', borderRadius: '8px' }}>
                File
              </span>
            </div>
            <div onClick={goNotes} style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '12px 3px', cursor: 'pointer' }}>
              <span style={{ fontSize: '15px' }}>📎</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14.5px' }}>Clipped — “SaaS vendor benchmarks 2025”</div>
                <div style={{ fontSize: '12px', color: '#a59a86', marginTop: '2px' }}>Web clip · awaiting filing</div>
              </div>
              <span style={{ border: '1px solid #d9cfbb', background: '#fff', fontSize: '12px', color: '#5a5346', padding: '5px 12px', borderRadius: '8px' }}>
                File
              </span>
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <section style={{ background: '#f3efe6', border: '1px solid #e7e0d3', borderRadius: '14px', padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5b7a6b' }} />
              <h2 style={{ fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.07em', textTransform: 'uppercase', color: '#7a715f', margin: 0, fontWeight: 500 }}>
                Morning briefing
              </h2>
            </div>
            <p style={{ margin: 0, lineHeight: 1.7, color: '#5a5346', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: '16px' }}>
              Three of four overnight runs completed. The Vendor Selection project is on track for Tuesday — the only blocker is your
              call on which vendor Researcher should deep-dive. Sarah's prep is attached to your 10:00. Nothing urgent slipped overnight.
            </p>
          </section>

          <section>
            <div style={sectionHead}>
              <h2 style={h2}>While you slept</h2>
              <span onClick={goAgents} style={linkMono}>
                AGENTS →
              </span>
            </div>
            <div
              onClick={openRun}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1.6s ease-in-out infinite', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>Researcher</div>
                <div style={{ fontSize: '12px', color: '#a59a86' }}>Comparing 8 vendors across 6 criteria…</div>
              </div>
              <span style={{ fontFamily: fonts.mono, fontSize: '10px', color: '#5b7a6b' }}>RUNNING</span>
            </div>
            <div
              onClick={goAgents}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cfc6b4', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>Doc Reviewer</div>
                <div style={{ fontSize: '12px', color: '#a59a86' }}>Drafted 6 comments on Contract_v3</div>
              </div>
              <span style={{ fontFamily: fonts.mono, fontSize: '10px', color: '#a59a86' }}>DONE</span>
            </div>
            <div onClick={goAgents} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 3px', cursor: 'pointer' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cfc6b4', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>Note Filer</div>
                <div style={{ fontSize: '12px', color: '#a59a86' }}>Filed 2 captures · created 3 tasks</div>
              </div>
              <span style={{ fontFamily: fonts.mono, fontSize: '10px', color: '#a59a86' }}>DONE</span>
            </div>
          </section>

          <section>
            <div style={sectionHead}>
              <h2 style={h2}>Today</h2>
              <span onClick={goCalendar} style={linkMono}>
                CALENDAR →
              </span>
            </div>
            <div
              onClick={goCalendar}
              style={{ display: 'flex', gap: '14px', padding: '12px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}
            >
              <span style={{ fontFamily: fonts.mono, fontSize: '12px', color: '#8a8170', width: '44px', flexShrink: 0 }}>10:00</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px' }}>Sarah Vermeer — Vendor sync</div>
                <div style={{ fontSize: '12px', color: '#5b7a6b', marginTop: '2px' }}>↳ Meeting prep attached</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '14px', padding: '12px 3px', borderBottom: '1px solid #efe9dd' }}>
              <span style={{ fontFamily: fonts.mono, fontSize: '12px', color: '#8a8170', width: '44px', flexShrink: 0 }}>13:30</span>
              <div style={{ flex: 1, fontSize: '14px' }}>Design review</div>
            </div>
            <div style={{ display: 'flex', gap: '14px', padding: '12px 3px' }}>
              <span style={{ fontFamily: fonts.mono, fontSize: '12px', color: '#8a8170', width: '44px', flexShrink: 0 }}>16:00</span>
              <div style={{ flex: 1, fontSize: '14px' }}>1:1 Lena Janssens</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
