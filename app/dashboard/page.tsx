'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'

const labels: Record<string, string> = {
  contribution: 'Contribution',
  positivity: 'Play with Positivity',
  team: 'Play as a team',
  win: 'Play to win',
  confidence: 'Play with confidence',
  odds: 'Play the odds'
}

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [responses, setResponses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
const [copied, setCopied] = useState(false)
  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      setUser(user)

      const { data: campaign } = await supabase
        .from('campaigns')
        .select('id, unique_code')
        .eq('user_id', user.id)
        .single()

      if (campaign) {
        const { data: resp } = await supabase
          .from('responses')
          .select('*')
          .eq('campaign_id', campaign.id)
        setResponses(resp || [])
      }
      setLoading(false)
    }
    init()
  }, [])

  const avg = (key: string) => {
    if (!responses.length) return 0
    const sum = responses.reduce((a, r) => a + (r[`score_${key}`] || 0), 0)
    return (sum / responses.length).toFixed(1)
  }

  const comments = (key: string) => responses
    .filter(r => r[`comment_${key}`])
    .map(r => r[`comment_${key}`])

  if (!user || loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      Laddar...
    </div>
  )

  const name = user.user_metadata?.full_name || user.email
  const initials = name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
  const uniqueCode = `${initials.toLowerCase()}-${user.id.slice(0, 6)}`

  return (
    <main style={{ minHeight: '100vh', background: '#f8faf9', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#fff', borderBottom: '0.5px solid #dde8e3', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: '16px', fontWeight: '500', color: '#0f1a15' }}>Pep <em style={{ color: '#1a7a5e' }}>Talk</em></h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#e6f4ef', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '500', color: '#1a7a5e' }}>{initials}</div>
          <span style={{ fontSize: '13px', color: '#3d5248' }}>{name}</span>
          <button onClick={async () => { await supabase.auth.signOut(); router.push('/') }} style={{ fontSize: '12px', color: '#7a9488', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '8px' }}>Logga ut</button>
        </div>
      </div>

      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '32px 20px' }}>
        <p style={{ fontSize: '11px', fontWeight: '500', color: '#1a7a5e', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>Din dashboard</p>
        <h2 style={{ fontSize: '22px', fontWeight: '500', marginBottom: '20px' }}>Hej, {name.split(' ')[0]}!</h2>

        <div style={{ background: '#fff', border: '0.5px solid #dde8e3', borderRadius: '16px', padding: '20px 24px', marginBottom: '16px' }}>
          <p style={{ fontSize: '13px', color: '#7a9488', marginBottom: '10px' }}>Din unika feedbacklänk</p>
          <div style={{ background: '#f8faf9', border: '0.5px solid #dde8e3', borderRadius: '8px', padding: '10px 14px', fontFamily: 'monospace', fontSize: '13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>peptalklyko.netlify.app/f/<strong style={{ color: '#1a7a5e' }}>{uniqueCode}</strong></span>
  <button onClick={() => {
  navigator.clipboard.writeText(`peptalklyko.netlify.app/f/${uniqueCode}`)
  setCopied(true)
  setTimeout(() => setCopied(false), 2000)
}} style={{
  background: copied ? '#1a7a5e' : '#e6f4ef',
  border: 'none',
  borderRadius: '6px',
  padding: '4px 10px',
  fontSize: '11px',
  color: copied ? '#fff' : '#0f6e56',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s'
}}>
  {copied ? '✓ Kopierad!' : 'Kopiera'}
</button>
          </div>
        </div>

        {responses.length === 0 ? (
          <div style={{ background: '#fff', border: '0.5px solid #dde8e3', borderRadius: '16px', padding: '32px', textAlign: 'center' }}>
            <p style={{ fontSize: '15px', fontWeight: '500', marginBottom: '8px' }}>Inga svar än</p>
            <p style={{ fontSize: '13px', color: '#7a9488' }}>Dela din länk med kollegor för att samla feedback!</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              <div style={{ background: '#e6f4ef', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: '500', color: '#1a7a5e' }}>{responses.length}</div>
                <div style={{ fontSize: '12px', color: '#0f6e56', marginTop: '2px' }}>Svar inkomna</div>
              </div>
              <div style={{ background: '#e6f4ef', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: '500', color: '#1a7a5e' }}>
                  {(Object.keys(labels).reduce((sum, k) => sum + parseFloat(avg(k)), 0) / Object.keys(labels).length).toFixed(1)}
                </div>
                <div style={{ fontSize: '12px', color: '#0f6e56', marginTop: '2px' }}>Snitt totalt</div>
              </div>
            </div>

            <div style={{ background: '#fff', border: '0.5px solid #dde8e3', borderRadius: '16px', padding: '20px 24px', marginBottom: '16px' }}>
              <p style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>Betyg per kategori</p>
              {Object.keys(labels).map(key => (
                <div key={key} style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px' }}>{labels[key]}</span>
                    <span style={{ fontSize: '13px', fontWeight: '500', color: parseFloat(avg(key)) >= 4 ? '#1a7a5e' : '#c47d1a' }}>{avg(key)}</span>
                  </div>
                  <div style={{ height: '6px', background: '#f0f4f2', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '6px', width: `${parseFloat(avg(key)) / 5 * 100}%`, background: parseFloat(avg(key)) >= 4 ? '#5DCAA5' : '#EF9F27', borderRadius: '3px' }}/>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: '#fff', border: '0.5px solid #dde8e3', borderRadius: '16px', padding: '20px 24px' }}>
              <p style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>Anonyma kommentarer</p>
              {Object.keys(labels).map(key => comments(key).map((c, i) => (
                <div key={`${key}-${i}`} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '0.5px solid #f0f4f2' }}>
                  <span style={{ fontSize: '11px', fontWeight: '500', background: '#e6f4ef', color: '#0f6e56', padding: '2px 8px', borderRadius: '20px', marginBottom: '6px', display: 'inline-block' }}>{labels[key]}</span>
                  <p style={{ fontSize: '13px', color: '#3d5248', fontStyle: 'italic', marginTop: '4px', lineHeight: '1.5' }}>"{c}"</p>
                </div>
              )))}
              {Object.keys(labels).every(key => comments(key).length === 0) && (
                <p style={{ fontSize: '13px', color: '#7a9488' }}>Inga kommentarer än.</p>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  )
}