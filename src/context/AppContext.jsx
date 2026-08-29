import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import * as api from '../services/api';
import { mockUser, mockAdmin, transactions as mockTx, notifications as mockNotifs } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('rp_theme') || 'light');
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState('user');
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState(mockTx);
  const [notifications, setNotifications] = useState(mockNotifs);
  const [withdrawalRequests, setWithdrawalRequests] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rp_theme', theme);
  }, [theme]);

  useEffect(() => {
    const session = api.getSession();
    if (session) {
      setIsAuthenticated(true);
      setRole(session.role);
      setUser(session.role === 'admin' ? mockAdmin : mockUser);
    }
    setAuthLoading(false);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  const signIn = useCallback(async (email, password) => {
    const res = await api.login(email, password);
    setIsAuthenticated(true);
    setRole(res.role);
    setUser(res.role === 'admin' ? mockAdmin : res.user);
    return res;
  }, []);

  const signUp = useCallback(async (payload) => {
    const res = await api.register(payload);
    setIsAuthenticated(true);
    setRole('user');
    setUser(res.user);
    return res;
  }, []);

  const signOut = useCallback(() => {
    api.logout();
    setIsAuthenticated(false);
    setRole('user');
    setUser(null);
  }, []);

  const addEarning = useCallback((amount, label) => {
    setUser((u) => u ? ({
      ...u,
      balance: +(u.balance + amount * u.pointValue).toFixed(2),
      points: u.points + amount,
      todayEarnings: +(u.todayEarnings + amount * u.pointValue).toFixed(2),
      monthEarnings: +(u.monthEarnings + amount * u.pointValue).toFixed(2),
      totalEarnings: +(u.totalEarnings + amount * u.pointValue).toFixed(2),
      completedTasksCount: u.completedTasksCount + 1,
    }) : u);
    setTransactions((prev) => [
      { id: `tx_${Date.now()}`, type: label, amount: +(amount * (user?.pointValue || 0.05)).toFixed(2), date: new Date().toISOString().slice(0, 10), time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }), status: 'Completed' },
      ...prev,
    ]);
  }, [user]);

  const submitWithdrawal = useCallback(async (payload) => {
    const created = await api.requestWithdrawal(payload);
    setWithdrawalRequests((prev) => [created, ...prev]);
    setUser((u) => u ? ({
      ...u,
      balance: +(u.balance - payload.amount).toFixed(2),
      pendingBalance: +(u.pendingBalance + payload.amount).toFixed(2),
    }) : u);
    setTransactions((prev) => [
      { id: `tx_${Date.now()}`, type: 'طلب سحب', amount: -payload.amount, date: created.date, time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }), status: 'Pending' },
      ...prev,
    ]);
    return created;
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const value = useMemo(() => ({
    theme, toggleTheme,
    authLoading, isAuthenticated, role, user, setUser,
    signIn, signUp, signOut,
    transactions, addEarning,
    withdrawalRequests, submitWithdrawal,
    notifications, markNotificationRead, markAllNotificationsRead,
    unreadCount: notifications.filter((n) => !n.read).length,
  }), [theme, toggleTheme, authLoading, isAuthenticated, role, user, signIn, signUp, signOut, transactions, addEarning, withdrawalRequests, submitWithdrawal, notifications, markNotificationRead, markAllNotificationsRead]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
