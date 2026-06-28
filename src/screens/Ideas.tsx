import { useStore } from '../store'
import { fonts } from '../theme'

const colHead = (dot: string, label: string, count: string) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: dot }} />
    <span style={{ fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#7a715f' }}>
      {label}
    </span>
    <span style={{ fontSize: '11px', color: '#a59a86' }}>{count}</span>
  </div>
)

const card: React.CSSProperties = {
  background: '#fbf9f4',
  border: '1px solid #e7e0d3',
  borderRadius: '11px',
  padding: '13px 14px',
  boxShadow: '0 1px 2px rgba(40,34,24,.04)',
}

export function Ideas() {
  const go = useStore((s) => s.go)
  const openIdea = useStore((s) => s.go)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '24px 34px 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: '0 0 3px' }}>Ideas</h1>
            <p style={{ margin: 0, fontSize: '13.5px', color: '#a59a86' }}>
              A living space for half-formed thoughts — each idea grows through its own lifecycle.
            </p>
          </div>
          <button
            style={{
              border: 'none',
              background: '#5b7a6b',
              color: '#fff',
              fontFamily: 'inherit',
              fontSize: '13.5px',
              fontWeight: 500,
              padding: '9px 16px',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
            }}
          >
            <span style={{ fontSize: '15px' }}>+</span>New idea
          </button>
        </div>
      </div>
      <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '4px 34px 34px' }}>
        <div style={{ display: 'flex', gap: '18px', minWidth: 'max-content' }}>
          {/* Spark */}
          <div style={{ width: '262px', flexShrink: 0 }}>
            {colHead('#d9a05b', 'Spark', '2')}
            <div style={{ ...card, marginBottom: '10px' }}>
              <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.4 }}>Vendor scorecard widget</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>
                Weighted criteria, auto-filled by Researcher.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
                <span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>Vendor Q3</span>
                <span style={{ fontSize: '10.5px', color: '#a07a4a', background: '#fbeede', borderRadius: '6px', padding: '1px 7px' }}>🎙 from voice memo</span>
              </div>
            </div>
            <div style={card}>
              <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.4 }}>Meeting cost calculator</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>
                Show the € cost of a meeting as it's scheduled.
              </div>
            </div>
          </div>
          {/* Incubating */}
          <div style={{ width: '262px', flexShrink: 0 }}>
            {colHead('#b3ab93', 'Incubating', '2')}
            <div style={{ ...card, marginBottom: '10px' }}>
              <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.4 }}>Async standup digest</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>
                Agent compiles a written standup from activity.
              </div>
            </div>
            <div style={card}>
              <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.4 }}>Customer health score</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>
                Blend usage + sentiment into one signal.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#8fa994', color: '#fff', fontSize: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  PN
                </div>
              </div>
            </div>
          </div>
          {/* Developing */}
          <div style={{ width: '262px', flexShrink: 0 }}>
            {colHead('#7a9082', 'Developing', '1')}
            <div style={card}>
              <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.4 }}>Onboarding email revamp</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>
                Rewrite the 5-step welcome sequence.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
                <span style={{ fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '6px', padding: '1px 7px' }}>2 co-dev rounds</span>
                <div style={{ marginLeft: 'auto', width: '20px', height: '20px', borderRadius: '50%', background: '#c9b89a', color: '#4a4234', fontSize: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  SV
                </div>
              </div>
            </div>
          </div>
          {/* Validated */}
          <div style={{ width: '262px', flexShrink: 0 }}>
            {colHead('#5b7a6b', 'Validated', '1')}
            <div
              onClick={() => openIdea('idea')}
              style={{
                background: '#fbf9f4',
                border: '1px solid #cfe0d6',
                borderRadius: '11px',
                padding: '14px 15px',
                cursor: 'pointer',
                boxShadow: '0 1px 3px rgba(40,34,24,.07)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
                <span style={{ fontFamily: fonts.mono, fontSize: '9px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '5px', padding: '1px 6px' }}>
                  ✓ READY TO PROMOTE
                </span>
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 600, lineHeight: 1.4 }}>Client onboarding automation</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>
                Auto-spin a workspace, tasks &amp; intro email when a client signs.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '11px' }}>
                <span style={{ fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '6px', padding: '1px 7px' }}>5 co-dev rounds</span>
                <div style={{ marginLeft: 'auto', width: '20px', height: '20px', borderRadius: '50%', background: '#c9b89a', color: '#4a4234', fontSize: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  SV
                </div>
              </div>
            </div>
          </div>
          {/* Promoted */}
          <div style={{ width: '262px', flexShrink: 0 }}>
            {colHead('#c99a3f', 'Promoted', '1')}
            <div
              onClick={() => go('projects')}
              style={{
                background: '#f7f4ee',
                border: '1px solid #ece5d8',
                borderRadius: '11px',
                padding: '13px 14px',
                cursor: 'pointer',
                boxShadow: '0 1px 2px rgba(40,34,24,.04)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.4 }}>Weekly exec brief auto-draft</div>
              <div style={{ fontSize: '12.5px', color: '#6b6257', marginTop: '5px', lineHeight: 1.5 }}>Became a project last week.</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
                <span style={{ fontSize: '11px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '1px 7px' }}>→ Project</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
