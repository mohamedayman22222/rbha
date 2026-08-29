export function formatEGP(value) {
  const n = Number(value || 0);
  return `${n.toLocaleString('ar-EG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ج.م`;
}

export function formatPoints(value) {
  return Number(value || 0).toLocaleString('ar-EG');
}

export function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return dateStr;
  }
}

export const statusLabel = {
  Completed: 'مكتمل',
  Pending: 'قيد الانتظار',
  Failed: 'فشل',
  Approved: 'تمت الموافقة',
  Paid: 'تم الدفع',
  Active: 'نشط',
  Inactive: 'غير نشط',
  Suspended: 'موقوف',
  Enabled: 'مفعّل',
  Disabled: 'معطّل',
  available: 'متاح',
  in_progress: 'قيد التنفيذ',
  completed: 'مكتمل',
};

export const statusBadgeClass = {
  Completed: 'badge-success',
  Pending: 'badge-pending',
  Failed: 'badge-danger',
  Approved: 'badge-success',
  Paid: 'badge-success',
  Active: 'badge-success',
  Inactive: 'badge-neutral',
  Suspended: 'badge-danger',
  Enabled: 'badge-success',
  Disabled: 'badge-neutral',
  available: 'badge-success',
  in_progress: 'badge-pending',
  completed: 'badge-gold',
};
