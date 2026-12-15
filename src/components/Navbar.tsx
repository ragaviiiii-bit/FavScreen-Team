import { NavLink } from 'react-router-dom'
import { useAuth } from '../lib/auth'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/movies', label: 'Movies' },
  { to: '/anime', label: 'Anime' },
  { to: '/web-series', label: 'Web Series' },
]

export default function Navbar() {
  const { session } = useAuth()
  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" className="brand">
        <span className="brand-mark" aria-hidden="true">F</span>
        <span>FavScreen</span>
      </NavLink>
      <div className="nav-links" aria-label="Browse categories">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
        ))}
      </div>
      <NavLink to={session ? '/user' : '/login'} className="user-btn">
        {session ? 'User info' : 'Log in'} <span aria-hidden="true">↗</span>
      </NavLink>
    </nav>
  )
}
