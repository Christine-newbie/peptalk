'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) return
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('Fel e-post eller lösenord. Försök igen.')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f8faf9',
      fontFamily: 'sans-serif',
      padding: '20px'
    }}>
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '500', color: '#0f1a15' }}>
            Pep <em style={{ color: '#1a7a5e' }}>Talk</em>
          </h1>
        </Link>
      </div>

      <div style={{
        background: '#fff',
        border: '0.5px solid #dde8e3',
        borderRadius: '16px',
        padding: '32px',
        width: '100%',
        maxWidth: '420px'
      }}>
        <p style={{ fontSize: '11px', fontWeight: '500', color: '#1a7a5e', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>Välkommen tillbaka</p>
        <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '4px' }}>Logga in</h2>
        <p style={{ fontSize: '13px', color: '#7a9488', marginBottom: '24px' }}>Ange dina uppgifter nedan</p>

        <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>E-postadress</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="anna@foretaget.se"
          style={{ width: '100%', marginBottom: '12px', fontFamily: 'sans-serif' }}
        />

        <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Lösenord</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
          style={{ width: '100%', marginBottom: '20px', fontFamily: 'sans-serif' }}
        />

        {error && (
          <div style={{
            background: '#fdecea',
            border: '0.5px solid #f09595',
            borderRadius: '8px',
            padding: '10px 12px',
            fontSize: '13px',
            color: '#a32d2d',
            marginBottom: '16px'
          }}>
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: '100%',
            background: loading ? '#7a9488' : '#1a7a5e',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '12px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginBottom: '16px'
          }}
        >
          {loading ? 'Loggar in...' : 'Logga in'}
        </button>

        <p style={{ textAlign: 'center', fontSize: '12px', color: '#7a9488' }}>
          Inget konto?{' '}
          <Link href="/register" style={{ color: '#1a7a5e' }}>Skapa konto</Link>
        </p>
      </div>
    </main>
  )
}