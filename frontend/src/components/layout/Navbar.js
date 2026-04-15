import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Moon, Sun, Menu, X, Zap, LayoutDashboard, Route, BookOpen, Brain, User, LogOut } from 'lucide-react';

const NAV = [
  { to: '/dashboard',      label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/analyze',        label: 'Gap Analysis', icon: Brain },
  { to: '/recommendations',label: 'Courses',      icon: BookOpen },
  { to: '/roadmap',        label: 'Roadmap',      icon: Route },
  { to: '/quiz',           label: 'Quiz',         icon: Brain },
];

export default function Navbar() {
  const { user, logout, theme, toggleTheme } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(13,15,26,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to={user ? '/dashboard' : '/'} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Skill<span style={{ color: 'var(--accent-light)' }}>Bridge</span>
          </span>
        </Link>

        {/* Desktop nav */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hide-mobile">
            {NAV.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px', borderRadius: 8, textDecoration: 'none',
                fontSize: '0.87rem', fontWeight: 500, transition: 'var(--transition)',
                color: pathname === to ? 'var(--accent-light)' : 'var(--text-secondary)',
                background: pathname === to ? 'rgba(99,102,241,0.12)' : 'transparent',
              }}>
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </div>
        )}

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn btn-ghost btn-sm" onClick={toggleTheme} style={{ padding: '8px' }}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {user ? (
            <>
              <Link to="/profile" className="btn btn-ghost btn-sm" style={{ gap: 6 }}>
                <User size={15} />
                <span className="hide-mobile">{user.name?.split(' ')[0]}</span>
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}><LogOut size={15} /></button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}
          {/* Mobile menu */}
          {user && (
            <button className="btn btn-ghost btn-sm" onClick={() => setOpen(!open)} style={{ padding: '8px' }}>
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {open && user && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '12px 0' }}>
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 16px', textDecoration: 'none',
              color: pathname === to ? 'var(--accent-light)' : 'var(--text-secondary)',
              background: pathname === to ? 'rgba(99,102,241,0.08)' : 'transparent',
            }}>
              <Icon size={16} />{label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
