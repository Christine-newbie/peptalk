import Link from 'next/link'

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f8faf9',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '500', color: '#0f1a15' }}>
          Pep <em style={{ color: '#1a7a5e' }}>Talk</em>
        </h1>
        <p style={{ color: '#7a9488', marginTop: '8px' }}>
          Anonym feedback för bättre prestationer
        </p>
      </div>
      <div style={{
        background: '#fff',
        border: '0.5px solid #dde8e3',
        borderRadius: '16px',
        padding: '32px',
        width: '100%',
        maxWidth: '400px'
      }}>
        <Link href="/register" style={{
          display: 'block',
          width: '100%',
          background: '#1a7a5e',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '12px',
          fontSize: '14px',
          fontWeight: '500',
          textAlign: 'center',
          textDecoration: 'none',
          marginBottom: '12px'
        }}>
          Skapa konto
        </Link>
        <Link href="/login" style={{
          display: 'block',
          width: '100%',
          background: 'none',
          color: '#0f1a15',
          border: '0.5px solid #dde8e3',
          borderRadius: '8px',
          padding: '12px',
          fontSize: '14px',
          textAlign: 'center',
          textDecoration: 'none'
        }}>
          Logga in
        </Link>
      </div>
    </main>
  )
}