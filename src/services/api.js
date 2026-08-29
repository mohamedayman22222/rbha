// طبقة API وهمية — كل دالة هنا تحاكي طلب شبكة (تأخير + نتيجة).
// لاحقًا: استبدل جسم كل دالة بـ fetch/axios حقيقي إلى الـ Backend
// دون الحاجة لتغيير أي Component يستدعيها.

import {
  mockUser, surveys, tasks, transactions, withdrawals,
  notifications, referrals, adminUsers, adminSurveys, adminStats,
} from '../data/mockData';

const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));
const LS_KEY = 'rp_session';

export async function login(email, password) {
  await delay(600);
  if (!email || !password) throw new Error('البريد الإلكتروني وكلمة المرور مطلوبان');
  const isAdmin = email.includes('admin');
  const session = { email, role: isAdmin ? 'admin' : 'user' };
  localStorage.setItem(LS_KEY, JSON.stringify(session));
  return { user: mockUser, role: session.role };
}

export async function register(payload) {
  await delay(700);
  if (!payload.email || !payload.password || !payload.name) {
    throw new Error('يرجى إكمال جميع الحقول المطلوبة');
  }
  localStorage.setItem(LS_KEY, JSON.stringify({ email: payload.email, role: 'user' }));
  return { user: { ...mockUser, name: payload.name, email: payload.email }, role: 'user' };
}

export async function forgotPassword(email) {
  await delay(600);
  if (!email) throw new Error('يرجى إدخال البريد الإلكتروني');
  return { sent: true };
}

export async function resetPassword(token, newPassword) {
  await delay(600);
  if (!newPassword || newPassword.length < 6) throw new Error('كلمة المرور قصيرة جدًا');
  return { success: true };
}

export function logout() {
  localStorage.removeItem(LS_KEY);
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY));
  } catch {
    return null;
  }
}

export async function getSurveys() {
  await delay(400);
  return surveys;
}

export async function getTasks() {
  await delay(400);
  return tasks;
}

export async function completeSurvey(surveyId, reward) {
  await delay(900);
  return { surveyId, reward, completedAt: new Date().toISOString() };
}

export async function completeTask(taskId, reward) {
  await delay(700);
  return { taskId, reward, completedAt: new Date().toISOString() };
}

export async function getTransactions() {
  await delay(400);
  return transactions;
}

export async function requestWithdrawal(payload) {
  await delay(800);
  if (!payload.amount || payload.amount <= 0) throw new Error('قيمة السحب غير صحيحة');
  return {
    id: `wd_${Math.floor(Math.random() * 9000 + 1000)}`,
    ...payload,
    status: 'Pending',
    date: new Date().toISOString().slice(0, 10),
  };
}

export async function getWithdrawals() {
  await delay(400);
  return withdrawals;
}

export async function getProfile() {
  await delay(300);
  return mockUser;
}

export async function updateProfile(payload) {
  await delay(600);
  return { ...mockUser, ...payload };
}

export async function changePassword(oldPassword, newPassword) {
  await delay(600);
  if (!oldPassword || !newPassword) throw new Error('يرجى إدخال كلمتي المرور');
  return { success: true };
}

export async function getNotifications() {
  await delay(300);
  return notifications;
}

export async function getReferrals() {
  await delay(400);
  return referrals;
}

// ---- Admin ----
export async function getAdminStats() {
  await delay(500);
  return adminStats;
}

export async function getAdminUsers() {
  await delay(500);
  return adminUsers;
}

export async function getAdminSurveys() {
  await delay(500);
  return adminSurveys;
}

export async function getAdminWithdrawals() {
  await delay(500);
  return withdrawals;
}

export async function updateWithdrawalStatus(id, status) {
  await delay(500);
  return { id, status };
}

export async function updateUserStatus(id, status) {
  await delay(500);
  return { id, status };
}

export async function updateSurveyStatus(id, status) {
  await delay(500);
  return { id, status };
}
