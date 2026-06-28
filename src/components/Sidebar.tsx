import { useStore, type Screen } from '../store'
import { NavIcons, type NavKey } from './icons'
import { T, fonts } from '../theme'

const NAV: { key: NavKey; label: string; screen: Screen }[] = [
  { key: 'command', label: 'Command Center', screen: 'command' },
  { key: 'needsyou', label: 'Needs You', screen: 'needsyou' },
  { key: 'notes', label: 'Notes', screen: 'notes' },
  { key: 'ideas', label: 'Ideas', screen: 'ideas' },
  { key: 'tasks', label: 'Tasks', screen: 'tasks' },
  { key: 'agents', label: 'Agents', screen: 'agents' },
  { key: 'people', label: 'People', screen: 'people' },
  { key: 'projects', label: 'Projects', screen: 'projects' },
  { key: 'calendar', label: 'Calendar', screen: 'calendar' },
]

function isActive(key: NavKey | 'settings', screen: Screen): boolean {
  if (screen === key) return true
  if (key === 'agents' && screen === 'agentrun') return true
  if (key === 'people' && screen === 'person') return true
  if (key === 'projects' && (screen === 'project' || screen === 'cproject')) return true
  if (key === 'needsyou' && screen === 'outbox') return true
  if (key === 'ideas' && screen === 'idea') return true
  return false
}

export function Sidebar() {
  const screen = useStore((s) => s.screen)
  const collapsed = useStore((s) => s.sidebarCollapsed)
  const needsCount = useStore((s) => s.needsCount)
  const toggleSidebar = useStore((s) => s.toggleSidebar)
  const go = useStore((s) => s.go)
  const openCapture = useStore((s) => s.openCapture)
  const openPalette = useStore((s) => s.openPalette)

  const labelDisp = collapsed ? 'none' : 'block'
  const labelDispI = collapsed ? 'none' : 'inline'
  const rowJustify = collapsed ? 'center' : 'flex-start'
  const rowGap = collapsed ? '0' : '11px'
  const rowPad = collapsed ? '9px 0' : '8px 10px'

  return (
    <aside
      style={{
        width: collapsed ? '72px' : '238px',
        flexShrink: 0,
        background: T.surface,
        borderRight: `1px solid ${T.hairlineStrong}`,
        display: 'flex',
        flexDirection: 'column',
        padding: collapsed ? '18px 10px 12px' : '18px 13px 12px',
        transition: 'width .18s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          padding: '4px 6px 16px',
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <div
          onClick={toggleSidebar}
          style={{
            width: '26px',
            height: '26px',
            flexShrink: 0,
            borderRadius: '7px',
            background: T.sage,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontFamily: fonts.serif,
            fontSize: '17px',
            lineHeight: 1,
            cursor: 'pointer',
          }}
        >
          H
        </div>
        <span style={{ fontFamily: fonts.serif, fontSize: '20px', fontWeight: 600, color: T.ink, display: labelDispI }}>
          Hub
        </span>
        <button
          onClick={toggleSidebar}
          title="Collapse"
          style={{
            marginLeft: 'auto',
            display: labelDispI,
            border: 'none',
            background: 'transparent',
            color: T.faint,
            cursor: 'pointer',
            fontSize: '15px',
            padding: '2px 4px',
            lineHeight: 1,
          }}
        >
          «
        </button>
      </div>

      <button
        onClick={openCapture}
        style={{
          border: 'none',
          background: T.sage,
          color: T.card,
          fontFamily: 'inherit',
          fontSize: '13.5px',
          fontWeight: 500,
          padding: '9px 0',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: rowJustify,
          gap: '8px',
          cursor: 'pointer',
          marginBottom: '6px',
          boxShadow: '0 1px 2px rgba(45,55,48,.18)',
        }}
      >
        <span style={{ fontSize: '17px', lineHeight: 1, marginTop: '-1px', paddingLeft: rowGap }}>+</span>
        <span style={{ display: labelDispI }}>Quick Capture</span>
        <span style={{ marginLeft: 'auto', paddingRight: '10px', fontFamily: fonts.mono, fontSize: '10px', opacity: 0.7, display: labelDispI }}>
          C
        </span>
      </button>
      <button
        onClick={openPalette}
        style={{
          border: '1px solid #e0d8c8',
          background: T.card,
          color: '#7a715f',
          fontFamily: 'inherit',
          fontSize: '13px',
          padding: '8px 0',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: rowJustify,
          gap: '8px',
          cursor: 'pointer',
          marginBottom: '14px',
        }}
      >
        <span style={{ paddingLeft: rowGap, color: T.faint }}>⌕</span>
        <span style={{ opacity: 0.6, display: labelDispI }}>Search</span>
        <span style={{ marginLeft: 'auto', paddingRight: '10px', fontFamily: fonts.mono, fontSize: '11px', color: T.faint, display: labelDispI }}>
          ⌘K
        </span>
      </button>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
        {NAV.map(({ key, label, screen: target }) => {
          const on = isActive(key, screen)
          return (
            <div
              key={key}
              onClick={() => go(target)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: rowJustify,
                gap: rowGap,
                padding: rowPad,
                borderRadius: '9px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                background: on ? T.activeNav : 'transparent',
                color: on ? T.ink : '#5a5346',
              }}
            >
              <span style={{ flexShrink: 0, display: 'flex', color: on ? T.sage : '#9a8f7b' }}>{NavIcons[key]}</span>
              <span style={{ flex: 1, display: labelDisp }}>{label}</span>
              {key === 'needsyou' && (
                <span
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: '11px',
                    background: T.amber,
                    color: '#fff',
                    borderRadius: '10px',
                    padding: '1px 7px',
                    display: labelDisp,
                  }}
                >
                  {needsCount}
                </span>
              )}
            </div>
          )
        })}
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1px' }}>
        <div
          onClick={() => go('settings')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: rowJustify,
            gap: rowGap,
            padding: rowPad,
            borderRadius: '9px',
            cursor: 'pointer',
            fontSize: '13.5px',
            color: isActive('settings', screen) ? T.ink : '#5a5346',
            background: isActive('settings', screen) ? T.activeNav : 'transparent',
          }}
        >
          <span style={{ flexShrink: 0, display: 'flex', color: isActive('settings', screen) ? T.sage : '#9a8f7b' }}>
            {NavIcons.settings}
          </span>
          <span style={{ flex: 1, display: labelDisp }}>Settings</span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: rowJustify,
            gap: '10px',
            padding: '9px 6px',
            marginTop: '4px',
            borderTop: `1px solid ${T.hairlineStrong}`,
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              flexShrink: 0,
              borderRadius: '50%',
              background: T.personAvatar,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 600,
              color: T.personInk,
            }}
          >
            M
          </div>
          <div style={{ lineHeight: 1.2, display: labelDisp }}>
            <div style={{ fontSize: '13px', fontWeight: 500 }}>Matthias</div>
            <div style={{ fontSize: '11px', color: T.faint }}>Personal workspace</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
