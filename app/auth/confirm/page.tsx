'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'

export default function AuthConfirm() {
  const router = useRouter()

  useEffect(() => {
    const handleConfirm = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        const user = session.user
        const initials = (user.user_metadata?.full_name || '')
          .split(' ')
          .map((n: string) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
        const uniqueCode = `${initials.toLowerCase()}-${user.id.slice(0, 6)}`
        await supabase.from('users').upsert({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || '',
          department: user.user_metadata?.department || '',
          role: user.user_metadata?.role || 'employee',
          avatar_initials: initials
        })
        await supabase.from('campaigns').upsert({
          user_id: user.id,
          unique_code: uniqueCode,
          status: 'active'
        })
        router.push('/dashboard')
      } else {
        router.push('/login')
      }
    }
    handleConfirm()
  }, [])

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8faf9', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#e6f4ef', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#1a7a5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <p style={{ fontSize: '16px', fontWeight: '500', color: '#0f1a15', marginBottom: '8px' }}>Bekräftar ditt konto...</p>
        <p style={{ fontSize: '13px', color: '#7a9488' }}>Du skickas vidare automatiskt.</p>
      </div>
    </main>
  )
}