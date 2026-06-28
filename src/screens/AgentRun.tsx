import { useStore, type RunTab } from '../store'
import { fonts } from '../theme'

const chip: React.CSSProperties = { fontSize: '12px', color: '#7a715f', background: '#efe9dd', borderRadius: '7px', padding: '3px 10px' }

const planRow = (mark: React.ReactNode, markStyle: React.CSSProperties, title: string, sub: string, subColor: string, last = false): React.ReactNode => (
  <div style={{ display: 'flex', gap: '14px', padding: '13px 4px', borderBottom: last ? undefined : '1px solid #efe9dd' }}>
    <span style={{ width: '22px', height: '22px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0, ...markStyle }}>{mark}</span>
    <div>
      <div style={{ fontSize: '15px', color: subColor === '#a59a86' && title.startsWith('Run full') ? '#6b6257' : undefined }}>{title}</div>
      <div style={{ fontSize: '12.5px', color: subColor, marginTop: '2px' }}>{sub}</div>
    </div>
  </div>
)

const traceRow = (time: string, verb: string, verbColor: string, text: string, rowColor?: string) => (
  <div style={{ display: 'flex', gap: '12px', padding: '7px 16px', color: rowColor }}>
    <span style={{ color: '#a59a86' }}>{time}</span>
    <span style={{ color: verbColor }}>{verb}</span>
    <span>{text}</span>
  </div>
)

const TAB_KEYS: RunTab[] = ['ask', 'plan', 'trace', 'questions', 'result', 'config']

export function AgentRun() {
  const go = useStore((s) => s.go)
  const runTab = useStore((s) => s.runTab)
  const setRunTab = useStore((s) => s.setRunTab)
  const traceOpen = useStore((s) => s.traceOpen)
  const toggleTrace = useStore((s) => s.toggleTrace)
  const configOpen = useStore((s) => s.configOpen)
  const toggleConfig = useStore((s) => s.toggleConfig)

  const rtBg = (k: RunTab) => (runTab === k ? '#5b7a6b' : 'transparent')
  const rtC = (k: RunTab) => (runTab === k ? '#fff' : '#6b6257')
  const tabLabels: Record<RunTab, React.ReactNode> = {
    ask: 'The Ask',
    plan: 'Plan',
    trace: 'Activity',
    questions: (
      <>
        Questions <span style={{ fontSize: '10px', background: '#b07a4a', color: '#fff', borderRadius: '8px', padding: '0 5px' }}>1</span>
      </>
    ),
    result: 'Result',
    config: 'Config',
  }

  return (
    <div className="scroll" style={{ height: '100%', overflow: 'auto' }}>
      <div style={{ maxWidth: '880px', margin: '0 auto', padding: '30px 40px 70px' }}>
        <div onClick={() => go('agents')} style={{ fontSize: '12.5px', color: '#a59a86', cursor: 'pointer', marginBottom: '14px' }}>← Agents</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '11px', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>◆</div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '27px', margin: 0, lineHeight: 1.2 }}>Vendor comparison</h1>
            <div style={{ fontSize: '13px', color: '#a59a86', marginTop: '2px' }}>
              Researcher · started 02:14 · <span style={{ color: '#5b7a6b' }}>running</span>
            </div>
          </div>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '20px', padding: '5px 12px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5b7a6b', animation: 'pulseDot 1.6s ease-in-out infinite' }} />
            Running
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', margin: '14px 0 22px' }}>
          <span onClick={() => go('project')} style={{ ...chip, cursor: 'pointer' }}>⊕ Vendor Selection — Q3</span>
          <span style={chip}>🔧 6 tools</span>
          <span style={chip}>⚙ instructions v4</span>
        </div>

        {/* CHANNEL TABS */}
        <div style={{ display: 'flex', gap: '3px', background: '#f3efe6', border: '1px solid #e7e0d3', borderRadius: '11px', padding: '4px', marginBottom: '22px' }}>
          {TAB_KEYS.map((k) => (
            <span
              key={k}
              onClick={() => setRunTab(k)}
              style={{ flex: 1, textAlign: 'center', fontSize: '13px', padding: '7px 6px', borderRadius: '7px', cursor: 'pointer', background: rtBg(k), color: rtC(k) }}
            >
              {tabLabels[k]}
            </span>
          ))}
        </div>

        {/* RESULT */}
        {runTab === 'result' && (
          <div>
            <div style={{ border: '1px solid #cfe0d6', background: '#fbf9f4', borderRadius: '14px', padding: '24px 26px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#7a9082' }}>DELIVERABLE · DRAFT</span>
              </div>
              <h2 style={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: '22px', margin: '0 0 14px' }}>Three finalists, ranked</h2>
              <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#3a342c', margin: '0 0 18px' }}>
                From eight candidates I shortlisted three. <strong>Meridian Cloud</strong> is the balanced pick — best security posture at
                mid-tier pricing. <strong>Northwind</strong> wins on price but carries delivery risk. <strong>Atlas</strong> is the most
                capable but over-scoped for Q3.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f3efe6', borderRadius: '10px', padding: '11px 14px' }}>
                  <span style={{ fontFamily: fonts.serif, fontSize: '17px', color: '#5b7a6b' }}>1</span>
                  <span style={{ flex: 1, fontSize: '14.5px', fontWeight: 500 }}>Meridian Cloud</span>
                  <span style={{ fontSize: '12px', color: '#5b7a6b' }}>Balanced · recommend</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f7f4ee', borderRadius: '10px', padding: '11px 14px' }}>
                  <span style={{ fontFamily: fonts.serif, fontSize: '17px', color: '#a59a86' }}>2</span>
                  <span style={{ flex: 1, fontSize: '14.5px' }}>Northwind Systems</span>
                  <span style={{ fontSize: '12px', color: '#a59a86' }}>Lowest cost</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f7f4ee', borderRadius: '10px', padding: '11px 14px' }}>
                  <span style={{ fontFamily: fonts.serif, fontSize: '17px', color: '#a59a86' }}>3</span>
                  <span style={{ flex: 1, fontSize: '14.5px' }}>Atlas Data Co.</span>
                  <span style={{ fontSize: '12px', color: '#a59a86' }}>Most features</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13.5px', fontWeight: 500, padding: '9px 16px', borderRadius: '9px', cursor: 'pointer' }}>Save as note</button>
                <button style={{ border: '1px solid #d9cfbb', background: '#fbf9f4', color: '#5a5346', fontFamily: 'inherit', fontSize: '13.5px', padding: '9px 16px', borderRadius: '9px', cursor: 'pointer' }}>Turn into memo</button>
              </div>
            </div>
            <p style={{ fontSize: '12.5px', color: '#a59a86', margin: '14px 2px 0' }}>
              ⚑ This result is still provisional — Researcher is finishing the deep-dive after your answer.
            </p>
          </div>
        )}

        {/* ASK */}
        {runTab === 'ask' && (
          <div style={{ border: '1px solid #e7e0d3', background: '#fbf9f4', borderRadius: '14px', padding: '24px 26px' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#a59a86', marginBottom: '12px' }}>ORIGINAL REQUEST · FROM MATTHIAS</div>
            <p style={{ fontFamily: fonts.serif, fontSize: '18px', lineHeight: 1.7, color: '#2b2922', margin: 0 }}>
              “Compare the vendors on our longlist for the Q3 selection. Weigh security, price, and delivery risk. Narrow to a shortlist
              of three and tell me which you'd prioritize — flag anything you need from me.”
            </p>
            <div style={{ display: 'flex', gap: '7px', marginTop: '18px' }}>
              <span style={chip}>⊕ Vendor Selection — Q3</span>
              <span style={chip}>Created 28 Jun · 02:14</span>
            </div>
          </div>
        )}

        {/* PLAN */}
        {runTab === 'plan' && (
          <div>
            {planRow('✓', { background: '#5b7a6b', color: '#fff' }, 'Gather the longlist (8 vendors) from the project', 'done', '#a59a86')}
            {planRow('✓', { background: '#5b7a6b', color: '#fff' }, 'Score each on security, price, delivery risk', 'done', '#a59a86')}
            {planRow('✓', { background: '#5b7a6b', color: '#fff' }, 'Narrow to three finalists', 'done', '#a59a86')}
            {planRow('?', { background: '#fbf9f4', border: '1.5px solid #b07a4a', color: '#b07a4a' }, 'Ask which finalist to deep-dive first', 'waiting on you', '#b07a4a')}
            <div style={{ display: 'flex', gap: '14px', padding: '13px 4px' }}>
              <span style={{ width: '22px', height: '22px', borderRadius: '50%', border: '1.5px solid #d9cfbb', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '15px', color: '#6b6257' }}>Run full cost-and-risk deep-dive & draft memo</div>
                <div style={{ fontSize: '12.5px', color: '#a59a86', marginTop: '2px' }}>queued</div>
              </div>
            </div>
          </div>
        )}

        {/* ACTIVITY / TRACE */}
        {runTab === 'trace' && (
          <div>
            <p style={{ fontSize: '13px', color: '#a59a86', margin: '0 0 14px' }}>
              The full step-by-step trace — tool calls, sources, intermediate reasoning. Collapsed by default to keep things calm.
            </p>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '12px', overflow: 'hidden' }}>
              <div onClick={toggleTrace} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '13px 16px', cursor: 'pointer', background: '#fbf9f4' }}>
                <span style={{ fontFamily: fonts.mono, fontSize: '11px', color: '#5b7a6b' }}>{traceOpen ? '▾' : '▸'}</span>
                <span style={{ fontSize: '13.5px', fontWeight: 500 }}>42 steps · 6 tools · 18 sources</span>
                <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#a59a86' }}>tap to {traceOpen ? 'collapse' : 'expand'}</span>
              </div>
              {traceOpen && (
                <div style={{ borderTop: '1px solid #ece5d8', padding: '6px 0', fontFamily: fonts.mono, fontSize: '12px', color: '#5a5346' }}>
                  {traceRow('02:14', 'search', '#5b7a6b', '"enterprise vendor longlist Q3" → 8 results')}
                  {traceRow('02:16', 'fetch', '#5b7a6b', 'Northwind SOC2 report · pricing sheet')}
                  {traceRow('02:19', 'fetch', '#5b7a6b', 'Meridian security whitepaper (44 pp)')}
                  {traceRow('02:23', 'score', '#b07a4a', 'weighted matrix · security 40 / price 30 / risk 20 / features 10')}
                  {traceRow('02:31', 'rank', '#5b7a6b', 'shortlist → [Meridian, Northwind, Atlas]')}
                  {traceRow('02:33', 'ask', '#b07a4a', 'surfaced question to Needs You', '#b07a4a')}
                </div>
              )}
            </div>
          </div>
        )}

        {/* QUESTIONS */}
        {runTab === 'questions' && (
          <div style={{ border: '1px solid #e7d8c4', background: '#fdf8ef', borderRadius: '14px', padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#b07a4a' }} />
              <span style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#b07a4a' }}>OPEN QUESTION · MIRRORED TO NEEDS YOU</span>
            </div>
            <p style={{ fontFamily: fonts.serif, fontSize: '18px', lineHeight: 1.6, color: '#2b2922', margin: '0 0 16px' }}>
              Which finalist should I deep-dive first — Northwind, Meridian, or Atlas?
            </p>
            <button onClick={() => go('needsyou')} style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13.5px', fontWeight: 500, padding: '9px 16px', borderRadius: '9px', cursor: 'pointer' }}>
              Answer in Needs You →
            </button>
          </div>
        )}

        {/* CONFIG */}
        {runTab === 'config' && (
          <div>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '13px', overflow: 'hidden', marginBottom: '18px' }}>
              <div style={{ display: 'flex', padding: '13px 16px', borderBottom: '1px solid #efe9dd' }}>
                <span style={{ width: '130px', fontSize: '13px', color: '#a59a86' }}>Agent</span>
                <span style={{ fontSize: '13.5px' }}>Researcher</span>
              </div>
              <div style={{ display: 'flex', padding: '13px 16px', borderBottom: '1px solid #efe9dd' }}>
                <span style={{ width: '130px', fontSize: '13px', color: '#a59a86' }}>Model</span>
                <span style={{ fontSize: '13.5px' }}>Claude · reasoning tier</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '13px 16px', borderBottom: '1px solid #efe9dd' }}>
                <span style={{ width: '130px', fontSize: '13px', color: '#a59a86' }}>Runtime</span>
                <div style={{ display: 'flex', gap: '3px', background: '#f3efe6', border: '1px solid #e7e0d3', borderRadius: '9px', padding: '3px' }}>
                  <span style={{ fontSize: '12px', padding: '4px 11px', borderRadius: '6px', background: '#5b7a6b', color: '#fff' }}>Local</span>
                  <span style={{ fontSize: '12px', padding: '4px 11px', borderRadius: '6px', color: '#7a715f' }}>Remote</span>
                  <span style={{ fontSize: '12px', padding: '4px 11px', borderRadius: '6px', color: '#7a715f' }}>API</span>
                </div>
                <span style={{ marginLeft: '12px', fontSize: '12px', color: '#a59a86' }}>runs on your subscription</span>
              </div>
              <div style={{ display: 'flex', padding: '13px 16px' }}>
                <span style={{ width: '130px', fontSize: '13px', color: '#a59a86' }}>Tools</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Web search', 'Fetch', 'Files', 'Project read'].map((t) => (
                    <span key={t} style={{ fontSize: '11.5px', color: '#7a715f', background: '#efe9dd', borderRadius: '6px', padding: '2px 9px' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ border: '1px solid #e7e0d3', borderRadius: '13px', overflow: 'hidden' }}>
              <div onClick={toggleConfig} style={{ display: 'flex', alignItems: 'center', gap: '11px', padding: '14px 16px', cursor: 'pointer', background: '#fbf9f4' }}>
                <span style={{ fontFamily: fonts.mono, fontSize: '11px', color: '#5b7a6b' }}>{configOpen ? '▾' : '▸'}</span>
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Instructions</span>
                <span style={{ fontFamily: fonts.mono, fontSize: '11px', color: '#5b7a6b', background: '#eef2ec', borderRadius: '6px', padding: '2px 8px' }}>v4</span>
                <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#a59a86' }}>view · diff vs v3</span>
              </div>
              {configOpen && (
                <div style={{ borderTop: '1px solid #ece5d8', padding: '18px 20px', background: '#fbfaf6', fontFamily: fonts.serif, fontSize: '15px', lineHeight: 1.75, color: '#3a342c' }}>
                  You are Researcher. Compare options rigorously and show your work. Always weight criteria explicitly and surface
                  trade-offs rather than hiding them. When a judgement call would materially change the recommendation,{' '}
                  <span style={{ background: '#eef2ec', borderRadius: '4px', padding: '0 4px' }}>stop and ask the user</span> instead of
                  guessing. Prefer primary sources; cite everything. Deliver a clean ranked shortlist with a one-line rationale each.
                </div>
              )}
            </div>
            <div style={{ marginTop: '22px', border: '1px dashed #d9cfbb', borderRadius: '13px', padding: '18px 20px', background: '#fbf9f4' }}>
              <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#a59a86', marginBottom: '12px' }}>LAUNCH A NEW RUN</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '13px', color: '#5a5346', background: '#f3efe6', border: '1px solid #e7e0d3', borderRadius: '9px', padding: '8px 12px' }}>Researcher ▾</span>
                <span style={{ fontSize: '13px', color: '#5a5346', background: '#f3efe6', border: '1px solid #e7e0d3', borderRadius: '9px', padding: '8px 12px' }}>Local ▾</span>
                <span style={{ fontSize: '13px', color: '#a59a86', flex: 1, minWidth: '140px' }}>+ instruction override…</span>
                <button style={{ border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '13.5px', fontWeight: 500, padding: '9px 18px', borderRadius: '9px', cursor: 'pointer' }}>Run</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
