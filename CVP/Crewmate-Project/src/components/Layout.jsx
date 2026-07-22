import { Database, Home, Image, Plus, Rocket } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { isSupabaseConfigured } from '../services/crewService'

const links = [
  { to: '/', label: 'Command', icon: Home, end: true },
  { to: '/create', label: 'Create', icon: Plus },
  { to: '/gallery', label: 'Gallery', icon: Image },
]

function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/">
          <span className="brand-icon"><Rocket size={22} /></span>
          <span><strong>Crew Forge</strong><small>Ship roster console</small></span>
        </NavLink>

        <nav aria-label="Primary navigation">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink to={to} end={end} key={to}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="database-status">
          <Database size={17} />
          <span><strong>{isSupabaseConfigured ? 'Supabase online' : 'Local demo mode'}</strong><small>{isSupabaseConfigured ? 'Cloud roster active' : 'Add .env to connect'}</small></span>
        </div>
      </aside>
      <div className="page-shell">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
