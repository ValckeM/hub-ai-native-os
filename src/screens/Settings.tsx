import { fonts } from '../theme'

export function Settings() {
  const connector = (icon: string, name: string, sub: string, status: string, connected: boolean) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '13px',
        padding: '14px 16px',
        border: '1px solid #e7e0d3',
        borderRadius: '11px',
        marginBottom: '9px',
        background: '#fbf9f4',
      }}
    >
      <span style={{ fontSize: '17px' }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '14px', fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: '12px', color: '#a59a86' }}>{sub}</div>
      </div>
      <span
        style={{
          fontSize: '11.5px',
          color: connected ? '#5b7a6b' : '#8a8170',
          background: connected ? '#eef2ec' : '#efe9dd',
          borderRadius: '20px',
          padding: '4px 11px',
        }}
      >
        {status}
      </span>
    </div>
  )

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto', padding: '30px 38px 60px' }}>
      <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: '0 0 22px' }}>Settings</h1>
      <div style={{ display: 'flex', gap: '26px', maxWidth: '880px' }}>
        <div style={{ width: '170px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '13.5px' }}>
          <div style={{ padding: '8px 11px', borderRadius: '8px', background: '#f3efe6', fontWeight: 500 }}>Connectors</div>
          <div style={{ padding: '8px 11px', color: '#6b6257' }}>Agents &amp; permissions</div>
          <div style={{ padding: '8px 11px', color: '#6b6257' }}>Data &amp; sync</div>
          <div style={{ padding: '8px 11px', color: '#6b6257' }}>Audit log</div>
          <div style={{ padding: '8px 11px', color: '#6b6257' }}>Appearance</div>
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '18px', margin: '2px 0 4px' }}>Connectors</h2>
          <p style={{ fontSize: '13px', color: '#a59a86', margin: '0 0 16px' }}>
            What Hub can read from and act on. Everything stays cloud-synced and works offline.
          </p>
          {connector('✉️', 'Email', 'Gmail · drafts require approval', 'Connected', true)}
          {connector('📅', 'Calendar', 'Google Calendar', 'Connected', true)}
          {connector('📁', 'Files', 'Drive · read & comment', 'Connected', true)}
          {connector('📥', 'Pocket', 'Capture inbox', 'Disconnected', false)}
        </div>
      </div>
    </div>
  )
}
