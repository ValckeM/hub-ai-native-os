import { useStore } from '../store'
import { fonts } from '../theme'

const h2: React.CSSProperties = {
  fontFamily: fonts.serif,
  fontWeight: 600,
  fontSize: '18px',
  margin: '0 0 4px',
  borderBottom: '1px solid #e7e0d3',
  paddingBottom: '9px',
}

const checkbox = { width: '16px', height: '16px', borderRadius: '5px', border: '1.5px solid #d9cfbb' } as const

export function CProject() {
  const go = useStore((s) => s.go)

  const taskRow = (label: string, badge?: string, last?: boolean) => (
    <div
      onClick={() => go('tasks')}
      style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px', borderBottom: last ? undefined : '1px solid #efe9dd', cursor: 'pointer' }}
    >
      <span style={checkbox} />
      <span style={{ flex: 1, fontSize: '14px' }}>{label}</span>
      {badge && <span style={{ fontSize: '11px', color: '#5b7a6b' }}>{badge}</span>}
    </div>
  )

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto' }}>
      <div style={{ maxWidth: '880px', margin: '0 auto', padding: '30px 40px 70px' }}>
        <div onClick={() => go('ideas')} style={{ fontSize: '12.5px', color: '#a59a86', cursor: 'pointer', marginBottom: '16px' }}>
          ← Ideas
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '11px', background: '#eef2ec', border: '1px solid #cfe0d6', borderRadius: '12px', padding: '12px 16px', marginBottom: '22px' }}>
          <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: 0 }}>
            ✓
          </span>
          <div style={{ fontSize: '14px', color: '#3a4d42' }}>
            <strong style={{ fontWeight: 600 }}>Promoted to a project.</strong> 4 tasks created, Sarah added, and the one-pager linked as the brief.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
          <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '28px', margin: 0 }}>Client Onboarding Automation</h1>
          <span style={{ fontSize: '11.5px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '20px', padding: '4px 11px' }}>New · this minute</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', margin: '10px 0 26px' }}>
          <span onClick={() => go('idea')} style={{ fontSize: '12.5px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '7px', padding: '3px 11px', cursor: 'pointer' }}>
            ↳ from Idea: Client onboarding automation
          </span>
          <span style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px' }}>#ops</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '30px' }}>
          <div>
            <h2 style={h2}>Tasks created</h2>
            {taskRow('Build onboarding project template')}
            {taskRow('Draft welcome email (standard + enterprise)', '◆ agent')}
            {taskRow('Wire “deal won” trigger')}
            {taskRow("Pilot with Sarah's 4 clients", undefined, true)}
            <h2 style={{ ...h2, margin: '26px 0 4px' }}>Brief</h2>
            <div onClick={() => go('idea')} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '11px 2px', cursor: 'pointer' }}>
              <span style={{ color: '#a59a86' }}>✎</span>
              <span style={{ flex: 1, fontSize: '14px' }}>Client onboarding automation — one-pager</span>
            </div>
          </div>
          <div>
            <h2 style={h2}>People</h2>
            <div onClick={() => go('person')} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px', cursor: 'pointer' }}>
              <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: '#c9b89a', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
                SV
              </div>
              <span style={{ flex: 1, fontSize: '14px' }}>Sarah Vermeer</span>
            </div>
            <h2 style={{ ...h2, margin: '26px 0 4px' }}>Suggested agent</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 2px' }}>
              <div style={{ width: '26px', height: '26px', borderRadius: '7px', background: '#c9b89a', color: '#4a4234', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                ◆
              </div>
              <span style={{ flex: 1, fontSize: '14px' }}>Email Triage</span>
              <span style={{ fontSize: '11px', color: '#a59a86' }}>draft emails</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
