/* ===========================================================
   بيانات الشركة الافتراضية — شركة ديمو (كلها وهمية)
   كل الأرقام والأسماء تجريبية للعرض فقط.
   =========================================================== */

const COMPANY = {
  name: "شركة ديمو للتوريدات (نموذج عرض)",
  short: "ديمو",
  phone: "01000000000",
  phoneIntl: "+201000000000",
  address: "١٢ شارع النموذج، مدينة نصر، القاهرة",
  month: "ديسمبر ٢٠٢٦",
  salesTarget: 500000
};

const ITEMS = [
  { code:"EL-1001", name:"كابل كهرباء 3×2.5 مم",      unit:"لفة 100 م",  stock:34,  min:20,  price:1850, wh:"مخزن أ - رف 3" },
  { code:"EL-1002", name:"لمبة LED 18 وات",            unit:"كرتونة 25",  stock:12,  min:15,  price:960,  wh:"مخزن أ - رف 5" },
  { code:"EL-1003", name:"لوحة توزيع كهرباء 12 خط",     unit:"قطعة",       stock:8,   min:5,   price:3450, wh:"مخزن أ - رف 1" },
  { code:"PL-2001", name:"مواسير PVC 2 بوصة",           unit:"قطعة 6 م",   stock:140, min:60,  price:210,  wh:"مخزن ب - ساحة" },
  { code:"PL-2002", name:"كوع PVC 2 بوصة",              unit:"قطعة",       stock:38,  min:100, price:34,   wh:"مخزن ب - رف 1" },
  { code:"PL-2003", name:"محبس نحاس 1/2 بوصة",          unit:"قطعة",       stock:76,  min:40,  price:145,  wh:"مخزن ب - رف 4" },
  { code:"MT-3001", name:"موتور مياه 1.5 حصان",         unit:"قطعة",       stock:6,   min:4,   price:6900, wh:"مخزن ج - رف 2" },
  { code:"MT-3002", name:"طلمبة غاطسة 0.5 حصان",        unit:"قطعة",       stock:2,   min:5,   price:4350, wh:"مخزن ج - رف 2" },
  { code:"TL-4001", name:"طقم مفكات كهربائي 6 قطع",     unit:"طقم",        stock:22,  min:10,  price:480,  wh:"مخزن أ - رف 8" },
  { code:"TL-4002", name:"صاروخ قطع 7 بوصة",            unit:"قطعة",       stock:9,   min:6,   price:2450, wh:"مخزن أ - رف 9" },
  { code:"PT-5001", name:"دهان بلاستيك أبيض 9 لتر",     unit:"بستلة",      stock:41,  min:25,  price:1290, wh:"مخزن ب - رف 6" },
  { code:"OF-6001", name:"ورق طباعة A4 80 جرام",        unit:"رزمة 500",   stock:210, min:80,  price:185,  wh:"مخزن د - رف 1" },
  { code:"OF-6002", name:"حبر طابعة ليزر أسود",         unit:"خرطوشة",     stock:7,   min:12,  price:1750, wh:"مخزن د - رف 3" },
  { code:"CL-7001", name:"منظف أرضيات 4 لتر",           unit:"جالون",      stock:55,  min:30,  price:310,  wh:"مخزن د - رف 5" }
];

const SUPPLIERS = [
  { name:"النور للكهرباء",          cat:"كهرباء",          lead:3, rating:4.6, last:"2026-12-14", note:"خصم 5% على الكميات فوق 20 ألف" },
  { name:"الدلتا للتوريدات الصحية", cat:"سباكة",           lead:5, rating:4.2, last:"2026-12-11", note:"أسعار ثابتة حتى آخر الشهر" },
  { name:"تكنو باور للموتورات",     cat:"موتورات وطلمبات", lead:7, rating:4.4, last:"2026-12-09", note:"ضمان سنة على الموتورات" },
  { name:"المصرية للأدوات",         cat:"عدد وأدوات",      lead:2, rating:4.1, last:"2026-12-16", note:"أسرع مورد في التوريد" },
  { name:"سمارت أوفيس",             cat:"أدوات مكتبية",    lead:4, rating:4.7, last:"2026-12-15", note:"بتعامل معانا من 2024" },
  { name:"كلين تك",                 cat:"نظافة وبوفيه",    lead:3, rating:3.9, last:"2026-12-08", note:"مورد جديد — تحت التجربة" }
];

const CUSTOMERS = [
  { name:"شركة النور للمشروبات",          sector:"مشروبات",  outstanding:0,     last:"2026-12-10", status:"عميل قائم" },
  { name:"الواحة لإدارة المرافق",   sector:"مرافق",    outstanding:48200, last:"2026-12-15", status:"عميل قائم" },
  { name:"مصنع النيل للبلاستيك",     sector:"صناعة",    outstanding:15600, last:"2026-12-13", status:"عميل قائم" },
  { name:"فندق بلو نايل",            sector:"فنادق",    outstanding:0,     last:"2026-11-28", status:"عميل قائم" },
  { name:"مدارس المستقبل",           sector:"تعليم",    outstanding:23400, last:"2026-12-06", status:"عميل قائم" },
  { name:"الدلتا للمقاولات",         sector:"مقاولات",  outstanding:8900,  last:"2026-12-17", status:"عميل قائم" }
];

const PURCHASE_ORDERS = [
  { id:"PO-1042", supplier:"النور للكهرباء",          items:3, total:28700, status:"بانتظار موافقة المدير", date:"2026-12-17" },
  { id:"PO-1041", supplier:"سمارت أوفيس",             items:2, total:9400,  status:"تم الإرسال للمورد",     date:"2026-12-16" },
  { id:"PO-1040", supplier:"تكنو باور للموتورات",      items:1, total:13800, status:"تم الاستلام",           date:"2026-12-12" },
  { id:"PO-1039", supplier:"المصرية للأدوات",          items:4, total:6150,  status:"تم الاستلام",           date:"2026-12-10" },
  { id:"PO-1038", supplier:"الدلتا للتوريدات الصحية",   items:5, total:19250, status:"تم الإرسال للمورد",     date:"2026-12-09" }
];

const INVOICES = [
  { id:"INV-2214", customer:"الواحة لإدارة المرافق", amount:48200, date:"2026-12-15", due:"2026-12-30", status:"مستحقة" },
  { id:"INV-2213", customer:"الدلتا للمقاولات",        amount:8900,  date:"2026-12-17", due:"2027-01-01", status:"مستحقة" },
  { id:"INV-2212", customer:"مدارس المستقبل",          amount:23400, date:"2026-12-06", due:"2026-12-21", status:"مستحقة" },
  { id:"INV-2211", customer:"مصنع النيل للبلاستيك",    amount:15600, date:"2026-12-13", due:"2026-12-28", status:"مستحقة" },
  { id:"INV-2210", customer:"شركة النور للمشروبات",          amount:64500, date:"2026-12-10", due:"2026-12-25", status:"مدفوعة" },
  { id:"INV-2209", customer:"فندق بلو نايل",           amount:11200, date:"2026-11-28", due:"2026-12-13", status:"مدفوعة" }
];

const TEAM = [
  { name:"سارة عبد الرحمن", title:"مدير المشتريات",        dept:"purchasing", years:4, leave:12 },
  { name:"محمود السيد",     title:"أمين المخزن",           dept:"warehouse",  years:3, leave:9  },
  { name:"كريم فؤاد",       title:"مدير المبيعات",          dept:"sales",      years:5, leave:16 },
  { name:"هبة مصطفى",       title:"محاسب أول",             dept:"accounting", years:2, leave:14 },
  { name:"أحمد نبيل",       title:"مسؤول الموارد البشرية", dept:"hr",         years:3, leave:11 },
  { name:"سامي عبد الله",   title:"مدير المبيعات والعقود", dept:"management", years:1, leave:21 }
];

const LEAVES = [
  { name:"محمود السيد", type:"إجازة سنوية 3 أيام", status:"بانتظار الموافقة" },
  { name:"هبة مصطفى",   type:"إجازة مرضية يوم",     status:"تمت الموافقة" }
];


const MARKETING = {
  instagram: { followers: 412, postsMonth: 14, reachMonth: 18600, visits: 930, handle: "@democosupplies" },
  website:   { visitsMonth: 640, whatsappClicks: 38, note: "الموقع لسه مش ظاهر في نتايج جوجل" },
  outreach:  { emailsSent: 74, replies: 6, portals: 4, note: "تسجيل الموردين في البوابات" },
  budget:    { total: 5000, spent: 1800 },
  campaigns: [
    { name: "بوستات أقسام التوريد",      channel: "إنستجرام", status: "شغالة",       result: "12 ألف وصول" },
    { name: "ريلز تعريف بالشركة",        channel: "إنستجرام", status: "قيد التنفيذ",  result: "محتاج تصميم" },
    { name: "إيميلات تسجيل الموردين",    channel: "إيميل",    status: "شغالة",       result: "6 ردود من 74" },
    { name: "تحسين ظهور الموقع",         channel: "SEO",      status: "شغالة",       result: "قيد الفهرسة" }
  ],
  plan: [
    "بوست: أدوات كهربائية للمصانع",
    "ريل: جولة في المخزن",
    "بوست: عملاء ديمو (النور والواحة)",
    "إيميل متابعة لبوابات التسجيل"
  ]
};

const AUDIT = {
  findings: [
    { id:"F-07", area:"المخازن",    desc:"3 أصناف تحت الحد الأدنى من غير أمر شراء",            risk:"متوسطة", status:"مفتوحة",      owner:"المخازن" },
    { id:"F-06", area:"المشتريات",  desc:"أمر شراء PO-1042 من غير توقيع المدير",                risk:"عالية",  status:"مفتوحة",      owner:"المشتريات" },
    { id:"F-05", area:"الحسابات",   desc:"فاتورة INV-2212 قربت من الاستحقاق من غير متابعة تحصيل", risk:"متوسطة", status:"قيد المعالجة", owner:"الحسابات" },
    { id:"F-04", area:"المبيعات",   desc:"عرض سعر للكازار صلاحيته انتهت واترسل من غير تحديث",     risk:"منخفضة", status:"اتقفلت",      owner:"المبيعات" }
  ],
  docs: { complete: 9, total: 10, missing: "أمر شراء PO-1042 من غير توقيع المدير" },
  stockCheck: { diffPct: 1.8, items: 4, note: "الفرق كله في أصناف الكابلات والكواع" },
  approvals: { checked: 12, missing: 4, invoicesWithoutPO: 2 },
  lastAudit: "2026-12-15",
  nextAudit: "2027-01-15"
};

const FINANCE = {
  salesMonth: 412500,
  purchasesMonth: 218400,
  expensesMonth: 63400,
  cashInBank: 187300
};
