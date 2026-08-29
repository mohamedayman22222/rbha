import { useState } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, ClipboardList, ListChecks,
  Banknote, Receipt, BarChart3, Settings,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useApp } from '../context/AppContext';

const links = [
  { to: '/admin/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'المستخدمون', icon: Users },
  { to: '/admin/surveys', label: 'الاستبيانات', icon: ClipboardList },
  { to: '/admin/tasks', label: 'المهام', icon: ListChecks },
  { to: '/admin/withdrawals', label: 'طلبات السحب', icon: Banknote },
  { to: '/admin/transactions', label: 'المعاملات', icon: Receipt },
  { to: '/admin/reports', label: 'التقارير', icon: BarChart3 },
  { to: '/admin/settings', label: 'الإعدادات', icon: Settings },
];

const titles = {
  '/admin/dashboard': 'لوحة تحكم الإدارة', '/admin/users': 'إدارة المستخدمين',
  '/admin/surveys': 'إدارة الاستبيانات', '/admin/tasks': 'إدارة المهام',
  '/admin/withdrawals': 'طلبات السحب', '/admin/transactions': 'المعاملات',
  '/admin/reports': 'التقارير', '/admin/settings': 'إعدادات المنصة',
};

export default function AdminLayout() {
  const { isAuthenticated, authLoading, role } = useApp();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  if (authLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role !== 'admin') return <Navigate to="/dashboard" replace />;

  const title = titles[location.pathname] || 'لوحة الإدارة';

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
