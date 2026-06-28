import { useStore, type Screen } from '../store'
import { T, fonts } from '../theme'

const CRUMB: Record<Screen, string> = {
  command: 'Command Center',
  needsyou: 'Needs You',
  notes: 'Notes',
  tasks: 'Tasks',
  agents: 'Agents',
  agentrun: 'Agents / Researcher run',
  people: 'People',
  person: 'People / Sarah Vermeer',
  projects: 'Projects',
  project: 'Projects / Vendor Selection — Q3',
  calendar: 'Calendar',
  outbox: 'Needs You / Outbox approval',
  settings: 'Settings',
  ideas: 'Ideas',
  idea: 'Ideas / Client onboarding automation',
  cproject: 'Projects / Client Onboarding Automation',
}

export function TopBar() {
  const screen = useStore((s) => s.screen)
  const openPalette = useStore((s) => s.openPalette)

  return (
    <header
      style={{
        height: '54px',
        flexShrink: 0,
        borderBottom: `1px solid ${T.topDivider}`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        gap: '12px',
        background: T.appBg,
      }}
    >
      <span
        style={{
          fontFamily: fonts.mono,
          fontSize: '11px',
          letterSpacing: '0.07em',
          textTransform: 'uppercase',
          color: T.faint,
        }}
      >
        {CRUMB[screen]}
      </span>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '9px' }}>
        <button
          onClick={openPalette}
          style={{
            border: '1px solid #e0d8c8',
            background: T.card,
            color: '#8a8170',
            fontFamily: fonts.mono,
            fontSize: '12px',
            padding: '6px 10px',
            borderRadius: '9px',
            cursor: 'pointer',
          }}
        >
          ⌘K
        </button>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            color: T.sage,
            background: T.sageTint,
            borderRadius: '20px',
            padding: '5px 11px',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: T.sage }} />
          Synced
        </div>
      </div>
    </header>
  )
}
