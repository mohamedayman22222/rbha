import { useState } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import {
  LayoutDashboard, ClipboardList, ListChecks, WalletCards,
  Banknote, Users, Bell, UserRound, Settings,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useApp } from '../context/AppContext';

const links = [
  { to: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, end: true },
  { to: '/surveys', label: 'الاستبيانات', icon: ClipboardList },
  { to: '/tasks', label: 'المهام', icon: ListChecks },
  { to: '/wallet', label: 'المحفظة', icon: WalletCards },
  { to: '/withdraw', label: 'طلب سحب', icon: Banknote },
  { to: '/referrals', label: 'الإحالات', icon: Users },
  { to: '/notifications', label: 'الإشعارات', icon: Bell, showBadge: true },
  { to: '/profile', label: 'الملف الشخصي', icon: UserRound },
  { to: '/settings', label: 'الإعدادات', icon: Settings },
];

const titles = {
  '/dashboard': 'لوحة التحكم', '/surveys': 'الاستبيانات', '/tasks': 'المهام',
  '/wallet': 'المحفظة', '/withdraw': 'طلب سحب', '/referrals': 'الإحالات',
  '/notifications': 'الإشعارات', '/profile': 'الملف الشخصي', '/settings': 'الإعدادات',
};

export default function UserLayout() {
  const { isAuthenticated, authLoading, role } = useApp();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  if (authLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role === 'admin') return <Navigate to="/admin/dashboard" replace />;

  const title = titles[location.pathname] || 'ربحة';

  return (
    <div className="app-shell">
      <Sidebar links={links} open={open} onClose={() => setOpen(false)} />
      <div className="main-col">
        <Topbar title={title} onMenu={() => setOpen(true)} />
        <div className="page fade-up">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
