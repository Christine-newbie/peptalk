'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'

export default function Register() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    role: 'employee',
    password: '',
    confirmPassword: ''
  })

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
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
        <div style={{ display: 'flex', gap: '6px', marginBottom: '24px' }}>
          {[1,2,3].map(n => (
            <div key={n} style={{
              flex: 1, height: '4px', borderRadius: '2px',
              background: n <= step ? '#1a7a5e' : '#dde8e3',
              transition: 'background 0.2s'
            }}/>
          ))}
        </div>

        {step === 1 && (
          <div>
            <p style={{ fontSize: '11px', fontWeight: '500', color: '#1a7a5e', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>Steg 1</p>
            <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '4px' }}>Din e-post</h2>
            <p style={{ fontSize: '13px', color: '#7a9488', marginBottom: '20px' }}>Används för att logga in</p>
            <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>E-postadress</label>
            <input
              type="email"
              value={form.email}
              onChange={e => update('email', e.target.value)}
              placeholder="anna@foretaget.se"
              style={{ width: '100%', marginBottom: '16px', fontFamily: 'sans-serif' }}
            />
            <button
              onClick={() => form.email && setStep(2)}
              style={{
                width: '100%', background: '#1a7a5e', color: '#fff',
                border: 'none', borderRadius: '8px', padding: '12px',
                fontSize: '14px', fontWeight: '500', cursor: 'pointer'
              }}
            >
              Fortsätt →
            </button>
            <p style={{ textAlign: 'center', fontSize: '12px', color: '#7a9488', marginTop: '16px' }}>
              Har du redan ett konto?{' '}
              <Link href="/login" style={{ color: '#1a7a5e' }}>Logga in</Link>
            </p>
          </div>
        )}

        {step === 2 && (
          <div>
            <p style={{ fontSize: '11px', fontWeight: '500', color: '#1a7a5e', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>Steg 2</p>
            <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '4px' }}>Om dig</h2>
            <p style={{ fontSize: '13px', color: '#7a9488', marginBottom: '20px' }}>Ditt namn syns bara för din chef</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Förnamn</label>
                <input type="text" value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="Anna" style={{ width: '100%', fontFamily: 'sans-serif' }}/>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Efternamn</label>
                <input type="text" value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="Johansson" style={{ width: '100%', fontFamily: 'sans-serif' }}/>
              </div>
            </div>
            <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Avdelning</label>
            <input type="text" value={form.department} onChange={e => update('department', e.target.value)} placeholder="t.ex. Produktutveckling" style={{ width: '100%', marginBottom: '12px', fontFamily: 'sans-serif' }}/>
            <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '8px' }}>Din roll</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px' }}>
              {['employee', 'manager'].map(r => (
                <div key={r} onClick={() => update('role', r)} style={{
                  border: `0.5px solid ${form.role === r ? '#1a7a5e' : '#dde8e3'}`,
                  background: form.role === r ? '#e6f4ef' : '#fff',
                  borderRadius: '8px', padding: '12px', cursor: 'pointer', textAlign: 'center'
                }}>
                  <div style={{ fontSize: '13px', fontWeight: '500' }}>{r === 'employee' ? 'Medarbetare' : 'Chef'}</div>
                  <div style={{ fontSize: '11px', color: '#7a9488', marginTop: '2px' }}>{r === 'employee' ? 'Samla feedback' : 'Se teamets feedback'}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, background: 'none', border: '0.5px solid #dde8e3', borderRadius: '8px', padding: '12px', fontSize: '14px', cursor: 'pointer' }}>← Tillbaka</button>
              <button onClick={() => form.firstName && form.lastName && setStep(3)} style={{ flex: 2, background: '#1a7a5e', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}>Nästa →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p style={{ fontSize: '11px', fontWeight: '500', color: '#1a7a5e', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '6px' }}>Steg 3</p>
            <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '4px' }}>Välj lösenord</h2>
            <p style={{ fontSize: '13px', color: '#7a9488', marginBottom: '20px' }}>Minst 8 tecken</p>
            <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Lösenord</label>
            <input type="password" value={form.password} onChange={e => update('password', e.target.value)} style={{ width: '100%', marginBottom: '12px', fontFamily: 'sans-serif' }}/>
            <label style={{ fontSize: '12px', color: '#7a9488', display: 'block', marginBottom: '4px' }}>Bekräfta lösenord</label>
            <input type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} style={{ width: '100%', marginBottom: '20px', fontFamily: 'sans-serif' }}/>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, background: 'none', border: '0.5px solid #dde8e3', borderRadius: '8px', padding: '12px', fontSize: '14px', cursor: 'pointer' }}>← Tillbaka</button>
              <button
                onClick={async () => {
  if (form.password !== form.confirmPassword) {
    alert('Lösenorden matchar inte!')
    return
  }
  const { error } = await supabase.auth.signUp({
    email: form.email,
    password: form.password,
    options: {
      data: {
        full_name: `${form.firstName} ${form.lastName}`,
        department: form.department,
        role: form.role,
        avatar_initials: `${form.firstName[0]}${form.lastName[0]}`
      }
    }
  })
  if (error) {
    alert('Något gick fel: ' + error.message)
  } else {
    alert('Konto skapat! Välkommen till Pep Talk 🎉')
  }
}}
                style={{ flex: 2, background: '#1a7a5e', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
              >
                Skapa konto
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}