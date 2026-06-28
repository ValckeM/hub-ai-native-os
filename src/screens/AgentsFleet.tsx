import { useStore } from '../store'
import { fonts } from '../theme'

const card: React.CSSProperties = {
  background: '#fbf9f4',
  border: '1px solid #e7e0d3',
  borderRadius: '14px',
  padding: '18px 20px',
  boxShadow: '0 1px 2px rgba(40,34,24,.04)',
}
const tanAvatar: React.CSSProperties = {
  width: '38px',
  height: '38px',
  borderRadius: '10px',
  background: '#c9b89a',
  color: '#4a4234',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '16px',
}
const idlePill: React.CSSProperties = {
  fontSize: '11px',
  color: '#7a715f',
  background: '#efe9dd',
  borderRadius: '20px',
  padding: '4px 10px',
}
const cardFoot: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontSize: '12px',
  color: '#a59a86',
  borderTop: '1px solid #efe9dd',
  paddingTop: '11px',
}
const body: React.CSSProperties = { fontSize: '13px', lineHeight: 1.6, color: '#6b6257', margin: '0 0 12px' }

export function AgentsFleet() {
  const go = useStore((s) => s.go)
  const openRun = () => go('agentrun')

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto', padding: '30px 38px 60px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '24px', maxWidth: '980px' }}>
        <div>
          <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: '0 0 4px' }}>Agents</h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#a59a86' }}>
            Your fleet of background workers. Each runs on your terms — local, remote, or API.
          </p>
        </div>
        <button style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13.5px', fontWeight: 500, padding: '9px 16px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px' }}>
          <span style={{ fontSize: '15px' }}>+</span>New run
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '16px', maxWidth: '980px' }}>
        <div onClick={openRun} style={{ ...card, border: '1px solid #d9e2db', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>◆</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '15.5px', fontWeight: 600 }}>Researcher</div>
              <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Comparison & synthesis</div>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '20px', padding: '4px 10px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1.6s ease-in-out infinite' }} />
              Running
            </span>
          </div>
          <p style={body}>Comparing 8 vendors across 6 criteria for Vendor Selection — Q3. Has 1 open question for you.</p>
          <div style={cardFoot}>
            <span>Last run · active now</span>
            <span style={{ color: '#b07a4a' }}>● Needs you</span>
          </div>
        </div>

        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={tanAvatar}>◆</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '15.5px', fontWeight: 600 }}>Doc Reviewer</div>
              <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Contracts & redlines</div>
            </div>
            <span style={idlePill}>Idle</span>
          </div>
          <p style={body}>Drafted 6 comments on Contract_v3.docx — awaiting your approval in Outbox.</p>
          <div style={cardFoot}>
            <span>Last run · 2h ago</span>
            <span style={{ color: '#8a8170' }}>6 drafts pending</span>
          </div>
        </div>

        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={tanAvatar}>◆</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '15.5px', fontWeight: 600 }}>Email Triage</div>
              <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Inbox sorting & replies</div>
            </div>
            <span style={idlePill}>Idle</span>
          </div>
          <p style={body}>Drafted a reply to Tom De Wilde about the timeline — ready to send.</p>
          <div style={cardFoot}>
            <span>Last run · 3h ago</span>
            <span style={{ color: '#8a8170' }}>1 draft pending</span>
          </div>
        </div>

        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={tanAvatar}>◆</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '15.5px', fontWeight: 600 }}>Note Filer</div>
              <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Capture routing</div>
            </div>
            <span style={idlePill}>Idle</span>
          </div>
          <p style={body}>Filed 2 captures overnight and extracted 3 tasks into Vendor Selection — Q3.</p>
          <div style={cardFoot}>
            <span>Last run · 5h ago</span>
            <span style={{ color: '#5b7a6b' }}>✓ Clean</span>
          </div>
        </div>
      </div>

      <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '19px', margin: '34px 0 4px', maxWidth: '980px', borderBottom: '1px solid #e7e0d3', paddingBottom: '9px' }}>
        Recent runs
      </h2>
      <div style={{ maxWidth: '980px' }}>
        <div onClick={openRun} style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '13px 3px', borderBottom: '1px solid #efe9dd', cursor: 'pointer' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1.6s ease-in-out infinite' }} />
          <span style={{ flex: 1, fontSize: '14px' }}>Researcher · vendor comparison</span>
          <span style={{ fontSize: '12px', color: '#b07a4a' }}>1 question</span>
          <span style={{ fontSize: '12px', color: '#a59a86', width: '90px', textAlign: 'right' }}>active now</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '13px 3px', borderBottom: '1px solid #efe9dd' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cfc6b4' }} />
          <span style={{ flex: 1, fontSize: '14px' }}>Doc Reviewer · Contract_v3 redlines</span>
          <span style={{ fontSize: '12px', color: '#8a8170' }}>6 drafts</span>
          <span style={{ fontSize: '12px', color: '#a59a86', width: '90px', textAlign: 'right' }}>2h ago</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '13px', padding: '13px 3px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cfc6b4' }} />
          <span style={{ flex: 1, fontSize: '14px' }}>Note Filer · overnight capture sweep</span>
          <span style={{ fontSize: '12px', color: '#5b7a6b' }}>✓ done</span>
          <span style={{ fontSize: '12px', color: '#a59a86', width: '90px', textAlign: 'right' }}>5h ago</span>
        </div>
      </div>
    </div>
  )
}
