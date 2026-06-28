import { useStore } from '../store'
import { fonts } from '../theme'

const highlight: React.CSSProperties = { background: '#fdeede', borderBottom: '2px solid #d99a32', padding: '1px 2px' }

const COMMENTS: { anchor: string; text: string }[] = [
  { anchor: 'twelve (12) months', text: 'Consider 24 months — our standard initial term. 12m triggers renegotiation mid-rollout.' },
  { anchor: 'ninety (90) days', text: '90 days is long for convenience termination. Suggest 60 days to match our other vendor MSAs.' },
  { anchor: 'work performed…', text: 'Clarify whether this includes work-in-progress not yet delivered. Add a definition.' },
  { anchor: 'fees paid in the preceding 6 months', text: 'Liability cap tied to 6 months is low. Our policy is 12 months of fees — flag to Legal.' },
  { anchor: 'industry-standard security controls', text: 'Too vague. Reference SOC 2 Type II and ISO 27001 explicitly.' },
  { anchor: 'without undue delay', text: 'Specify a hard deadline — “within 72 hours of discovery” — to be enforceable.' },
]

export function Outbox() {
  const go = useStore((s) => s.go)
  const comments = useStore((s) => s.comments)
  const posted = useStore((s) => s.posted)
  const approveComment = useStore((s) => s.approveComment)
  const rejectComment = useStore((s) => s.rejectComment)
  const postComments = useStore((s) => s.postComments)

  const approvedCount = comments.filter((c) => c.status === 'approved').length
  const rejectedCount = comments.filter((c) => c.status === 'rejected').length
  const pendingCount = comments.filter((c) => c.status === 'pending').length
  const postBtnBg = approvedCount > 0 ? '#5b7a6b' : '#bcb3a0'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '22px 34px 16px', flexShrink: 0, borderBottom: '1px solid #ece5d8' }}>
        <div onClick={() => go('needsyou')} style={{ fontSize: '12.5px', color: '#a59a86', cursor: 'pointer', marginBottom: '10px' }}>← Needs You</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div>
            <h1 style={{ fontFamily: fonts.serif, fontWeight: 500, fontSize: '25px', margin: 0, lineHeight: 1.2 }}>Outbox · Contract_v3.docx</h1>
            <div style={{ fontSize: '13px', color: '#a59a86', marginTop: '3px' }}>
              Doc Reviewer drafted 6 comments · approve before they're posted to the document
            </div>
          </div>
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#8a8170', background: '#efe9dd', borderRadius: '20px', padding: '5px 12px' }}>
            Propose → Review → Execute
          </span>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* DOCUMENT */}
        <div className="scroll" style={{ flex: 1, overflow: 'auto', padding: '34px 44px', borderRight: '1px solid #ece5d8' }}>
          <div style={{ maxWidth: '560px', fontFamily: fonts.serif, color: '#2b2922' }}>
            <div style={{ fontFamily: fonts.sans, fontSize: '11px', letterSpacing: '0.06em', color: '#a59a86', marginBottom: '18px' }}>
              MASTER SERVICES AGREEMENT · v3 · DRAFT
            </div>
            <h2 style={{ fontWeight: 600, fontSize: '22px', margin: '0 0 16px' }}>4. Term & Termination</h2>
            <p style={{ fontSize: '16px', lineHeight: 1.85, margin: '0 0 16px' }}>
              This Agreement shall commence on the Effective Date and continue for an initial term of{' '}
              <span style={highlight}>twelve (12) months</span>, renewing automatically unless either party gives notice.
            </p>
            <p style={{ fontSize: '16px', lineHeight: 1.85, margin: '0 0 16px' }}>
              Either party may terminate for convenience upon <span style={highlight}>ninety (90) days</span> written notice. The Vendor
              shall be entitled to payment for all <span style={highlight}>work performed up to the termination date</span>.
            </p>
            <h2 style={{ fontWeight: 600, fontSize: '22px', margin: '26px 0 16px' }}>5. Liability</h2>
            <p style={{ fontSize: '16px', lineHeight: 1.85, margin: '0 0 16px' }}>
              The Vendor's total liability shall not exceed <span style={highlight}>the fees paid in the preceding 6 months</span>. Neither
              party shall be liable for indirect or consequential damages.
            </p>
            <h2 style={{ fontWeight: 600, fontSize: '22px', margin: '26px 0 16px' }}>6. Data & Security</h2>
            <p style={{ fontSize: '16px', lineHeight: 1.85, margin: '0 0 16px' }}>
              The Vendor shall maintain <span style={highlight}>industry-standard security controls</span> and notify the Client of any
              breach <span style={highlight}>without undue delay</span>.
            </p>
          </div>
        </div>

        {/* COMMENT RAIL */}
        <div className="scroll" style={{ width: '380px', flexShrink: 0, overflow: 'auto', padding: '24px 22px', background: '#f7f4ee' }}>
          <div style={{ fontFamily: fonts.mono, fontSize: '10px', letterSpacing: '0.06em', color: '#b3a892', marginBottom: '14px' }}>DRAFTED COMMENTS · 6</div>

          {comments.map((c, i) => {
            const rowBg = c.status === 'approved' ? '#eef2ec' : c.status === 'rejected' ? '#f4ece8' : '#fbf9f4'
            const statusLabel = c.status === 'approved' ? 'Approved' : c.status === 'rejected' ? 'Rejected' : ''
            const statusColor = c.status === 'approved' ? '#5b7a6b' : '#b06245'
            const pending = c.status === 'pending'
            return (
              <div key={c.id} style={{ background: rowBg, border: '1px solid #e7e0d3', borderRadius: '12px', padding: '14px 15px', marginBottom: '11px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' }}>◆</div>
                  <span style={{ fontSize: '12px', color: '#7a715f' }}>on “{COMMENTS[i].anchor}”</span>
                </div>
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#3a342c', margin: '0 0 12px' }}>{COMMENTS[i].text}</p>
                {pending && (
                  <div style={{ display: 'flex', gap: '7px' }}>
                    <button onClick={() => approveComment(c.id)} style={{ flex: 1, border: 'none', background: '#5b7a6b', color: '#fff', fontFamily: 'inherit', fontSize: '12.5px', fontWeight: 500, padding: '7px', borderRadius: '8px', cursor: 'pointer' }}>Approve</button>
                    <button style={{ border: '1px solid #d9cfbb', background: '#fbf9f4', color: '#5a5346', fontFamily: 'inherit', fontSize: '12.5px', padding: '7px 11px', borderRadius: '8px', cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => rejectComment(c.id)} style={{ border: '1px solid #d9cfbb', background: '#fbf9f4', color: '#b06245', fontFamily: 'inherit', fontSize: '12.5px', padding: '7px 11px', borderRadius: '8px', cursor: 'pointer' }}>Reject</button>
                  </div>
                )}
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: statusColor }}>{statusLabel}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* POST BAR */}
      <div style={{ flexShrink: 0, borderTop: '1px solid #ece5d8', background: '#faf7f1', padding: '14px 34px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        {!posted && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', width: '100%' }}>
            <span style={{ fontSize: '13.5px', color: '#5a5346' }}>
              <span style={{ color: '#5b7a6b', fontWeight: 600 }}>{approvedCount}</span> approved ·{' '}
              <span style={{ color: '#b06245' }}>{rejectedCount}</span> rejected · {pendingCount} pending
            </span>
            <button onClick={postComments} style={{ marginLeft: 'auto', border: 'none', background: postBtnBg, color: '#fff', fontFamily: 'inherit', fontSize: '14px', fontWeight: 500, padding: '11px 22px', borderRadius: '10px', cursor: 'pointer' }}>
              Post {approvedCount} approved comments to document
            </button>
          </div>
        )}
        {posted && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', width: '100%' }}>
            <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#5b7a6b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px' }}>✓</span>
            <span style={{ fontSize: '14px', color: '#3a4d42', fontWeight: 500 }}>{approvedCount} comments posted to Contract_v3.docx.</span>
            <span style={{ fontSize: '13px', color: '#a59a86' }}>{rejectedCount} rejected drafts discarded.</span>
            <button onClick={() => go('needsyou')} style={{ marginLeft: 'auto', border: '1px solid #d9cfbb', background: '#fbf9f4', color: '#5a5346', fontFamily: 'inherit', fontSize: '13px', padding: '8px 15px', borderRadius: '9px', cursor: 'pointer' }}>
              Back to Needs You →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
