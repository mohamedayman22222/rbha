import { NavLink } from 'react-router-dom';
import { Wallet, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Sidebar({ links, open, onClose }) {
  const { signOut, unreadCount } = useApp();

  return (
    <>
      <div className={`sidebar-scrim ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="logo-mark"><Wallet size={18} /></div>
          <strong>ربحة</strong>
        </div>
        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <link.icon size={18} />
              <span>{link.label}</span>
              {link.showBadge && unreadCount > 0 && <span className="badge-dot">{unreadCount}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <button className="sidebar-link" style={{ width: '100%', background: 'none', border: 'none' }} onClick={signOut}>
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}
