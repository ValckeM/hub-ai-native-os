import { useStore } from '../store'
import { fonts } from '../theme'

export function People() {
  const go = useStore((s) => s.go)
  const goPerson = () => go('person')

  const row: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 4px',
    borderBottom: '1px solid #efe9dd',
  }
  const avatar = (bg: string, color: string): React.CSSProperties => ({
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    background: bg,
    color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: 600,
  })

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto', padding: '30px 38px 60px' }}>
      <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: '0 0 4px' }}>People</h1>
      <p style={{ margin: '0 0 24px', fontSize: '13.5px', color: '#a59a86' }}>
        Lightweight CRM — every contact threads into notes, tasks, and meetings.
      </p>
      <div style={{ maxWidth: '760px' }}>
        <div onClick={goPerson} style={{ ...row, cursor: 'pointer' }}>
          <div style={avatar('#c9b89a', '#4a4234')}>SV</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 500 }}>Sarah Vermeer</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86' }}>VP Operations · Meridian-side sponsor</div>
          </div>
          <span style={{ fontSize: '12px', color: '#5b7a6b' }}>Meeting today 10:00</span>
          <span style={{ fontSize: '12px', color: '#a59a86', width: '80px', textAlign: 'right' }}>2h ago</span>
        </div>
        <div style={row}>
          <div style={avatar('#b8a98f', '#fff')}>TD</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 500 }}>Tom De Wilde</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Program Lead · timeline counterpart</div>
          </div>
          <span style={{ fontSize: '12px', color: '#8a8170' }}>Draft reply pending</span>
          <span style={{ fontSize: '12px', color: '#a59a86', width: '80px', textAlign: 'right' }}>3h ago</span>
        </div>
        <div style={row}>
          <div style={avatar('#a98f8f', '#fff')}>LJ</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 500 }}>Lena Janssens</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Design lead</div>
          </div>
          <span style={{ fontSize: '12px', color: '#5b7a6b' }}>1:1 today 16:00</span>
          <span style={{ fontSize: '12px', color: '#a59a86', width: '80px', textAlign: 'right' }}>1d ago</span>
        </div>
        <div style={row}>
          <div style={avatar('#8f9aa9', '#fff')}>MO</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 500 }}>Marc Olsen</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Finance partner</div>
          </div>
          <span style={{ width: '80px' }} />
        </div>
        <div style={row}>
          <div style={avatar('#8fa994', '#fff')}>PN</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 500 }}>Priya Nair</div>
            <div style={{ fontSize: '12.5px', color: '#a59a86' }}>Procurement</div>
          </div>
          <span style={{ width: '80px' }} />
        </div>
      </div>
    </div>
  )
}
