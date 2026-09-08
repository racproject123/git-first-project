import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
            <path
              d="M6 32C13 18 24 12 32 12C40 12 51 18 58 32C51 46 40 52 32 52C24 52 13 46 6 32Z"
              fill="none"
              stroke="#e8a33d"
              strokeWidth="3.5"
            />
            <circle cx="32" cy="32" r="9" fill="#e8a33d" />
          </svg>
          Vigil
        </Link>

        <nav className={`nav-links ${open ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/product" onClick={() => setOpen(false)}>The Cream</NavLink>
          {user ? (
            <>
              <NavLink to="/account" onClick={() => setOpen(false)}>My account</NavLink>
              <button className="nav-linklike" onClick={() => { logout(); setOpen(false) }}>
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>Log in</NavLink>
              <Link to="/signup" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
                Shop now
              </Link>
            </>
          )}
        </nav>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
