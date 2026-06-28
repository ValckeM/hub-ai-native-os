import { useStore } from '../store'
import { fonts } from '../theme'

const scrim: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  zIndex: 40,
  animation: 'overlayIn .14s ease',
}

const cardShadow = '0 30px 70px -30px rgba(40,34,24,.6)'

export function QuickCapture() {
  const open = useStore((s) => s.captureOpen)
  const close = useStore((s) => s.closeCapture)
  if (!open) return null
  return (
    <div onClick={close} style={{ ...scrim, background: 'rgba(40,34,24,.2)', paddingTop: '11vh' }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '680px',
          maxHeight: '74vh',
          display: 'flex',
          flexDirection: 'column',
          background: '#fbf9f4',
          border: '1px solid #e7e0d3',
          borderRadius: '16px',
          boxShadow: cardShadow,
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '16px 22px 12px', borderBottom: '1px solid #ece5d8' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5b7a6b' }} />
          <span style={{ fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#7a715f' }}>
            Quick capture
          </span>
          <span style={{ fontSize: '11.5px', color: '#a59a86' }}>— just write, file it later</span>
          <span style={{ marginLeft: 'auto', fontFamily: fonts.mono, fontSize: '11px', color: '#a59a86' }}>esc</span>
        </div>
        <div className="scroll" style={{ overflow: 'auto', padding: '20px 26px 8px' }}>
          <div style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '26px', color: '#2b2922', lineHeight: 1.25, marginBottom: '14px' }}>
            Vendor scorecard — weighted model
          </div>
          <div style={{ fontFamily: fonts.serif, fontSize: '17px', color: '#3a342c', lineHeight: 1.7 }}>
            <p style={{ margin: '0 0 12px' }}>
              Idea that came up after the Sarah sync: build a proper scorecard so the vendor call isn't a gut decision. Weight the
              criteria up front and let Researcher fill in the cells.
            </p>
            <p style={{ margin: '0 0 12px' }}>
              Security 40% · Price 30% · Delivery risk 20% · Features 10%. Normalise each vendor 0–5, multiply by weight, rank.
            </p>
            <p style={{ margin: '0 0 6px' }}>Open questions to figure out later:</p>
            <p style={{ margin: '0 0 4px' }}>— Do we score delivery risk from references or from the SOC2?</p>
            <p style={{ margin: 0 }}>
              — Should the board see the raw matrix or just the ranking?
              <span
                style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '19px',
                  background: '#5b7a6b',
                  marginLeft: '2px',
                  verticalAlign: '-3px',
                  animation: 'pulseDot 1.1s steps(1) infinite',
                }}
              />
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #ece5d8', padding: '12px 22px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '11px' }}>
            <span style={{ fontFamily: fonts.mono, fontSize: '10px', color: '#b3a892', letterSpacing: '0.05em' }}>Aa</span>
            <span style={{ color: '#b3a892' }}>H</span>
            <span style={{ color: '#b3a892' }}>☑</span>
            <span style={{ color: '#b3a892' }}>❝</span>
            <span style={{ color: '#b3a892' }}>▦</span>
            <span style={{ color: '#b3a892' }}>🖼</span>
            <span style={{ marginLeft: '8px', fontSize: '11.5px', color: '#a59a86' }}>Full editor — capture as much as you like.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '7px', padding: '5px 11px' }}>
              ↳ Files to Notes · Inbox
            </span>
            <span style={{ fontSize: '12px', color: '#7a715f', background: '#fbf9f4', border: '1px solid #e0d8c8', borderRadius: '7px', padding: '5px 11px', cursor: 'pointer' }}>
              Choose folder later ▾
            </span>
            <span style={{ fontSize: '11.5px', color: '#a59a86' }}>No need to decide now.</span>
            <button
              onClick={close}
              style={{ marginLeft: 'auto', border: '1px solid #d9cfbb', background: '#fbf9f4', color: '#5a5346', fontFamily: 'inherit', fontSize: '13px', padding: '9px 14px', borderRadius: '9px', cursor: 'pointer' }}
            >
              Open in editor
            </button>
            <button
              onClick={close}
              style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13px', fontWeight: 500, padding: '9px 18px', borderRadius: '9px', cursor: 'pointer' }}
            >
              Save to Inbox
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TaskComposer() {
  const open = useStore((s) => s.taskComposerOpen)
  const close = useStore((s) => s.closeTaskComposer)
  if (!open) return null
  const chip: React.CSSProperties = {
    fontSize: '12.5px',
    color: '#7a715f',
    background: '#efe9dd',
    borderRadius: '8px',
    padding: '6px 11px',
    cursor: 'pointer',
  }
  return (
    <div onClick={close} style={{ ...scrim, background: 'rgba(40,34,24,.2)', paddingTop: '13vh' }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: '560px', background: '#fbf9f4', border: '1px solid #e7e0d3', borderRadius: '16px', boxShadow: cardShadow, overflow: 'hidden' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', padding: '16px 22px 12px', borderBottom: '1px solid #ece5d8' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5b7a6b' }} />
          <span style={{ fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#7a715f' }}>
            New task
          </span>
          <span style={{ marginLeft: 'auto', fontFamily: fonts.mono, fontSize: '11px', color: '#a59a86' }}>esc</span>
        </div>
        <div style={{ padding: '20px 24px' }}>
          <div style={{ fontFamily: fonts.serif, fontSize: '23px', color: '#2b2922', lineHeight: 1.4, paddingBottom: '6px', borderBottom: '1px solid #ece5d8' }}>
            Share security review timeline
            <span style={{ display: 'inline-block', width: '2px', height: '20px', background: '#5b7a6b', marginLeft: '2px', verticalAlign: '-3px', animation: 'pulseDot 1.1s steps(1) infinite' }} />
          </div>
          <input
            disabled
            placeholder="Add a description…"
            style={{ width: '100%', border: 'none', background: 'transparent', fontFamily: 'inherit', fontSize: '14px', color: '#6b6257', padding: '12px 0 16px', outline: 'none' }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <span style={chip}>⊕ Project ▾</span>
            <span style={chip}>○ Assignee — me or an agent ▾</span>
            <span style={chip}>◷ Due ▾</span>
            <span style={chip}>⚑ Priority ▾</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '13px 22px', borderTop: '1px solid #ece5d8' }}>
          <span style={{ fontSize: '12px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '7px', padding: '5px 11px' }}>Lands in Triage</span>
          <button
            onClick={close}
            style={{ marginLeft: 'auto', border: '1px solid #d9cfbb', background: '#fbf9f4', color: '#5a5346', fontFamily: 'inherit', fontSize: '13px', padding: '9px 14px', borderRadius: '9px', cursor: 'pointer' }}
          >
            Cancel
          </button>
          <button
            onClick={close}
            style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13px', fontWeight: 500, padding: '9px 18px', borderRadius: '9px', cursor: 'pointer' }}
          >
            Add task
          </button>
        </div>
      </div>
    </div>
  )
}

export function CommandPalette() {
  const open = useStore((s) => s.paletteOpen)
  const close = useStore((s) => s.closePalette)
  const go = useStore((s) => s.go)
  if (!open) return null
  const kicker: React.CSSProperties = {
    fontFamily: fonts.mono,
    fontSize: '10px',
    letterSpacing: '0.07em',
    color: '#b3a892',
    padding: '6px 8px',
  }
  const jumpRow: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '11px',
    padding: '9px 10px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  }
  return (
    <div onClick={close} style={{ ...scrim, background: 'rgba(40,34,24,.18)', paddingTop: '12vh' }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: '600px', background: '#fbf9f4', border: '1px solid #e7e0d3', borderRadius: '16px', boxShadow: cardShadow, overflow: 'hidden' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '16px 20px', borderBottom: '1px solid #ece5d8' }}>
          <span style={{ color: '#a59a86', fontSize: '15px' }}>⌕</span>
          <span style={{ fontSize: '16px', color: '#2b2922' }}>What did Sarah commit to?</span>
          <span style={{ marginLeft: 'auto', fontFamily: fonts.mono, fontSize: '11px', color: '#a59a86', border: '1px solid #e0d8c8', borderRadius: '5px', padding: '2px 6px' }}>
            Ask workspace
          </span>
        </div>
        <div style={{ padding: '8px 12px 6px' }}>
          <div style={kicker}>ANSWER</div>
          <div style={{ padding: '6px 10px 12px', fontSize: '14px', lineHeight: 1.65, color: '#3a342c' }}>
            Sarah committed to sending the <span style={{ color: '#5b7a6b' }}>internal security review</span> by Thursday and to looping in
            Procurement before the board update.
            <div style={{ display: 'flex', gap: '8px', marginTop: '9px' }}>
              <span style={{ fontSize: '11px', color: '#7a715f', background: '#eef2ec', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer' }}>
                ↳ Meeting — Sarah Vermeer (28 Jun)
              </span>
              <span style={{ fontSize: '11px', color: '#7a715f', background: '#eef2ec', borderRadius: '6px', padding: '2px 8px', cursor: 'pointer' }}>
                ↳ Vendor Selection — Q3
              </span>
            </div>
          </div>
          <div style={{ ...kicker, borderTop: '1px solid #ece5d8' }}>JUMP TO</div>
          <div onClick={() => go('notes')} style={jumpRow}>
            <span style={{ color: '#a59a86' }}>✎</span>Meeting — Sarah Vermeer (28 Jun)
            <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#a59a86' }}>Note</span>
          </div>
          <div onClick={() => go('agentrun')} style={jumpRow}>
            <span style={{ color: '#a59a86' }}>◆</span>Researcher · vendor comparison run
            <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#a59a86' }}>Agent run</span>
          </div>
          <div onClick={() => go('person')} style={jumpRow}>
            <span style={{ color: '#a59a86' }}>○</span>Sarah Vermeer
            <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#a59a86' }}>Person</span>
          </div>
        </div>
      </div>
    </div>
  )
}
