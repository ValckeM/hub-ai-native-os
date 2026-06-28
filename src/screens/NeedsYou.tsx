import { useStore } from '../store'
import { fonts } from '../theme'

export function NeedsYou() {
  const go = useStore((s) => s.go)
  const selectNeeds = useStore((s) => s.selectNeeds)
  const answerQuestion = useStore((s) => s.answerQuestion)
  const needsSel = useStore((s) => s.needsSel)
  const qAnswered = useStore((s) => s.qAnswered)

  const goNotes = () => go('notes')
  const goTasks = () => go('tasks')
  const openOutbox = () => go('outbox')
  const openRun = () => go('agentrun')

  const nsQ = needsSel === 'q'
  const nsMemo = needsSel === 'memo'
  const nsComments = needsSel === 'comments'
  const nsReply = needsSel === 'reply'
  const nsVoice = needsSel === 'voice'
  const qNotAnswered = !qAnswered

  const nsBg = {
    q: nsQ ? '#f3efe6' : 'transparent',
    memo: nsMemo ? '#f3efe6' : 'transparent',
    comments: nsComments ? '#f3efe6' : 'transparent',
    reply: nsReply ? '#f3efe6' : 'transparent',
    voice: nsVoice ? '#f3efe6' : 'transparent',
  }

  const dot: React.CSSProperties = { width: '9px', height: '9px', borderRadius: '50%', flexShrink: 0, marginTop: '4px' }
  const metaMono: React.CSSProperties = {
    fontFamily: fonts.mono,
    fontSize: '10.5px',
    letterSpacing: '0.04em',
    color: '#a59a86',
    marginTop: '6px',
  }
  const kicker = (color = '#a59a86'): React.CSSProperties => ({
    fontFamily: fonts.mono,
    fontSize: '11px',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color,
  })
  const primaryBtn: React.CSSProperties = {
    border: 'none',
    background: '#5b7a6b',
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 500,
    padding: '11px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
  }
  const secondaryBtn: React.CSSProperties = {
    border: '1px solid #d9cfbb',
    background: '#fbf9f4',
    color: '#5a5346',
    fontFamily: 'inherit',
    fontSize: '14px',
    padding: '11px 18px',
    borderRadius: '10px',
    cursor: 'pointer',
  }

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {/* LIST */}
      <div className="scroll" style={{ width: '418px', flexShrink: 0, borderRight: '1px solid #ece5d8', overflow: 'auto' }}>
        <div style={{ padding: '26px 26px 14px' }}>
          <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '30px', margin: '0 0 4px' }}>Needs you</h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#a59a86' }}>
            Everything waiting on a decision — one queue, keyboard-navigable.
          </p>
        </div>
        <div
          onClick={() => selectNeeds('q')}
          style={{ display: 'flex', gap: '13px', padding: '15px 26px', borderTop: '1px solid #efe9dd', cursor: 'pointer', background: nsBg.q }}
        >
          <span style={{ ...dot, background: '#b07a4a' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Researcher needs a decision</div>
            <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Which vendor should I prioritize for the deep-dive?</div>
            <div style={metaMono}>AGENT QUESTION · 12M</div>
          </div>
        </div>
        <div
          onClick={() => selectNeeds('memo')}
          style={{ display: 'flex', gap: '13px', padding: '15px 26px', borderTop: '1px solid #efe9dd', cursor: 'pointer', background: nsBg.memo }}
        >
          <span style={{ ...dot, background: '#5b7a6b' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Vendor recommendation memo</div>
            <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Researcher pre-drafted it — ready for your review.</div>
            <div style={metaMono}>REVIEW DRAFT · 1H</div>
          </div>
        </div>
        <div
          onClick={() => selectNeeds('comments')}
          style={{ display: 'flex', gap: '13px', padding: '15px 26px', borderTop: '1px solid #efe9dd', cursor: 'pointer', background: nsBg.comments }}
        >
          <span style={{ ...dot, background: '#8a8170' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>6 drafted comments on Contract_v3.docx</div>
            <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Doc Reviewer wants to post these to the document.</div>
            <div style={metaMono}>OUTBOX APPROVAL · 2H</div>
          </div>
        </div>
        <div
          onClick={() => selectNeeds('reply')}
          style={{ display: 'flex', gap: '13px', padding: '15px 26px', borderTop: '1px solid #efe9dd', cursor: 'pointer', background: nsBg.reply }}
        >
          <span style={{ ...dot, background: '#8a8170' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Reply to Tom De Wilde</div>
            <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Email Triage drafted a reply about the timeline.</div>
            <div style={metaMono}>OUTBOX APPROVAL · 3H</div>
          </div>
        </div>
        <div
          onClick={() => selectNeeds('voice')}
          style={{ display: 'flex', gap: '13px', padding: '15px 26px', borderTop: '1px solid #efe9dd', borderBottom: '1px solid #efe9dd', cursor: 'pointer', background: nsBg.voice }}
        >
          <span style={{ ...dot, background: '#8a8170' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Voice memo to file</div>
            <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>“Idea for vendor scorecard” — Note Filer suggests 3 tasks.</div>
            <div style={metaMono}>QUICK CAPTURE · 4H</div>
          </div>
        </div>
      </div>

      {/* DETAIL */}
      <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '40px 48px' }}>
        {nsQ && (
          <div style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#b07a4a' }} />
              <span style={kicker()}>Agent question · Researcher</span>
            </div>
            <h2 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '27px', margin: '0 0 18px', lineHeight: 1.3 }}>
              Which vendor should I prioritize for the deep-dive?
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#5a5346', margin: '0 0 18px' }}>
              I've narrowed the eight candidates to three finalists. Before I run a full cost-and-risk deep-dive, I'd like your steer on
              which to weight first — they trade off differently:
            </p>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '13px', overflow: 'hidden', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '14px', padding: '15px 18px', background: '#fbf9f4' }}>
                <span style={{ fontFamily: fonts.serif, fontSize: '18px', color: '#5b7a6b', width: '20px' }}>A</span>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Northwind Systems</div>
                  <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Best price, smallest team — some delivery risk.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '14px', padding: '15px 18px', background: '#f3efe6', borderTop: '1px solid #e7e0d3' }}>
                <span style={{ fontFamily: fonts.serif, fontSize: '18px', color: '#5b7a6b', width: '20px' }}>B</span>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Meridian Cloud</div>
                  <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Strongest security posture, mid price. Safe pick.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '14px', padding: '15px 18px', background: '#fbf9f4', borderTop: '1px solid #e7e0d3' }}>
                <span style={{ fontFamily: fonts.serif, fontSize: '18px', color: '#5b7a6b', width: '20px' }}>C</span>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 500 }}>Atlas Data Co.</div>
                  <div style={{ fontSize: '13px', color: '#6b6257', marginTop: '2px' }}>Most features, highest cost. Future-proof.</div>
                </div>
              </div>
            </div>
            {qNotAnswered && (
              <div>
                <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#b3a892', marginBottom: '10px' }}>
                  YOUR ANSWER
                </div>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                  <div onClick={answerQuestion} style={{ flex: 1, border: '1px solid #d9cfbb', borderRadius: '11px', padding: '13px', textAlign: 'center', cursor: 'pointer', background: '#fbf9f4' }}>
                    <div style={{ fontFamily: fonts.serif, fontSize: '16px', color: '#5b7a6b' }}>A</div>
                    <div style={{ fontSize: '12.5px', marginTop: '3px' }}>Northwind</div>
                  </div>
                  <div onClick={answerQuestion} style={{ flex: 1, border: '1.5px solid #5b7a6b', borderRadius: '11px', padding: '13px', textAlign: 'center', cursor: 'pointer', background: '#eef2ec' }}>
                    <div style={{ fontFamily: fonts.serif, fontSize: '16px', color: '#5b7a6b' }}>B</div>
                    <div style={{ fontSize: '12.5px', marginTop: '3px', color: '#3a4d42' }}>Meridian</div>
                  </div>
                  <div onClick={answerQuestion} style={{ flex: 1, border: '1px solid #d9cfbb', borderRadius: '11px', padding: '13px', textAlign: 'center', cursor: 'pointer', background: '#fbf9f4' }}>
                    <div style={{ fontFamily: fonts.serif, fontSize: '16px', color: '#5b7a6b' }}>C</div>
                    <div style={{ fontSize: '12.5px', marginTop: '3px' }}>Atlas</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={answerQuestion} style={primaryBtn}>
                    Send answer to Researcher
                  </button>
                  <button onClick={openRun} style={secondaryBtn}>
                    Open run
                  </button>
                </div>
              </div>
            )}
            {qAnswered && (
              <div style={{ background: '#eef2ec', border: '1px solid #cfe0d6', borderRadius: '13px', padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '8px' }}>
                  <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>
                    ✓
                  </span>
                  <span style={{ fontSize: '14.5px', fontWeight: 600, color: '#3a4d42' }}>Answered — Meridian Cloud (B)</span>
                </div>
                <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: 1.65, color: '#46584c' }}>
                  Researcher has resumed. It's now running the full deep-dive on Meridian and will post the recommendation memo for your
                  review in ~15 min.
                </p>
                <button onClick={openRun} style={{ border: '1px solid #aec6ba', background: '#fbf9f4', color: '#3a4d42', fontFamily: 'inherit', fontSize: '13px', padding: '8px 14px', borderRadius: '9px', cursor: 'pointer' }}>
                  View the run →
                </button>
              </div>
            )}
          </div>
        )}

        {nsMemo && (
          <div style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#5b7a6b' }} />
              <span style={kicker()}>Review draft · Researcher</span>
            </div>
            <h2 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '27px', margin: '0 0 18px' }}>Vendor recommendation memo</h2>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '13px', padding: '22px 24px', background: '#fbf9f4', marginBottom: '20px' }}>
              <div style={{ fontFamily: fonts.serif, fontSize: '17px', fontWeight: 600, marginBottom: '8px' }}>Recommendation: Meridian Cloud</div>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: '#5a5346', margin: 0 }}>
                Meridian balances the strongest security posture with mid-tier pricing and acceptable delivery risk. Northwind is cheaper
                but its small team raises continuity concerns for a Q3 go-live; Atlas is over-scoped for current needs…
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button style={primaryBtn}>Approve</button>
              <button style={secondaryBtn}>Edit</button>
              <button style={secondaryBtn}>Send back</button>
            </div>
          </div>
        )}

        {nsComments && (
          <div style={{ maxWidth: '560px', textAlign: 'center', paddingTop: '40px' }}>
            <div style={{ fontSize: '15px', color: '#6b6257', marginBottom: '18px' }}>
              Doc Reviewer drafted 6 comments on <span style={{ color: '#2b2922' }}>Contract_v3.docx</span> and wants to post them to the
              document.
            </div>
            <button onClick={openOutbox} style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '14px', fontWeight: 500, padding: '11px 22px', borderRadius: '10px', cursor: 'pointer' }}>
              Review the comments →
            </button>
          </div>
        )}

        {nsReply && (
          <div style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#8a8170' }} />
              <span style={kicker()}>Outbox · Email Triage</span>
            </div>
            <h2 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '27px', margin: '0 0 18px' }}>Reply to Tom De Wilde</h2>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '13px', padding: '20px 22px', background: '#fbf9f4', marginBottom: '20px', fontSize: '14px', lineHeight: 1.7, color: '#4a4434' }}>
              <div style={{ color: '#a59a86', fontSize: '12.5px', marginBottom: '10px' }}>To: Tom De Wilde · Re: Project timeline</div>
              Hi Tom,
              <br />
              <br />
              Thanks for the nudge. We're still tracking to the Tuesday shortlist — I'll have the vendor one-pager to you and Sarah by
              Monday EOD. The board update stays on the 9th.
              <br />
              <br />
              Best,
              <br />
              Matthias
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button style={primaryBtn}>Approve &amp; send</button>
              <button style={secondaryBtn}>Edit</button>
            </div>
          </div>
        )}

        {nsVoice && (
          <div style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#8a8170' }} />
              <span style={kicker()}>Quick capture · Note Filer</span>
            </div>
            <h2 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '27px', margin: '0 0 8px' }}>Voice memo · 2 min</h2>
            <p style={{ margin: '0 0 18px', fontSize: '13px', color: '#a59a86' }}>Transcribed from Pocket</p>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '13px', padding: '20px 22px', background: '#fbf9f4', marginBottom: '20px', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: '16px', lineHeight: 1.7, color: '#4a4434' }}>
              “Idea for the vendor selection — build a scorecard with weighted criteria. Security 40%, price 30%, delivery risk 20%,
              features 10%. Ask Researcher to fill it in for the three finalists.”
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={goNotes} style={primaryBtn}>
                File to Vendor Q3
              </button>
              <button onClick={goTasks} style={secondaryBtn}>
                Convert to 3 tasks
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
