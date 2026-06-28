import { useStore } from '../store'
import { fonts } from '../theme'

const userBubble: React.CSSProperties = {
  fontSize: '12px',
  color: '#7a715f',
  background: '#efe9dd',
  borderRadius: '11px 11px 11px 3px',
  padding: '10px 13px',
  marginBottom: '14px',
  maxWidth: '88%',
}

const aiMark: React.CSSProperties = {
  width: '22px',
  height: '22px',
  borderRadius: '6px',
  background: '#5b7a6b',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '11px',
  flexShrink: 0,
}

const chip: React.CSSProperties = {
  fontSize: '12.5px',
  color: '#5a5346',
  background: '#fbf9f4',
  border: '1px solid #e0d8c8',
  borderRadius: '18px',
  padding: '7px 13px',
  cursor: 'pointer',
}

export function Idea() {
  const go = useStore((s) => s.go)
  const promoteIdea = useStore((s) => s.promoteIdea)
  const developIdea = useStore((s) => s.developIdea)
  const ideaDeveloped = useStore((s) => s.ideaDeveloped)
  const ideaThinking = useStore((s) => s.ideaThinking)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flexShrink: 0, borderBottom: '1px solid #ece5d8', padding: '16px 30px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div onClick={() => go('ideas')} style={{ fontSize: '12.5px', color: '#a59a86', cursor: 'pointer' }}>
          ← Ideas
        </div>
        <span style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#5b7a6b', background: '#eef2ec', borderRadius: '6px', padding: '3px 9px' }}>
          VALIDATED · READY TO PROMOTE
        </span>
        <button
          onClick={promoteIdea}
          style={{
            marginLeft: 'auto',
            border: 'none',
            background: '#5b7a6b',
            color: '#fff',
            fontFamily: 'inherit',
            fontSize: '13.5px',
            fontWeight: 600,
            padding: '10px 18px',
            borderRadius: '10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 1px 2px rgba(45,55,48,.2)',
          }}
        >
          Promote → Project / Tasks <span style={{ fontSize: '15px' }}>→</span>
        </button>
      </div>
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* LEFT: evolving content */}
        <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '30px 38px 70px' }}>
          <div style={{ maxWidth: '560px' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: '11px', letterSpacing: '0.05em', color: '#a59a86', marginBottom: '10px' }}>
              IDEA · STARTED 14 JUN · 5 CO-DEV ROUNDS
            </div>
            <h1 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '32px', margin: '0 0 14px', lineHeight: 1.2 }}>
              Client onboarding automation
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '24px', paddingBottom: '22px', borderBottom: '1px solid #ece5d8' }}>
              <span style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#c9b89a', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', color: '#4a4234' }}>
                  SV
                </span>
                Sarah Vermeer
              </span>
              <span style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px' }}>#ops</span>
              <span style={{ fontSize: '12.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 11px' }}>#automation</span>
            </div>

            <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '19px', margin: '0 0 8px' }}>The problem</h2>
            <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#3a342c', margin: '0 0 20px' }}>
              Every new client kicks off the same manual scramble: someone spins up a folder, copies a task template, drafts an intro
              email, and books a kickoff. It takes ~90 minutes and things slip.
            </p>

            <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '19px', margin: '0 0 8px' }}>The bet</h2>
            <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#3a342c', margin: '0 0 12px' }}>
              When a deal is marked <em>won</em>, Hub auto-creates the project, a tailored task checklist, a drafted welcome email
              (held for approval), and a suggested kickoff slot.
            </p>
            <div style={{ background: '#eef2ec', borderLeft: '3px solid #5b7a6b', borderRadius: '0 11px 11px 0', padding: '14px 17px', marginBottom: '22px' }}>
              <div style={{ fontSize: '14px', lineHeight: 1.6, color: '#3a4d42' }}>
                ✦ Validated with Sarah on 26 Jun — she'd adopt it for her 4 active clients today.
              </div>
            </div>

            {ideaDeveloped && (
              <div style={{ border: '1px solid #cfe0d6', background: '#fbf9f4', borderRadius: '14px', padding: '22px 24px', marginTop: '4px' }}>
                <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#7a9082', marginBottom: '12px' }}>
                  ONE-PAGER · DRAFTED BY CO-DEV · JUST NOW
                </div>
                <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '21px', margin: '0 0 12px' }}>
                  Client onboarding automation — one-pager
                </h2>
                <div style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#3a342c' }}>
                  <p style={{ margin: '0 0 10px' }}>
                    <strong>Overview.</strong> Turn a closed-won deal into a fully scaffolded client workspace in one step.
                  </p>
                  <p style={{ margin: '0 0 10px' }}>
                    <strong>Why now.</strong> Vendor work proved the agent + outbox pattern; onboarding is the highest-frequency manual flow left.
                  </p>
                  <p style={{ margin: '0 0 10px' }}>
                    <strong>Approach.</strong> Trigger on “won” → create project from template → generate task checklist → draft welcome email to Outbox → propose kickoff slot.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Success metric.</strong> Onboarding setup time 90 min → under 10 min; zero missed kickoff bookings.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* RIGHT: co-development thread */}
        <div style={{ width: '404px', flexShrink: 0, borderLeft: '1px solid #ece5d8', background: '#f7f4ee', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px 12px', borderBottom: '1px solid #ece5d8', display: 'flex', alignItems: 'center', gap: '9px' }}>
            <span style={{ width: '24px', height: '24px', borderRadius: '7px', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px' }}>
              ✦
            </span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Co-development</div>
              <div style={{ fontSize: '11.5px', color: '#a59a86' }}>Thinking partner for this idea</div>
            </div>
          </div>
          <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '18px 20px' }}>
            <div style={userBubble}>Is this actually worth building, or just nice-to-have?</div>
            <div style={{ display: 'flex', gap: '9px', marginBottom: '16px' }}>
              <span style={aiMark}>✦</span>
              <div style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#3a342c' }}>
                It's worth it: onboarding is your highest-frequency manual flow and the steps are deterministic. The risk isn't value —
                it's trust in the auto-drafted email. Keep that behind Outbox approval.
              </div>
            </div>
            <div style={userBubble}>What's the riskiest assumption?</div>
            <div style={{ display: 'flex', gap: '9px', marginBottom: '16px' }}>
              <span style={aiMark}>✦</span>
              <div style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#3a342c' }}>
                That every client fits one template. Mitigate with a 2-variant template (standard vs. enterprise) chosen at trigger
                time. I validated the standard path with Sarah — she'd use it today.
              </div>
            </div>
            {ideaThinking && (
              <div style={{ display: 'flex', gap: '9px', marginBottom: '16px', alignItems: 'center' }}>
                <span style={aiMark}>✦</span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1s ease-in-out infinite' }} />
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1s ease-in-out .2s infinite' }} />
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1s ease-in-out .4s infinite' }} />
                </div>
              </div>
            )}
            {ideaDeveloped && (
              <>
                <div style={userBubble}>Develop into one-pager</div>
                <div style={{ display: 'flex', gap: '9px', marginBottom: '16px' }}>
                  <span style={aiMark}>✦</span>
                  <div style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#3a342c' }}>
                    Done — I drafted a one-pager (overview, why-now, approach, success metric) into the idea on the left. It reads as
                    promote-ready. Want me to turn it into a project with tasks?
                  </div>
                </div>
              </>
            )}
          </div>
          {/* quick-action chips */}
          <div style={{ padding: '13px 18px 16px', borderTop: '1px solid #ece5d8' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: '9.5px', letterSpacing: '0.06em', color: '#b3a892', marginBottom: '9px' }}>CO-DEVELOP</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              <span onClick={developIdea} style={{ fontSize: '12.5px', color: '#fff', background: '#5b7a6b', borderRadius: '18px', padding: '7px 13px', cursor: 'pointer' }}>
                Develop into one-pager
              </span>
              <span style={chip}>3 variants</span>
              <span style={chip}>Devil's advocate</span>
              <span style={chip}>How to validate</span>
              <span style={chip}>Similar solutions</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
