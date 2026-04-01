'use client'
import { useState, use } from 'react'
import { supabase } from '../../lib/supabase'

const questions = [
  { key: 'contribution', category: 'Goals & Big wins', title: 'Contribution', desc: "You're consistently delivering good quality results, positively impacting outcomes and progress." },
  { key: 'positivity', category: 'Playing rules', title: 'Play with Positivity', desc: 'You are contributing with positive energy, sees opportunities in challenges, and spreads a constructive attitude.' },
  { key: 'team', category: 'Playing rules', title: 'Play as a team', desc: 'You are collaborating generously, listens actively, and puts the team before yourself.' },
  { key: 'win', category: 'Playing rules', title: 'Play to win', desc: 'Drives results with focus and ambition, challenges themselves and others to reach the best possible outcomes.' },
  { key: 'confidence', category: 'Playing rules', title: 'Play with confidence', desc: 'Takes initiative, stands behind their ideas, and acts even when the path is uncertain.' },
  { key: 'odds', category: 'Playing rules', title: 'Play the odds', desc: 'Brings fresh perspectives, thinks creatively, and dares to challenge norms when needed.' }
]

export default function FeedbackForm({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params)
  const [scores, setScores] = useState<Record<string, number>>({})
  const [comments, setComments] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [personName, setPersonName] = useState<string>('')

  const setScore = (key: string, val: number) => setScores(prev => ({ ...prev, [key]: val }))
  const setComment = (key: string, val: string) => setComments(prev => ({ ...prev, [key]: val }))

  const handleSubmit = async () => {
    const allAnswered = questions.every(q => scores[q.key])
    if (!allAnswered) { alert('Vänligen betygsätt alla kategorier innan du skickar.'); return }
    setLoading(true)

    const { data: campaign } = await supabase
      .from('campaigns')
      .select('id')
      .eq('unique_code', code)
      .single()

    if (!campaign) { alert('Ogiltig länk.'); setLoading(false); return }

    const { error } = await supabase.from('responses').insert({
      campaign_id: campaign.id,
      score_contribution: scores.contribution,
      score_positivity: scores.positivity,
      score_team: scores.team,
      score_win: scores.win,
      score_confidence: scores.confidence,
      score_odds: scores.odds,
      comment_contribution: comments.contribution || '',
      comment_positivity: comments.positivity || '',
      comment_team: comments.team || '',
      comment_win: comments.win || '',
      comment_confidence: comments.confidence || '',
      comment_odds: comments.odds || '',
    })

    if (error) { alert('Något gick fel. Försök igen.'); setLoading(false) }
    else { setSubmitted(true) }
  }

  const loadPersonName = async () => {
    const { data } = await supabase
      .from('campaigns')
      .select('user_id')
      .eq('unique_code', code)
      .single()
    if (data) {
      const { data: userData } = await supabase
        .from('users')
        .select('full_name')
        .eq('id', data.user_id)
        .single()
      if (userData) setPersonName(userData.full_name)
    }
  }

  if (!personName) { loadPersonName() }

  if (submitted) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8faf9', fontFamily: 'sans-serif', padding: '20px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#e6f4ef', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#1a7a5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: '500', marginBottom: '8px' }}>Tack för din feedback!</h2>
          <p style={{ fontSize: '14px', color: '#7a9488', lineHeight: '1.6' }}>Ditt svar är skickat och helt anonymt. Det hjälper din kollega att växa.</p>
        </div>
      </main>
    )
  }

  return (
    <main style={{ minHeight: '100vh', background: '#f8faf9', fontFamily: 'sans-serif', padding: '20px 0 60px' }}>
      <div style={{ maxWidth: '620px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', padding: '32px 0 24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '500', color: '#0f1a15', marginBottom: '4px' }}>Pep <em style={{ color: '#1a7a5e' }}>Talk</em></h1>
          {personName && (
            <div style={{ background: '#fff', border: '0.5px solid #dde8e3', borderRadius: '12px', padding: '12px 20px', marginTop: '12px', display: 'inline-block' }}>
              <p style={{ fontSize: '13px', color: '#7a9488', margin: '0' }}>Du ger feedback om</p>
              <p style={{ fontSize: '16px', fontWeight: '500', color: '#0f1a15', margin: '4px 0 0' }}>{personName}</p>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#e6f4ef', borderRadius: '8px', padding: '8px 14px', marginBottom: '24px', fontSize: '12px', color: '#0f6e56' }}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
          Din identitet döljs helt — ingen kan koppla svaret till dig
        </div>

        {questions.map((q) => (
          <div key={q.key} style={{ background: '#fff', border: '0.5px solid #dde8e3', borderRadius: '16px', padding: '22px 24px', marginBottom: '12px' }}>
            <div style={{ display: 'inline-block', background: '#eef3f0', color: '#1a7a5e', fontSize: '11px', fontWeight: '500', padding: '3px 10px', borderRadius: '20px', marginBottom: '10px' }}>{q.category}</div>
            <div style={{ fontSize: '15px', fontWeight: '500', marginBottom: '4px' }}>{q.title}</div>
            <div style={{ fontSize: '13px', color: '#7a9488', marginBottom: '14px', lineHeight: '1.5' }}>{q.desc}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#7a9488', marginBottom: '6px' }}>
              <span>1 · Do not agree</span><span>5 · Strongly agree</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => setScore(q.key, n)} style={{ flex: 1, height: '40px', border: `1.5px solid ${scores[q.key] === n ? '#1a7a5e' : '#dde8e3'}`, borderRadius: '8px', background: scores[q.key] === n ? '#1a7a5e' : '#fff', color: scores[q.key] === n ? '#fff' : '#7a9488', fontSize: '14px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.15s' }}>{n}</button>
              ))}
            </div>
            <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Kommentar (valfritt)</label>
            <textarea value={comments[q.key] || ''} onChange={e => setComment(q.key, e.target.value)} placeholder="Berätta mer..." rows={2} style={{ width: '100%', fontFamily: 'sans-serif', fontSize: '13px', border: '0.5px solid #dde8e3', borderRadius: '8px', padding: '8px 12px', resize: 'vertical', background: '#f8faf9' }}/>
          </div>
        ))}

        <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', background: loading ? '#7a9488' : '#1a7a5e', color: '#fff', border: 'none', borderRadius: '8px', padding: '14px', fontSize: '15px', fontWeight: '500', cursor: loading ? 'not-allowed' : 'pointer', marginTop: '8px' }}>
          {loading ? 'Skickar...' : 'Skicka feedback →'}
        </button>
      </div>
    </main>
  )
}