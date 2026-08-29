import { Menu, Bell, Sun, Moon, Wallet2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatEGP } from '../utils/format';

export default function Topbar({ title, onMenu }) {
  const { user, theme, toggleTheme, unreadCount, role } = useApp();

  const initials = user?.name ? user.name.trim().split(' ').slice(0, 2).map((s) => s[0]).join('') : '؟';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn hamburger" onClick={onMenu} aria-label="فتح القائمة">
          <Menu size={19} />
        </button>
        <span className="topbar-title">{title}</span>
      </div>
      <div className="topbar-right">
        {role === 'user' && (
          <div className="balance-chip">
            <Wallet2 size={16} />
            <span className="chip-label nums">{formatEGP(user?.balance)}</span>
          </div>
        )}
        <button className="icon-btn" onClick={toggleTheme} aria-label="تبديل المظهر">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        {role === 'user' && (
          <Link to="/notifications" className="icon-btn" aria-label="الإشعارات">
            <Bell size={18} />
            {unreadCount > 0 && <span className="dot" />}
          </Link>
        )}
        <Link to={role === 'admin' ? '#' : '/profile'} className="user-chip">
          <div className="avatar">{initials}</div>
        </Link>
      </div>
    </header>
  );
}
