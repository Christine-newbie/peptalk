'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
      } else {
        setUser(user)
      }
    }
    getUser()
  }, [])

  if (!user) return null

  const name = user.user_metadata?.full_name || user.email
  const initials = name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <main style={{
      minHeight: '100vh',
      background: '#f8faf9',
      fontFamily: 'sans-serif'
    }}>
      <div style={{
        background: '#fff',
        borderBottom: '0.5px solid #dde8e3',
        padding: '14px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h1 style={{ fontSize: '16px', fontWeight: '500', color: '#0f1a15' }}>
          Pep <em style={{ color: '#1a7a5e' }}>Talk</em>
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '30px', height: '30px', borderRadius: '50%',
            background: '#e6f4ef', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '11px', fontWeight: '500', color: '#1a7a5e'
          }}>
            {initials}
          </div>
          <span style={{ fontSize: '13px', color: '#3d5248' }}>{name}</span>
          <button
            onClick={async () => { await supabase.auth.signOut(); router.push('/') }}
            style={{ fontSize: '12px', color: '#7a9488', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '8px' }}
          >
            Logga ut
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px' }}>
        <p style={{ fontSize: '11px', fontWeight: '500', color: '#1a7a5e', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>Välkommen</p>
        <h2 style={{ fontSize: '24px', fontWeight: '500', marginBottom: '4px' }}>Hej, {name.split(' ')[0]}!</h2>
        <p style={{ fontSize: '14px', color: '#7a9488', marginBottom: '32px' }}>Din Pep Talk-dashboard är redo.</p>

        <div style={{
          background: '#fff',
          border: '0.5px solid #dde8e3',
          borderRadius: '16px',
          padding: '24px'
        }}>
          <p style={{ fontSize: '13px', color: '#7a9488', marginBottom: '16px' }}>Din unika feedbacklänk</p>
          <div style={{
            background: '#f8faf9',
            border: '0.5px solid #dde8e3',
            borderRadius: '8px',
            padding: '10px 14px',
            fontFamily: 'monospace',
            fontSize: '13px',
            color: '#3d5248',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <span>peptalk.io/f/<strong style={{ color: '#1a7a5e' }}>{initials.toLowerCase()}-{user.id.slice(0, 6)}</strong></span>
            <button
              onClick={() => navigator.clipboard.writeText(`peptalk.io/f/${initials.toLowerCase()}-${user.id.slice(0, 6)}`)}
              style={{ background: '#e6f4ef', border: 'none', borderRadius: '6px', padding: '4px 10px', fontSize: '11px', color: '#0f6e56', fontWeight: '500', cursor: 'pointer' }}
            >
              Kopiera
            </button>
          </div>
          <button style={{
            width: '100%', background: '#1a7a5e', color: '#fff',
            border: 'none', borderRadius: '8px', padding: '12px',
            fontSize: '14px', fontWeight: '500', cursor: 'pointer'
          }}>
            Bjud in feedback-givare →
          </button>
        </div>
      </div>
    </main>
  )
}