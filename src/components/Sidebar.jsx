import { Link, useLocation } from 'react-router-dom'

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">🔮</span>
        <span className="logo-text">AstroDash</span>
      </div>
      <nav className="sidebar-nav">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          <span className="nav-icon">🏠</span>
          <span>Dashboard</span>
        </Link>
        <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>
          <span className="nav-icon">ℹ️</span>
          <span>About</span>
        </Link>
      </nav>
      <div className="sidebar-footer">
        <p>Nicholas Campos</p>
        <p>Z23649409</p>
      </div>
    </aside>
  )
}

export default Sidebar
