import { NavLink, Link, Outlet } from 'react-router-dom';
import { UserButton } from '@clerk/clerk-react';
import { TrophyIcon, TicketIcon } from './icons';

export function Layout() {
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

          {/* Menu do usuário do Clerk: gerenciar conta e sair. */}
          <UserButton
            userProfileUrl="/perfil"
            userProfileMode="navigation"
            afterSignOutUrl="/entrar"
          />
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
