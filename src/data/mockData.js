// بيانات وهمية مركزية لكل التطبيق — لاحقًا تُستبدل بطلبات API حقيقية عبر src/services/api.js

export const mockUser = {
  id: 'u_1001',
  name: 'أحمد عبد الرحمن',
  email: 'ahmed.abdelrahman@example.com',
  phone: '+20 100 123 4567',
  country: 'مصر',
  avatar: null,
  joinDate: '2025-02-14',
  points: 8420,
  pointValue: 0.05, // كل نقطة = 0.05 جنيه
  balance: 421.0,
  pendingBalance: 60.0,
  todayEarnings: 18.5,
  monthEarnings: 312.75,
  totalEarnings: 1985.4,
  totalWithdrawals: 1564.4,
  completedTasksCount: 87,
  role: 'user',
  referralCode: 'AHMED-8421',
};

export const mockAdmin = {
  id: 'a_1',
  name: 'مدير المنصة',
  email: 'admin@rewardsplatform.eg',
  role: 'admin',
  avatar: null,
};

export const surveys = [
  { id: 'sv_1', title: 'دراسة سوق المشروبات الغازية', description: 'رأيك في عادات الشراء الشهرية للمشروبات', time: 5, reward: 150, difficulty: 'سهل', status: 'available', progress: 0, questionsCount: 8 },
  { id: 'sv_2', title: 'استطلاع تجربة التسوق الإلكتروني', description: 'شارك تجربتك مع تطبيقات التسوق خلال آخر 3 أشهر', time: 8, reward: 220, difficulty: 'متوسط', status: 'available', progress: 0, questionsCount: 12 },
  { id: 'sv_3', title: 'بحث حول عادات استخدام الهاتف', description: 'أسئلة سريعة حول استخدامك اليومي للتطبيقات', time: 3, reward: 90, difficulty: 'سهل', status: 'in_progress', progress: 40, questionsCount: 6 },
  { id: 'sv_4', title: 'استطلاع رضا العملاء - قطاع الاتصالات', description: 'تقييم جودة خدمة شركات الاتصالات المصرية', time: 10, reward: 300, difficulty: 'صعب', status: 'available', progress: 0, questionsCount: 15 },
  { id: 'sv_5', title: 'دراسة حول اتجاهات السفر المحلي', description: 'خططك وتفضيلاتك للسياحة الداخلية', time: 6, reward: 180, difficulty: 'متوسط', status: 'completed', progress: 100, questionsCount: 10 },
  { id: 'sv_6', title: 'استطلاع آراء حول الوجبات السريعة', description: 'ترتيب تفضيلاتك بين أشهر السلاسل المحلية', time: 4, reward: 120, difficulty: 'سهل', status: 'available', progress: 0, questionsCount: 7 },
];

export const tasks = [
  { id: 'tk_1', title: 'تحميل وتجربة تطبيق توصيل طلبات', description: 'حمّل التطبيق وأكمل عملية تسجيل حساب تجريبي', type: 'Offers', requirements: 'حساب بريد إلكتروني فعّال', time: 6, reward: 200, status: 'available' },
  { id: 'tk_2', title: 'تقييم واجهة موقع تجارة إلكترونية', description: 'تصفح 5 صفحات منتجات وأرسل ملاحظاتك', type: 'Digital Tasks', requirements: 'متصفح على الموبايل أو الكمبيوتر', time: 10, reward: 250, status: 'available' },
  { id: 'tk_3', title: 'بحث سوقي عن العلامات التجارية للألبان', description: 'مقارنة سريعة بين 3 علامات تجارية محلية', type: 'Market Research', requirements: 'لا يوجد', time: 7, reward: 180, status: 'in_progress' },
  { id: 'tk_4', title: 'استكمال استبيان قصير داخل التطبيق', description: 'إجابة 5 أسئلة عن تجربتك مع المنصة', type: 'Surveys', requirements: 'حساب مفعّل على المنصة', time: 3, reward: 100, status: 'available' },
  { id: 'tk_5', title: 'مشاهدة فيديو ترويجي وتقييمه', description: 'شاهد فيديو مدته دقيقتين وأجب عن سؤالين', type: 'Offers', requirements: 'اتصال إنترنت مستقر', time: 4, reward: 80, status: 'completed' },
];

export const transactions = [
  { id: 'tx_9001', type: 'مكافأة استبيان', amount: 150, date: '2026-08-27', time: '14:20', status: 'Completed' },
  { id: 'tx_9002', type: 'مكافأة مهمة', amount: 200, date: '2026-08-26', time: '11:05', status: 'Completed' },
  { id: 'tx_9003', type: 'طلب سحب', amount: -300, date: '2026-08-24', time: '09:40', status: 'Pending' },
  { id: 'tx_9004', type: 'مكافأة إحالة', amount: 50, date: '2026-08-22', time: '19:12', status: 'Completed' },
  { id: 'tx_9005', type: 'طلب سحب', amount: -150, date: '2026-08-18', time: '16:33', status: 'Failed' },
  { id: 'tx_9006', type: 'مكافأة استبيان', amount: 90, date: '2026-08-15', time: '08:50', status: 'Completed' },
];

export const withdrawals = [
  { id: 'wd_501', user: 'أحمد عبد الرحمن', amount: 300, method: 'فودافون كاش', date: '2026-08-24', status: 'Pending', txId: 'tx_9003' },
  { id: 'wd_502', user: 'أحمد عبد الرحمن', amount: 150, method: 'InstaPay', date: '2026-08-18', status: 'Failed', txId: 'tx_9005' },
  { id: 'wd_503', user: 'مريم سامي', amount: 500, method: 'فودافون كاش', date: '2026-08-20', status: 'Paid', txId: 'tx_7781' },
  { id: 'wd_504', user: 'كريم علاء', amount: 220, method: 'بنكي', date: '2026-08-19', status: 'Approved', txId: 'tx_7790' },
];

export const notifications = [
  { id: 'nt_1', type: 'survey', title: 'استبيان جديد متاح', body: 'استطلاع رضا العملاء - قطاع الاتصالات متاح الآن بمكافأة 300 نقطة', time: 'منذ ساعتين', read: false },
  { id: 'nt_2', type: 'reward', title: 'تمت إضافة مكافأة', body: 'تم إضافة 150 نقطة لرصيدك بعد إكمال دراسة سوق المشروبات', time: 'أمس', read: false },
  { id: 'nt_3', type: 'withdrawal_approved', title: 'تمت الموافقة على السحب', body: 'تمت الموافقة على طلب سحب بقيمة 220 جنيه', time: 'منذ 3 أيام', read: true },
  { id: 'nt_4', type: 'withdrawal_pending', title: 'طلب السحب قيد المراجعة', body: 'طلب سحبك بقيمة 300 جنيه قيد المراجعة حاليًا', time: 'منذ 5 أيام', read: true },
  { id: 'nt_5', type: 'system', title: 'تحديث في سياسة المكافآت', body: 'تم تحديث الحد الأدنى للسحب، راجع صفحة الإعدادات', time: 'منذ أسبوع', read: true },
];

export const referrals = [
  { id: 'rf_1', user: 'سارة محمود', date: '2026-08-20', status: 'Active', reward: 50 },
  { id: 'rf_2', user: 'يوسف إبراهيم', date: '2026-08-15', status: 'Active', reward: 50 },
  { id: 'rf_3', user: 'نور حسن', date: '2026-08-10', status: 'Pending', reward: 0 },
  { id: 'rf_4', user: 'محمد طارق', date: '2026-07-28', status: 'Active', reward: 50 },
];

export const earningsHistory = [
  { label: 'السبت', value: 12 }, { label: 'الأحد', value: 24 }, { label: 'الاثنين', value: 8 },
  { label: 'الثلاثاء', value: 34 }, { label: 'الأربعاء', value: 20 }, { label: 'الخميس', value: 41 },
  { label: 'الجمعة', value: 18.5 },
];

export const dashboardStats = {
  availableSurveys: surveys.filter(s => s.status === 'available').length,
};

// ---- Mock users list for Admin ----
export const adminUsers = [
  { id: 'u_1001', name: 'أحمد عبد الرحمن', email: 'ahmed.abdelrahman@example.com', balance: 421, completedTasks: 87, earnings: 1985.4, status: 'Active', joinDate: '2025-02-14' },
  { id: 'u_1002', name: 'مريم سامي', email: 'mariam.sami@example.com', balance: 210, completedTasks: 54, earnings: 980.2, status: 'Active', joinDate: '2025-04-02' },
  { id: 'u_1003', name: 'كريم علاء', email: 'karim.alaa@example.com', balance: 65, completedTasks: 12, earnings: 220.0, status: 'Suspended', joinDate: '2025-11-19' },
  { id: 'u_1004', name: 'سارة محمود', email: 'sara.mahmoud@example.com', balance: 890, completedTasks: 132, earnings: 3120.5, status: 'Active', joinDate: '2024-09-08' },
  { id: 'u_1005', name: 'يوسف إبراهيم', email: 'youssef.ibrahim@example.com', balance: 0, completedTasks: 3, earnings: 40.0, status: 'Inactive', joinDate: '2026-06-30' },
];

export const adminSurveys = [
  { id: 'sv_1', title: 'دراسة سوق المشروبات الغازية', provider: 'MarketPulse EG', reward: 150, cost: 250, status: 'Enabled', participants: 340, revenue: 3200 },
  { id: 'sv_2', title: 'استطلاع تجربة التسوق الإلكتروني', provider: 'InsightHub', reward: 220, cost: 380, status: 'Enabled', participants: 210, revenue: 4100 },
  { id: 'sv_4', title: 'استطلاع رضا العملاء - قطاع الاتصالات', provider: 'TeleSurvey', reward: 300, cost: 500, status: 'Disabled', participants: 95, revenue: 1450 },
];

export const adminStats = {
  totalUsers: 12480,
  activeUsers: 8710,
  totalSurveys: 64,
  completedSurveys: 21340,
  totalTasks: 38,
  totalWithdrawals: 15420,
  totalUserEarnings: 542100,
  platformRevenue: 812300,
  netProfit: 270200,
};

export const revenueTrend = [
  { label: 'مارس', value: 58 }, { label: 'أبريل', value: 64 }, { label: 'مايو', value: 71 },
  { label: 'يونيو', value: 69 }, { label: 'يوليو', value: 82 }, { label: 'أغسطس', value: 91 },
];
