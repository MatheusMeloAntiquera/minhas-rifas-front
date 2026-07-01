import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { TrophyIcon, TicketIcon } from './icons';

function initials(user: { name?: string; id: number }): string {
  if (user.name && user.name.trim()) {
    return user.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('');
  }
  return `#${user.id}`;
}

export function Layout() {
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">
            <img src="/favicon.svg" className="brand-logo" alt="" />
            Minhas Rifas
          </Link>

          <nav className="nav-links">
            <NavLink to="/rifas" className="nav-link">
              <span className="label">Rifas</span>
            </NavLink>
            <NavLink to="/tickets" className="nav-link">
              <span className="label">Meus tickets</span>
            </NavLink>
          </nav>

          <div className="nav-spacer" />

          {user && (
            <button
              className="nav-user"
              onClick={() => navigate('/perfil')}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              title="Ver perfil"
            >
              <span>{user.name || `Usuário #${user.id}`}</span>
              <span className="avatar">{initials(user)}</span>
            </button>
          )}
        </div>
      </header>

      <Outlet />

      <footer style={{ textAlign: 'center', padding: '20px', color: 'var(--ink-400)', fontSize: '0.82rem' }}>
        Minhas Rifas · consumindo{' '}
        <TrophyIcon width={13} height={13} style={{ verticalAlign: '-2px' }} /> minhas-rifas-api
        {' · '}
        <TicketIcon width={13} height={13} style={{ verticalAlign: '-2px' }} />
      </footer>
    </div>
  );
}
