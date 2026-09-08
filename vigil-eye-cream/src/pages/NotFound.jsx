import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="This page doesn't exist." path="/404" noindex />
      <section style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'var(--ink)', color: 'var(--mist)', padding: '80px 24px' }}>
        <h1 style={{ color: 'var(--paper)', fontSize: '2.4rem' }}>This page rested too long.</h1>
        <p style={{ marginTop: 12, color: 'var(--mist-dim)' }}>We couldn't find what you were looking for.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 28 }}>Back to Vigil</Link>
      </section>
    </>
  )
}
