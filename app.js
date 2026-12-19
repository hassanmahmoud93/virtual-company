/* ===========================================================
   الشركة الافتراضية — منطق الموظفين والواجهة
   كل الردود بتتولد من البيانات المحلية (data.js) — بدون أي API.
   =========================================================== */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const LANG = window.VC_LANG === "en" ? "en" : "ar";
  const I18N = (window.VC_I18N && window.VC_I18N.en) || {};
  const tr = (k, d) => (LANG === "en" && I18N[k]) ? I18N[k] : d;
  const L = (ar) => (LANG === "en" && I18N[ar]) ? I18N[ar] : ar;
  const CUR = LANG === "en" ? "EGP" : "ج.م";
  const fmt = (n) => Number(n).toLocaleString("en-US") + " " + CUR;
  const num = (n) => Number(n).toLocaleString("en-US");
  const AR_M = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const EN_M = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const fmtDate = (iso) => { const p = String(iso).split("-"); const M = LANG === "en" ? EN_M : AR_M; return p.length === 3 ? `${+p[2]} ${M[+p[1] - 1]}` : iso; };

  function norm(s) {
    return (s || "").toString().toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[^\p{L}\p{N}\s×./-]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }
  const has = (t, w) => t.indexOf(norm(w)) !== -1;
  const hasAny = (t, arr) => arr.some((w) => has(t, w));

  function commonPrefix(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return i;
  }
  const STOP = new Set(("في من على عن ايه إيه ايه كام بكام سعر اسعار رصيد الرصيد موجود موجوده المخزن مخزن عندكم عندك " +
    "هو هي ده دي لي ليه يعني عايز عاوز محتاج اشتري اشتريه اعرف قولى قولي ايه؟ المورد موردين الصنف صنف").split(" "));

  function itemScore(q, item) {
    const nq = norm(q), nn = norm(item.name);
    if (nq.indexOf(norm(item.code)) !== -1) return 99;
    let score = 0;
    nn.split(" ").forEach((tok) => {
      if (tok.length < 3 || STOP.has(tok) || /^\d+$/.test(tok)) return;
      nq.split(" ").forEach((qt) => {
        if (qt.length < 3 || STOP.has(qt)) return;
        if (qt === tok) score += 3;
        else if (commonPrefix(qt, tok) >= 3) score += 2;
      });
    });
    return score;
  }
  function findItem(q) {
    let best = null, bestScore = 0;
    ITEMS.forEach((it) => {
      const s = itemScore(q, it);
      if (s > bestScore) { bestScore = s; best = it; }
    });
    return bestScore >= 2 ? best : null;
  }
  function findSupplier(q) {
    return SUPPLIERS.find((s) => norm(q).indexOf(norm(s.name).split(" ")[0]) !== -1) || null;
  }
  function findCustomer(q) {
    let best = null, bestScore = 0;
    CUSTOMERS.forEach((c) => {
      let s = 0;
      norm(c.name).split(" ").forEach((tok) => {
        if (tok.length >= 3 && norm(q).indexOf(tok) !== -1) s += 2;
      });
      if (s > bestScore) { bestScore = s; best = c; }
    });
    return bestScore >= 2 ? best : null;
  }

  const SUP_BY_CAT = { EL: "كهرباء", PL: "سباكة", MT: "موتورات وطلمبات", TL: "عدد وأدوات", PT: "سباكة", OF: "أدوات مكتبية", CL: "نظافة وبوفيه" };
  const SUP_BY_CAT_EN = { EL: "Electrical", PL: "Plumbing", MT: "Motors & pumps", TL: "Tools", PT: "Plumbing", OF: "Office supplies", CL: "Cleaning & pantry" };
  const supForItem = (it) => SUPPLIERS.find((s) => s.cat === (LANG === "en" ? SUP_BY_CAT_EN : SUP_BY_CAT)[it.code.slice(0, 2)]) || SUPPLIERS[0];
  const lowStock = () => ITEMS.filter((i) => i.stock < i.min);
  const openPOs = () => PURCHASE_ORDERS.filter((p) => p.status !== "تم الاستلام");
  const dueInvoices = () => INVOICES.filter((i) => i.status === "مستحقة");
  const totalDue = () => dueInvoices().reduce((a, b) => a + b.amount, 0);
  const totalStockValue = () => ITEMS.reduce((a, b) => a + b.stock * b.price, 0);
  const bullets = (arr) => arr.join("\n");

  /* ---------------- data: departments ---------------- */
  const ICONS = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8.5 12 3 3 8.5v7L12 21l9-5.5z"/><path d="M3 8.5 12 14l9-5.5M12 14v7"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 7-8"/><path d="M14 7h6v6"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 7h8M8 12h2m4 0h2M8 17h2m4 0h2"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10v4a1 1 0 0 0 1 1h2l4 3.5V5.5L6 9H4a1 1 0 0 0-1 1z"/><path d="M14 8.5a4.5 4.5 0 0 1 0 7"/><path d="M17 6a8 8 0 0 1 0 12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6z"/><path d="M9 12.2l2.1 2.1L15.4 10"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 5.2a3.2 3.2 0 0 1 0 6M18 20a6.4 6.4 0 0 0-2-4.6"/></svg>'
  };

  const DEPARTMENTS = [
    {
      id: "purchasing", name: "المشتريات", accent: "#1f6f5c", icon: ICONS.cart,
      employee: "سارة عبد الرحمن", role: "مدير المشتريات",
      sample: "إيه أسعار الموردين ومدة التوريد؟",
      chips: ["أوامر الشراء المفتوحة", "أسعار الموردين", "مين أسرع مورد؟", "خصومات الموردين"],
      greet: "أهلًا بيك 👋 أنا سارة، مسؤولة المشتريات.\nأقدر أفيدك في أسعار الموردين، أوامر الشراء، ومدة التوريد. تحب نبدأ بإيه؟",
      rules: [
        { k: ["امر شراء", "اوامر", "po", "طلبيات"], a: () => {
          const list = openPOs();
          if (!list.length) return "مفيش أوامر شراء مفتوحة دلوقتي، كله اتستلم ✅";
          return "أوامر الشراء المفتوحة:\n" + bullets(list.map((p) =>
            `• ${p.id} — ${p.supplier} — ${fmt(p.total)} — ${p.status}`)) +
            `\n\nإجمالي المفتوح: ${fmt(list.reduce((a, b) => a + b.total, 0))}\nعايز أوافق على أي أمر منهم؟`;
        }},
        { k: ["سعر", "اسعار", "بكام", "تكلفه", "كام"], a: (q) => {
          const it = findItem(q);
          if (it) {
            const s = supForItem(it);
            return `• ${it.name} (${it.code})\n• السعر الحالي: ${fmt(it.price)} / ${it.unit}\n• المورد المعتاد: ${s.name} — توريد ${s.lead} أيام، تقييم ${s.rating}/5\n• آخر تحديث للسعر: ${fmtDate(s.last)}\n\nلو عايز أمر شراء، قولّي الكمية وأنا أجهزه للموافقة.`;
          }
          return "عندنا أسعار محدثة لكل الأصناف. اكتب اسم الصنف (مثال: كابل كهرباء، موتور مياه، ورق A4) وأنا أقولك سعره والمورد بتاعه.";
        }},
        { k: ["موردين", "مورد", "suppliers"], a: () => {
          return "الموردين المعتمدين:\n" + bullets(SUPPLIERS.map((s) =>
            `• ${s.name} — ${s.cat} — توريد ${s.lead} أيام — تقييم ${s.rating}/5`));
        }},
        { w: 3, k: ["اسرع", "مده", "مدة", "توريد", "lead", "وقت"], a: () => {
          const s = SUPPLIERS.slice().sort((a, b) => a.lead - b.lead);
          return "مدة التوريد عند كل مورد:\n" + bullets(s.map((x, i) => `${i + 1}. ${x.name} — ${x.lead} أيام`)) +
            `\n\nأسرعهم ${s[0].name} (${s[0].lead} أيام).`;
        }},
        { k: ["خصم", "خصومات", "تفاوض", "تخفيض"], a: () => {
          return "الخصومات المتاحة حاليًا:\n" + bullets(SUPPLIERS.filter((s) => s.note).map((s) => `• ${s.name}: ${s.note}`)) +
            "\n\nأقدر أطلب عرض سعر مقارن من 3 موردين قبل ما نعتمد أي أمر.";
        }},
        { w: 3, k: ["اعمل", "اطلب", "عرض سعر", "طلب عرض", "شراء جديد"], a: () => {
          return "تمام، علشان أجهز أمر شراء محتاج منك 3 حاجات:\n• الصنف والكمية\n• المورد المفضل (أو أسيبها عليّا وأجيب أفضل سعر)\n• تاريخ الاستلام المطلوب\n\nابعتهم وأنا أطلع أمر الشراء جاهز للموافقة.";
        }},
        { w: 2, k: ["تقييم", "اداء", "أداء"], a: () => {
          const s = SUPPLIERS.slice().sort((a, b) => b.rating - a.rating);
          return "تقييم الموردين من آخر 3 شهور:\n" + bullets(s.map((x, i) => `${i + 1}. ${x.name} — ${x.rating}/5`)) +
            `\n\nأحسنهم ${s[0].name}، وأضعفهم ${s[s.length - 1].name} (${s[s.length - 1].rating}/5) ومحتاج مراجعة.`;
        }}
      ],
      fallback: "أنا مسؤولة المشتريات، وده اللي أقدر أساعدك فيه:\n• أسعار الأصناف والموردين\n• أوامر الشراء المفتوحة\n• مدة التوريد وتقييم الموردين\n• الخصومات والتفاوض\n\nجرّب تسألني: «سعر موتور مياه 1.5 حصان» أو «أوامر الشراء المفتوحة»."
    },
    {
      id: "warehouse", name: "المخازن", accent: "#2b5c9b", icon: ICONS.box,
      employee: "محمود السيد", role: "أمين المخزن",
      sample: "كام رصيد كابل الكهرباء في المخزن؟",
      chips: ["الأصناف تحت الحد الأدنى", "رصيد ورق A4", "قيمة المخزون", "إذن استلام"],
      greet: "أهلًا بيك، أنا محمود أمين المخزن 👋\nاسألني عن رصيد أي صنف، النواقص، أو إجراءات الاستلام والجرد.",
      rules: [
        { k: ["نواقص", "ناقص", "تحت الحد", "الحد الادني", "محتاج توريد", "نقص"], a: () => {
          const l = lowStock();
          if (!l.length) return "مفيش أي صنف تحت الحد الأدنى دلوقتي ✅";
          return "أصناف تحت الحد الأدنى:\n" + bullets(l.map((i) =>
            `• ${i.name} — الرصيد ${i.stock} ${i.unit} (الحد ${i.min})`)) +
            `\n\nعددهم ${l.length} صنف، ومحتاجين أوامر شراء. أقول لسارة تجهزهم؟`;
        }},
        { k: ["قيمه", "قيمة", "اجمالي", "إجمالي", "المخزون كله"], a: () => {
          return `قيمة المخزون الحالية: ${fmt(totalStockValue())}\nعدد الأصناف: ${ITEMS.length} صنف\nعدد المخازن: 4 (أ، ب، ج، د)`;
        }},
        { k: ["جرد", "مراجعه", "مراجعة"], a: () => "آخر جرد كان 1 ديسمبر 2026:\n• اتجرد 14 صنف\n• 3 فروق بسيطة اتسجلت واتعدلت\n• الجرد الجاي: 1 يناير 2027\n\nلو عايز جرد لصنف معين قولّي اسمه." },
        { k: ["استلام", "وارد", "بضاعه", "بضاعة", "اذن"], a: () => "إجراء الاستلام عندنا:\n1. أمر الشراء يكون معتمد\n2. إعداد إذن استلام (مسودة)\n3. مطابقة الكمية والمواصفات مع الأمر\n4. اعتماد المدير ← بعدها الرصيد بيزيد في المخزن\n\nمهم: الرصيد مبيزيدش قبل الاعتماد، عشان مايبقاش فيه فرق بين الدفتر والواقع." },
        { k: ["تحويل", "نقل", "من مخزن"], a: () => "التحويل بين المخازن:\n• إذن تحويل من المخزن المصدر\n• توقيع المستلم\n• يتخصم من المصدر ويتضاف للوجهة في نفس اليوم" },
        { k: ["رصيد", "كام", "موجود", "مخزون", "باقي", "باقى", "عندكم"], a: (q) => {
          const it = findItem(q);
          if (it) {
            const st = it.stock < it.min ? "⚠️ تحت الحد الأدنى — محتاج توريد" : "✅ فوق الحد الأدنى";
            return `• ${it.name} — ${it.code}\n• الرصيد: ${it.stock} ${it.unit}\n• الحد الأدنى: ${it.min}\n• المكان: ${it.wh}\n• قيمة الرصيد: ${fmt(it.stock * it.price)}\n• الحالة: ${st}`;
          }
          return "اكتب اسم الصنف اللي عايز رصيده (مثال: كابل كهرباء، مواسير PVC، ورق A4) وأنا أقولك الرصيد والمكان.";
        }}
      ],
      fallback: "أنا أمين المخزن. أقدر أساعدك في:\n• رصيد أي صنف ومكانه\n• الأصناف اللي تحت الحد الأدنى\n• قيمة المخزون والجرد\n• إجراءات الاستلام والتحويل\n\nجرّب: «رصيد مواسير PVC» أو «الأصناف الناقصة»."
    },
    {
      id: "sales", name: "المبيعات", accent: "#8a5a1c", icon: ICONS.trend,
      employee: "كريم فؤاد", role: "مدير المبيعات",
      sample: "إيه مبيعات الشهر وأفضل عميل؟",
      chips: ["مبيعات الشهر", "أفضل عميل", "عروض أسعار مفتوحة", "الهدف الشهري"],
      greet: "أهلًا بيك، أنا كريم مدير المبيعات 👋\nعندي مبيعات الشهر، العملاء، وعروض الأسعار المفتوحة. تحب نبدأ بإيه؟",
      rules: [
        { k: ["مبيعات", "بعنا", "ايراد", "إيراد", "الشهر", "رقم الاعمال"], a: () => {
          const pct = Math.round((FINANCE.salesMonth / COMPANY.salesTarget) * 100);
          return `مبيعات ${COMPANY.month}: ${fmt(FINANCE.salesMonth)}\nالهدف: ${fmt(COMPANY.salesTarget)} — إنجاز ${pct}%\nعدد الفواتير المسجلة: ${INVOICES.length}\n\nفاضل ${fmt(COMPANY.salesTarget - FINANCE.salesMonth)} للهدف، وفاضل أسبوعين تقريبًا.`;
        }},
        { k: ["هدف", "تارجت", "target"], a: () => {
          const pct = Math.round((FINANCE.salesMonth / COMPANY.salesTarget) * 100);
          return `الهدف الشهري ${fmt(COMPANY.salesTarget)}، المحقق ${fmt(FINANCE.salesMonth)} (${pct}%).\nلو مشينا بنفس المعدل هنقفل الشهر على ${fmt(Math.round(FINANCE.salesMonth * 1.35))} تقريبًا.`;
        }},
        { k: ["افضل", "أفضل", "اكبر", "أكبر", "اهم", "أهم"], a: () => {
          const byCust = {};
          INVOICES.forEach((i) => { byCust[i.customer] = (byCust[i.customer] || 0) + i.amount; });
          const top = Object.keys(byCust).sort((a, b) => byCust[b] - byCust[a]).slice(0, 3);
          return "أكبر العملاء بالفواتير:\n" + bullets(top.map((c, i) => `${i + 1}. ${c} — ${fmt(byCust[c])}`));
        }},
        { w: 2, k: ["عميل", "عملا", "حساب", "عليه", "مستحق", "customer"], a: (q) => {
          const c = findCustomer(q);
          if (c) return `• ${c.name} — ${c.sector}\n• آخر فاتورة: ${fmtDate(c.last)}\n• المستحق عليه: ${c.outstanding ? fmt(c.outstanding) : "مفيش، الحساب مسدد ✅"}`;
          return "العملاء الحاليين:\n" + bullets(CUSTOMERS.map((c) =>
            `• ${c.name} (${c.sector}) — ${c.outstanding ? "مستحق " + fmt(c.outstanding) : "مسدد"}`));
        }},
        { k: ["عرض سعر", "عروض", "كوت", "quotation"], a: () => {
          return "عروض الأسعار المفتوحة:\n• الواحة — عرض 4 أصناف كهرباء — 28,700 ج.م — بانتظار رد\n• مدارس المستقبل — أدوات مكتبية — 12,300 ج.م — بانتظار رد\n• فندق بلو نايل — موتورات — 19,800 ج.م — تم الإرسال النهارده\n\nصلاحية العروض 14 يوم. تحب أعمل متابعة مع مين؟";
        }},
        { w: 3, k: ["عرض", "سعر", "تسعير", "اعمل"], a: () => {
          return "لعمل عرض سعر محتاج:\n• اسم العميل\n• الأصناف والكميات\n• هل السعر شامل الضريبة (14%)؟\n\nأنا طالع العرض وأبعتهولك للمراجعة قبل الإرسال.";
        }},
        { k: ["شكوى", "زعلان", "متأخر", "تأخير"], a: () => "لو فيه شكوى من عميل، الخطوات:\n1. أسجل الشكوى وتفاصيلها\n2. أراجع أمر التوريد أو الفاتورة المعنية\n3. أرد على العميل بميعاد محدد\n4. أتابع لحد ما تتقفل\n\nقولّي الشكوى في إيه وأنا أفتحها." },
        { k: ["خصم للعميل", "تخفيض للعميل", "سعر خاص"], a: () => "الخصم المسموح لمندوب المبيعات لحد 3%، وأكتر من كده محتاج موافقة المدير. العميل اللي بيكرر شهريًا أقدر أعمله سعر خاص بشرط كمية دنيا." }
      ],
      fallback: "أنا مدير المبيعات. أقدر أفيدك في:\n• مبيعات الشهر والهدف\n• العملاء وأكبرهم\n• عروض الأسعار المفتوحة\n• شكاوى العملاء\n\nجرّب: «مبيعات الشهر» أو «أفضل عميل»."
    },
    {
      id: "accounting", name: "الحسابات", accent: "#6b4a8f", icon: ICONS.calc,
      employee: "هبة مصطفى", role: "محاسب أول",
      sample: "كام المستحقات المتأخرة عند العملاء؟",
      chips: ["المستحقات", "الفواتير المستحقة", "الضريبة", "مصروفات الشهر"],
      greet: "أهلًا بيك، أنا هبة من الحسابات 👋\nاسألني عن المستحقات، الفواتير، الضريبة، أو مصروفات الشهر.",
      rules: [
        { k: ["مستحق", "مستحقات", "متأخر", "تحصيل", "لينا", "علينا", "مديونيه"], a: () => {
          const due = dueInvoices();
          return `إجمالي المستحقات: ${fmt(totalDue())}\nعلى ${due.length} عملاء:\n` +
            bullets(due.map((i) => `• ${i.customer} — ${fmt(i.amount)} — استحقاق ${fmtDate(i.due)}`)) +
            "\n\nأقدم فاتورة هي اللي محتاجة متابعة الأول.";
        }},
        { k: ["فواتير", "فاتوره", "فاتورة", "invoice"], a: () => {
          return "الفواتير الأخيرة:\n" + bullets(INVOICES.map((i) =>
            `• ${i.id} — ${i.customer} — ${fmt(i.amount)} — ${i.status}`));
        }},
        { k: ["ضريبه", "ضريبة", "vat", "قيمه مضافه", "قيمة مضافة"], a: () => "ضريبة القيمة المضافة 14% على التوريدات.\n• الفواتير كلها إلكترونية ومربوطة بالرقم الضريبي 773985832\n• الإقرار الشهري بيتم قبل يوم 15 من الشهر اللي بعده" },
        { k: ["خصم وتحصيل", "خصم و تحصيل", "استقطاع"], a: () => "خصم وتحصيل:\n• 1% على التوريدات\n• 3% على الخدمات والمقاولات\n\nبنخصمها في الفاتورة وبنستلم شهادة الخصم من العميل في آخر السنة." },
        { k: ["مصروفات", "مصاريف", "مصروف"], a: () => `مصروفات ${COMPANY.month}:\n• مشتريات: ${fmt(FINANCE.purchasesMonth)}\n• مصروفات تشغيل: ${fmt(FINANCE.expensesMonth)}\n• إجمالي: ${fmt(FINANCE.purchasesMonth + FINANCE.expensesMonth)}` },
        { k: ["ربح", "هامش", "مكسب", "صافي"], a: () => {
          const profit = FINANCE.salesMonth - FINANCE.purchasesMonth - FINANCE.expensesMonth;
          const margin = Math.round((profit / FINANCE.salesMonth) * 100);
          return `تقدير الشهر:\n• مبيعات: ${fmt(FINANCE.salesMonth)}\n• مشتريات: ${fmt(FINANCE.purchasesMonth)}\n• مصروفات: ${fmt(FINANCE.expensesMonth)}\n• صافي تقديري: ${fmt(profit)} (هامش ${margin}%)`;
        }},
        { k: ["كاش", "بنك", "رصيد البنك", "خزنه", "خزينة"], a: () => `السيولة المتاحة: ${fmt(FINANCE.cashInBank)}\nوده بعد خصم الشيكات اللي تحت التحصيل.` },
        { k: ["شيك", "شيكات"], a: () => "عندنا شيكين تحت التحصيل بقيمة 34,000 ج.م، متوقعين خلال 5 أيام عمل. هتأكد من البنك وأرد عليك." }
      ],
      fallback: "أنا من الحسابات. أقدر أفيدك في:\n• المستحقات والتحصيل\n• الفواتير وحالتها\n• الضريبة وخصم وتحصيل\n• المصروفات والأرباح\n\nجرّب: «المستحقات» أو «مصروفات الشهر»."
    },
    {
      id: "hr", name: "الموارد البشرية", accent: "#9a3f5a", icon: ICONS.users,
      employee: "أحمد نبيل", role: "مسؤول الموارد البشرية",
      sample: "مين في الفريق وإيه نظام الإجازات؟",
      chips: ["الفريق", "الإجازات", "الشواغر", "موعد المرتبات"],
      greet: "أهلًا بيك، أنا أحمد من الموارد البشرية 👋\nأقدر أفيدك في الفريق، الإجازات، الشواغر، وسياسات الحضور.",
      rules: [
        { k: ["فريق", "موظفين", "موظف", "شغال", "الفريق", "team"], a: () => {
          return `الفريق (${TEAM.length} أفراد):\n` + bullets(TEAM.map((t) =>
            `• ${t.name} — ${t.title} — ${t.years === 1 ? "سنة واحدة" : t.years === 2 ? "سنتين" : t.years + " سنوات"} في الشركة`));
        }},
        { k: ["اجازه", "اجازة", "اجازات", "إجازة", "إجازات", "leave"], a: () => {
          return "سياسة الإجازات:\n• 21 يوم سنوي مدفوعة\n• رصيد الإجازات بيتجدد في يناير\n• الإجازة المرضية بتقرير طبي\n• الطلبات بتتقدم قبلها 3 أيام\n\nطلبات مفتوحة دلوقتي:\n" +
            bullets(LEAVES.map((l) => `• ${l.name} — ${l.type} — ${l.status}`));
        }},
        { k: ["مرتب", "مرتبات", "راتب", "رواتب", "payroll"], a: () => "المرتبات بتتصرف يوم 28 من كل شهر.\n• التأمينات الاجتماعية بتتخصم وتتورّد شهريًا\n• كشف المرتبات بيتقفل يوم 25\n• أي سلفة محتاجة موافقة المدير" },
        { k: ["وظيفه", "وظيفة", "شاغر", "شواغر", "توظيف", "تعيين"], a: () => "الشواغر الحالية:\n• مندوب مبيعات (خبرة سنة على الأقل)\n• أمين مخزن مساعد\n\nاللي بنقيسه: الالتزام، معرفة بالأصناف، والقدرة على التعامل مع العملاء. لو عندك حد ترشحه ابعتهولي." },
        { k: ["حضور", "انصراف", "تاخير", "تأخير", "بصمه"], a: () => "الحضور من 9:00 لـ5:00، السبت لـالخميس.\n• سماح ربع ساعة\n• التأخير المتكرر بيتخصم منه\n• البصمة على الموبايل" },
        { k: ["تدريب", "كورس", "تطوير"], a: () => "خطة التدريب للربع الجاي: تدريب على الأصناف الفنية للمبيعات، وتدريب على إجراءات المخزن للفريق الجديد. لو عايز حد معين يخش، قولّي." },
        { k: ["عقود", "عقد", "تامينات", "تأمينات"], a: () => "كل العقود سارية ومجددة، والتأمينات مظبوطة على 2 من الفريق. أي تعيين جديد بياخد أسبوع للورق." }
      ],
      fallback: "أنا مسؤول الموارد البشرية. أقدر أساعدك في:\n• الفريق وأدوارهم\n• الإجازات وسياساتها\n• الشواغر والتوظيف\n• الحضور والمرتبات\n\nجرّب: «مين في الفريق؟» أو «طلبات الإجازة»."
    },
    {
      id: "marketing", name: "التسويق", accent: "#b3561f", icon: ICONS.megaphone,
      employee: "منى شريف", role: "مسؤول التسويق",
      sample: "إيه نتيجة الحملات الشهر ده؟",
      chips: ["نتيجة الحملات", "إنستجرام", "ميزانية التسويق", "خطة المحتوى"],
      greet: "أهلًا بيك، أنا منى مسؤولة التسويق 👋\nأقدر أفيدك في الحملات، السوشيال ميديا، ميزانية التسويق، وخطة المحتوى.",
      rules: [
        { k: ["حملات", "حمله", "حملة", "كامبين", "campaign"], a: () => {
          return "الحملات الحالية:\n" + bullets(MARKETING.campaigns.map((c) =>
            `• ${c.name} (${c.channel}) — ${c.status} — ${c.result}`));
        }},
        { k: ["انستجرام", "انستقرام", "فولورز", "متابعين", "سوشيال", "instagram"], a: () => {
          const i = MARKETING.instagram;
          return `إنستجرام ${i.handle}:\n• المتابعين: ${num(i.followers)}\n• بوستات الشهر: ${i.postsMonth}\n• الوصول: ${num(i.reachMonth)}\n• زيارات البروفايل: ${num(i.visits)}\n\nأفضل نوع محتوى عندنا: بوستات الأصناف الفنية (كهرباء وموتورات).`;
        }},
        { k: ["الموقع", "ويب", "زيارات", "ترافيك", "seo", "جوجل"], a: () => {
          const w = MARKETING.website;
          return `الموقع:\n• زيارات الشهر: ${num(w.visitsMonth)}\n• ضغطات واتساب من الموقع: ${w.whatsappClicks}\n• ملاحظة: ${w.note}\n\nخطتي: تحسين العنوان والوصف بكلمات التوريدات، وتسجيل الشركة على جوجل.`;
        }},
        { k: ["ميزانيه", "ميزانية", "بيدجت", "مصروف", "مصاريف"], a: () => {
          const b = MARKETING.budget;
          return `ميزانية التسويق: ${fmt(b.total)}\nالمصروف: ${fmt(b.spent)} (${Math.round((b.spent / b.total) * 100)}%)\nالمتبقي: ${fmt(b.total - b.spent)}`;
        }},
        { k: ["خطه", "خطة", "محتوى", "بوست", "محتوي", "خطتنا"], a: () => {
          return "خطة المحتوى للأسبوع الجاي:\n" + bullets(MARKETING.plan.map((p, i) => `${i + 1}. ${p}`)) +
            "\n\nكل بوست بنزله بصورة مناسبة، وبنكتب وصف فيه كلمات البحث.";
        }},
        { k: ["ليدز", "ليد", "استفسار", "عملاء جدد", "طلبات"], a: () => {
          return `الاستفسارات الشهر ده:\n• من إنستجرام: 19 استفسار\n• من واتساب الموقع: ${MARKETING.website.whatsappClicks} ضغطة\n• من الإيميلات: ${MARKETING.outreach.replies} ردود\n\nأغلب الاستفسارات على أدوات الكهرباء والموتورات.`;
        }},
        { k: ["ايميل", "إيميل", "اوتراتش", "أوتراتش", "موردين", "بوابات"], a: () => {
          const o = MARKETING.outreach;
          return `حملة تسجيل الموردين:\n• إيميلات مرسلة: ${o.emailsSent}\n• ردود: ${o.replies}\n• بوابات اتسجلنا فيها: ${o.portals}\n\nنسبة الرد 8%، ومحتاجين متابعة تانية للشركات اللي مردتش.`;
        }},
        { k: ["ريلز", "ريل", "فيديو", "فيديوهات"], a: () => "الريلز:\n• ريل كل 2-3 أيام\n• موشن جرافيك بالبراند (من غير تصوير)\n• آخر ريل: تعريف بالشركة — 4.2 ألف مشاهدة\n\nالريل الجاي: جولة في المخزن." }
      ],
      fallback: "أنا مسؤولة التسويق. أقدر أساعدك في:\n• نتيجة الحملات\n• إنستجرام والموقع\n• ميزانية التسويق\n• خطة المحتوى والاستفسارات\n\nجرّب: «نتيجة الحملات» أو «خطة المحتوى»."
    },
    {
      id: "audit", name: "المراجعة الداخلية", accent: "#3f5b6e", icon: ICONS.shield,
      employee: "سلمى فتحي", role: "مراجع داخلي أول",
      sample: "إيه الملاحظات المفتوحة دلوقتي؟",
      chips: ["الملاحظات المفتوحة", "دورة المستندات", "نتيجة الجرد", "تقرير الشهر"],
      greet: "أهلًا بيك، أنا سلمى من المراجعة الداخلية 👋\nأقدر أفيدك في الملاحظات والمخالفات، دورة المستندات، مطابقة الجرد، الاعتمادات، وتقارير المراجعة.",
      rules: [
        { k: ["ملاحظات", "مخالفات", "فايندنج", "ملاحظه", "observations"], a: () => {
          const open = AUDIT.findings.filter((f) => f.status === "مفتوحة");
          const prog = AUDIT.findings.filter((f) => f.status === "قيد المعالجة");
          const done = AUDIT.findings.filter((f) => f.status === "اتقفلت");
          return "ملاحظات المراجعة:\n" + bullets(AUDIT.findings.map((f) =>
            `• ${f.id} (${f.area}) — ${f.desc} — مخاطرة ${f.risk} — ${f.status}`)) +
            `\n\nمفتوحة: ${open.length} · قيد المعالجة: ${prog.length} · اتقفلت: ${done.length}`;
        }},
        { k: ["مستندات", "دوره المستندات", "دورة المستندات", "اوراق", "ملف"], a: () => {
          const d = AUDIT.docs;
          return `دورة المستندات في آخر فحص: ${d.complete} من ${d.total} ملفات مكتملة.\n• الناقص: ${d.missing}\n\nالقاعدة عندنا: أمر شراء معتمد ← إذن استلام ← فاتورة/إذن صرف ← قيد في الحسابات. أي ملف ناقص خطوة بيتوقف عنده الصرف.`;
        }},
        { k: ["جرد", "مطابقه", "مطابقة", "فرق"], a: () => {
          const s = AUDIT.stockCheck;
          return `نتيجة مطابقة الجرد: فرق ${s.diffPct}% بين الدفتر والجرد الفعلي (${s.items} أصناف).\n• ${s.note}\n\nالتوصية: جرد أسبوعي للأصناف سريعة الحركة، وجرد شهري كامل قبل قفل الشهر.`;
        }},
        { k: ["اعتماد", "اعتمادات", "توقيع", "موافقات"], a: () => {
          const a = AUDIT.approvals;
          return `فحص الاعتمادات: ${a.missing} أوامر شراء من ${a.checked} من غير اعتماد المدير، و${a.invoicesWithoutPO} فواتير من غير أمر شراء مقابل.\n\nالتوصية: أي أمر شراء من غير اعتماد يتوقف، وأي فاتورة من غير أمر شراء ترجع للمشتريات.`;
        }},
        { k: ["تقرير", "تقارير", "ملخص"], a: () => {
          const open = AUDIT.findings.filter((f) => f.status === "مفتوحة").length;
          const high = AUDIT.findings.filter((f) => f.risk === "عالية").length;
          return `تقرير المراجعة لشهر ديسمبر:\n• ${AUDIT.findings.length} ملاحظات، ${open} مفتوحة\n• أعلى مخاطرة: ${high} ملاحظة عالية (${AUDIT.findings.find((f) => f.risk === "عالية").area})\n• آخر مراجعة: ${fmtDate(AUDIT.lastAudit)} — الجاية: ${fmtDate(AUDIT.nextAudit)}\n• المستندات: ${AUDIT.docs.complete} من ${AUDIT.docs.total} مكتملة`;
        }},
        { k: ["مخاطر", "risk", "خطوره", "خطورة"], a: () => {
          return "أعلى المخاطر دلوقتي:\n1. اعتماد أوامر الشراء — مخاطرة عالية\n2. أصناف تحت الحد الأدنى من غير أمر شراء — متوسطة\n3. متابعة تحصيل الفواتير القريبة من الاستحقاق — متوسطة\n\nالملاحظات المفتوحة كلها ليها مسؤول وميعاد، وبتتابع لحد ما تتقفل.";
        }},
        { k: ["خطه", "خطة", "برنامج", "جدول المراجعه", "الخطة"], a: () => "برنامج المراجعة للربع القادم:\n• يناير — المخازن والجرد\n• فبراير — المشتريات والموردين\n• مارس — الحسابات والتحصيل\n\nكل مراجعة بتطلع تقرير في 3 أيام عمل، والملاحظات بتتسجل بمسؤول وميعاد." }
      ],
      fallback: "أنا من المراجعة الداخلية. أقدر أساعدك في:\n• الملاحظات والمخالفات وحالتها\n• دورة المستندات الناقصة\n• نتيجة مطابقة الجرد\n• الاعتمادات وتقارير المراجعة\n\nجرّب: «الملاحظات المفتوحة» أو «دورة المستندات»."
    }
  ];


  /* ---------------- language: pick the department set ---------------- */
  const DEPT_LIST = (LANG === "en" && window.VC_EN_DEPTS)
    ? window.VC_EN_DEPTS.map((d) => Object.assign({}, d, { icon: ICONS[d.iconKey] || "" }))
    : DEPARTMENTS;

  /* ---------------- AI (Cloudflare Worker) ---------------- */
  const AI = { url: "https://united-ai.aboalih858.workers.dev", ready: false };

  function deptContext(id) {
    if (id === "purchasing") return "الموردين: " + SUPPLIERS.map(s => `${s.name} (${s.cat}) توريد ${s.lead} أيام تقييم ${s.rating}/5`).join(" | ") +
      "\nأسعار الأصناف: " + ITEMS.map(i => `${i.name} ${i.price} ج.م / ${i.unit}`).join(" | ") +
      "\nأوامر الشراء: " + PURCHASE_ORDERS.map(p => `${p.id} ${p.supplier} ${p.total} ج.م ${p.status}`).join(" | ");
    if (id === "warehouse") return "الأصناف: " + ITEMS.map(i => `${i.name} (${i.code}) رصيد ${i.stock} ${i.unit} الحد ${i.min} مكان ${i.wh} سعر ${i.price}`).join(" | ") +
      `\nقيمة المخزون ${totalStockValue()} ج.م — أصناف تحت الحد: ${lowStock().map(i => i.name).join(", ")}`;
    if (id === "sales") return `مبيعات الشهر ${FINANCE.salesMonth} ج.م — الهدف ${COMPANY.salesTarget}\n` +
      "العملاء: " + CUSTOMERS.map(c => `${c.name} (${c.sector}) مستحق ${c.outstanding} ج.م آخر فاتورة ${c.last}`).join(" | ") +
      "\nالفواتير: " + INVOICES.map(i => `${i.id} ${i.customer} ${i.amount} ${i.status}`).join(" | ");
    if (id === "accounting") return "الفواتير: " + INVOICES.map(i => `${i.id} ${i.customer} ${i.amount} ج.م استحقاق ${i.due} ${i.status}`).join(" | ") +
      `\nإجمالي المستحقات ${totalDue()} ج.م — مشتريات الشهر ${FINANCE.purchasesMonth} — مصروفات ${FINANCE.expensesMonth} — سيولة ${FINANCE.cashInBank}`;
    if (id === "hr") return "الفريق: " + TEAM.map(t => `${t.name} ${t.title} (${t.years} سنوات)`).join(" | ") +
      "\nطلبات إجازة: " + LEAVES.map(l => `${l.name} ${l.type} ${l.status}`).join(" | ");
    if (id === "marketing") return `إنستجرام ${MARKETING.instagram.handle}: ${MARKETING.instagram.followers} متابع، ${MARKETING.instagram.postsMonth} بوست، وصول ${MARKETING.instagram.reachMonth}` +
      `\nالموقع: ${MARKETING.website.visitsMonth} زيارة، ${MARKETING.website.whatsappClicks} ضغطة واتساب` +
      `\nالحملات: ${MARKETING.campaigns.map(c => `${c.name} (${c.channel}) ${c.status} ${c.result}`).join(" | ")}` +
      `\nالميزانية ${MARKETING.budget.total} المصروف ${MARKETING.budget.spent}` +
      `\nخطة المحتوى: ${MARKETING.plan.join(" | ")}`;
    if (id === "audit") return "ملاحظات المراجعة: " + AUDIT.findings.map(f => `${f.id} ${f.area} — ${f.desc} — مخاطرة ${f.risk} — ${f.status}`).join(" | ") +
      `\nدورة المستندات: ${AUDIT.docs.complete} من ${AUDIT.docs.total} مكتملة، الناقص: ${AUDIT.docs.missing}` +
      `\nالجرد: فرق ${AUDIT.stockCheck.diffPct}% في ${AUDIT.stockCheck.items} أصناف` +
      `\nالاعتمادات: ${AUDIT.approvals.missing} من ${AUDIT.approvals.checked} من غير اعتماد`;
    return "";
  }

  async function aiCheck() {
    try {
      const r = await fetch(AI.url + "/", { cache: "no-store" });
      const j = await r.json();
      AI.ready = Boolean(j && j.ok);
    } catch (e) { AI.ready = false; }
    const b = document.getElementById("aiBadge");
    if (b) b.hidden = !AI.ready;
  }

  async function aiReply(d, q, hist) {
    const msgs = (hist || []).filter(m => m && m.text).slice(-6)
      .map(m => ({ role: m.who === "bot" ? "model" : "user", text: m.text }));
    if (!msgs.length || msgs[msgs.length - 1].role !== "user") msgs.push({ role: "user", text: q });
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 22000);
    try {
      const r = await fetch(AI.url + "/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ dept: d.name, persona: d.employee + " — " + d.role, context: deptContext(d.id), messages: msgs }),
        signal: ctl.signal
      });
      clearTimeout(timer);
      if (!r.ok) return "";
      const j = await r.json();
      return (j && j.text ? String(j.text).trim() : "");
    } catch (e) { clearTimeout(timer); return ""; }
  }

  /* ---------------- voice (mic + TTS) ---------------- */
  const VOICE_BY_DEPT = {
    purchasing: { rate: 1.00, pitch: 1.15 },
    warehouse:  { rate: 0.95, pitch: 0.85 },
    sales:      { rate: 1.06, pitch: 1.00 },
    accounting: { rate: 0.99, pitch: 1.25 },
    hr:         { rate: 0.97, pitch: 1.05 },
    marketing:  { rate: 1.08, pitch: 1.20 },
    audit:      { rate: 0.94, pitch: 1.10 }
  };


  /* ---------------- server-side Arabic TTS ---------------- */
  const AudioPlayer = (() => {
    let el = null;
    return async function play(text, dept) {
      if (!Voice.speakOn) return;
      const clean = String(text).replace(/[•·—–_*#]/g, " ").replace(/\s+/g, " ").trim().slice(0, 300);
      if (!clean) return;
      try {
        if (!Voice.audio) { Voice.audio = new Audio(); Voice.audio.preload = "auto"; }
        el = Voice.audio;
        el.pause();
        const r = await fetch(AI.url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ mode: "tts", text: clean })
        });
        if (!r.ok) throw new Error("tts_http");
        const j = await r.json();
        if (!j.audio) throw new Error("tts_empty");
        el.src = "data:" + (j.mime || "audio/wav") + ";base64," + j.audio;
        el.playbackRate = (dept && VOICE_BY_DEPT[dept.id]) ? Math.min(1.15, Math.max(0.95, VOICE_BY_DEPT[dept.id].rate)) : 1;
        const p = el.play();
        if (p && p.then) p.then(() => { Voice.serverOk = true; }).catch(() => { Voice.serverOk = false; Voice.speak(text, dept, true); });
      } catch (e) {
        Voice.serverOk = false;
        Voice.speak(text, dept, true);
      }
    };
  })();


  async function playFor(btn, text, dept) {
    const clean = String(text).replace(/[•·—–_*#]/g, " ").replace(/\s+/g, " ").trim().slice(0, 300);
    if (!clean) return;
    if (!Voice.audio) { Voice.audio = new Audio(); Voice.audio.preload = "auto"; }
    const el = Voice.audio;
    if (btn._src) {
      try { el.pause(); el.src = btn._src; el.playbackRate = 1; el.play(); btn.classList.add("playing"); } catch (e) {}
      return;
    }
    btn.disabled = true;
    btn.textContent = "⏳";
    try {
      const r = await fetch(AI.url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ mode: "tts", text: clean }) });
      if (!r.ok) throw new Error("tts_http");
      const j = await r.json();
      if (!j.audio) throw new Error("tts_empty");
      btn._src = "data:" + (j.mime || "audio/wav") + ";base64," + j.audio;
      el.pause();
      el.src = btn._src;
      el.playbackRate = (dept && VOICE_BY_DEPT[dept.id]) ? Math.min(1.15, Math.max(0.95, VOICE_BY_DEPT[dept.id].rate)) : 1;
      el.play();
      btn.classList.add("playing");
      Voice.serverOk = true;
    } catch (e) {
      Voice.serverOk = false;
      Voice.speak(text, dept, true);
    } finally {
      btn.disabled = false;
      btn.textContent = "🔊";
    }
  }

  const Voice = {
    SR: window.SpeechRecognition || window.webkitSpeechRecognition || null,
    synth: window.speechSynthesis || null,
    audio: null,
    serverOk: null,
    unlocked: false,
    silentSrc: null,
    recog: null, listening: false, speakOn: false,
    init() {
      try { this.speakOn = localStorage.getItem("vc-speak") !== "0"; } catch (e) { this.speakOn = true; }
      const sp = $("#speakBtn");
      if (sp) {
        sp.setAttribute("aria-pressed", this.speakOn ? "true" : "false");
        sp.textContent = this.speakOn ? "🔊" : "🔇";
        if (!this.synth) sp.hidden = true;
        sp.addEventListener("click", () => {
          if (this.speakOn) {
            this.speakOn = false;
            sp.setAttribute("aria-pressed", "false");
            sp.textContent = "🔇";
            sp.title = L("الصوت مقفول — اضغط للتشغيل");
            try { localStorage.setItem("vc-speak", "0"); } catch (e) {}
            if (this.synth) this.synth.cancel();
            this.toast("الصوت اتقفل — الردود هتظهر كتابة بس");
          } else {
            this.unlock();
            this.prime();
            this.enableSpeak();
            const hasAr = (this.synth && (this.synth.getVoices() || []).some((v) => /^ar/i.test(v.lang)));
            if (!hasAr && this.serverOk === false) {
              this.toast("الصوت من السيرفر مش واصل — من إعدادات أندرويد نزّل صوت عربي (Text-to-speech).");
            }
          }
        });
      }
      const mic = $("#micBtn");
      // أي لمسة حقيقية من المستخدم بتفتح الصوت (شرط أندرويد كروم)
      document.addEventListener("pointerdown", () => {
        this.unlock();
        if (!this._primed) this.prime();
        if (this._queue && this.speakOn) {
          const q = this._queue;
          this._queue = null;
          setTimeout(() => this.speak(q.text, q.dept), 120);
        }
      }, { passive: true });
      if (!mic) return;
      if (!this.SR) { mic.hidden = true; return; }
      mic.addEventListener("click", () => this.toggle());
    },
    toggle() {
      const mic = $("#micBtn");
      if (this.listening) { try { this.recog.stop(); } catch (e) {} return; }
      try {
        if (!this.recog) {
          const r = new this.SR();
          r.lang = LANG === "en" ? "en-US" : "ar-EG";
          r.interimResults = true;
          r.continuous = false;
          r.maxAlternatives = 1;
          r.onresult = (e) => {
            let txt = "";
            for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript;
            const inp = $("#chatInput");
            inp.value = txt;
            const last = e.results[e.results.length - 1];
            if (last && last.isFinal) {
              this.listening = false;
              if (mic) mic.classList.remove("on");
              if (txt.trim()) chat.send(txt.trim());
            }
          };
          r.onerror = (e) => {
            this.listening = false;
            if (mic) mic.classList.remove("on");
            const map = {
              "not-allowed": "الميكروفون مرفوض — اسمح للموقع بالميكروفون من إعدادات المتصفح، أو اكتب سؤالك.",
              "service-not-allowed": "المتصفح مش سامح بالصوت — اكتب سؤالك عادي.",
              "no-speech": "مسمعتش حاجة — جرّب تاني.",
              "audio-capture": "مفيش ميكروفون متاح على الجهاز.",
              "network": "التحويل للكلام محتاج إنترنت — جرّب تاني."
            };
            this.toast(L(map[e.error] || "الصوت مش شغال دلوقتي — اكتب سؤالك عادي."));
          };
          r.onend = () => { this.listening = false; if (mic) mic.classList.remove("on"); };
          this.recog = r;
        }
        this.recog.start();
        this.listening = true;
        if (mic) mic.classList.add("on");
        if (!this.speakOn) this.enableSpeak(true);
        this.unlock();
        this.prime();
        this.toast("اتفضل اتكلم… (هقرا الرد بصوت)");
      } catch (e) {
        this.listening = false;
        if (mic) mic.classList.remove("on");
        this.toast("الصوت مش متاح — اكتب سؤالك عادي.");
      }
    },
    makeSilent() {
      try {
        const rate = 8000, n = 400;
        const buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
        const w = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
        w(0, "RIFF"); dv.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt ");
        dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
        dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true);
        dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
        w(36, "data"); dv.setUint32(40, n * 2, true);
        return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
      } catch (e) { return null; }
    },
    unlock() {
      if (this.unlocked) return;
      try {
        if (!this.audio) this.audio = new Audio();
        if (!this.silentSrc) this.silentSrc = this.makeSilent();
        if (!this.silentSrc) return;
        this.audio.src = this.silentSrc;
        const p = this.audio.play();
        if (p && p.then) p.then(() => { this.unlocked = true; }).catch(() => {});
        else this.unlocked = true;
      } catch (e) {}
    },
    enableSpeak(silent) {
      this.speakOn = true;
      const sp = $("#speakBtn");
      if (sp) {
        sp.setAttribute("aria-pressed", "true");
        sp.textContent = "🔊";
        sp.title = L("الصوت شغال — اضغط للإيقاف");
      }
      try { localStorage.setItem("vc-speak", "1"); } catch (e) {}
      if (!silent) this.toast("الصوت شغال — هقرا الردود");
    },
    prime() {
      // لازم أول تشغيل للصوت يحصل جوه لمسة المستخدم، وإلا أندرويد كروم بيمنعه
      if (!this.synth) return;
      try {
        this.synth.cancel();
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        u.lang = LANG === "en" ? "en-US" : "ar-EG";
        u.onend = () => { this._primed = true; };
        this.synth.speak(u);
        this._primed = true;
      } catch (e) {}
    },
    pickVoice(order) {
      const vs = (this.synth.getVoices() || []).filter((v) => (LANG === "en" ? /^en/i : /^ar/i).test(v.lang));
      if (!vs.length) return null;
      return vs[Math.abs(order) % vs.length];
    },
    play(text, dept) {
      if (LANG === "en") { this.speak(text, dept); return Promise.resolve(); }
      return AudioPlayer(text, dept);
    },
    speak(text, dept, quiet) {
      if (!this.synth || !text || !this.speakOn) return;
      const clean = String(text).replace(/[•·—–_*#]/g, " ").replace(/\s+/g, " ").slice(0, 600);
      const v = (dept && VOICE_BY_DEPT[dept.id]) || { rate: 1, pitch: 1 };
      const order = Object.keys(VOICE_BY_DEPT).indexOf(dept ? dept.id : "");
      const go = () => {
        try {
          if (this.synth.paused) this.synth.resume();
          const u = new SpeechSynthesisUtterance(clean);
          const voice = this.pickVoice(order < 0 ? 0 : order);
          if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = LANG === "en" ? "en-US" : "ar"; }
          u.rate = v.rate;
          u.pitch = v.pitch;
          u.volume = 1;
          u.onstart = () => { this._spoke = true; };
          u.onerror = (e) => {
            if (e && e.error === "not-allowed") this._queue = { text, dept };
            if (quiet) return;
            if (this._warned) return;
            this._warned = true;
            this.toast("الصوت مش راضي يشتغل على المتصفح ده — جرّب من كروم، أو نزّل صوت عربي من إعدادات أندرويد.");
          };
          this.synth.speak(u);
        } catch (e) {}
      };
      try {
        this.synth.cancel();
        setTimeout(go, 90);
        // لو قائمة الأصوات لسه فاضية، نجرب تاني أول ما توصل
        if (!(this.synth.getVoices() || []).length) {
          const once = () => {
            if (this._spoke) return;
            try { this.synth.cancel(); } catch (e) {}
            setTimeout(go, 60);
          };
          try { this.synth.addEventListener("voiceschanged", once, { once: true }); } catch (e) {}
        }
      } catch (e) {}
    },
    toast(msg) {
      const t = $("#toast");
      if (!t) return;
      t.textContent = L(msg);
      t.hidden = false;
      clearTimeout(this._tt);
      this._tt = setTimeout(() => { t.hidden = true; }, 3200);
    }
  };

  /* ---------------- global intents ---------------- */
  function globalReply(q) {
    const g = norm(q);
    if (LANG === "en") {
      if (/^(hi|hello|hey|good morning|good afternoon|good evening|salam|salaam)\b/.test(g) || hasAny(g, ["hello there", "good day"]))
        return tr("greet.reply", "");
      if (hasAny(g, ["thank", "thanks", "appreciate it"])) return tr("thanks.reply", "");
      if (hasAny(g, ["who are you", "what are you", "your name", "what can you do", "what do you do", "help"])) return tr("who.reply", "");
      if (hasAny(g, ["goodbye", "bye", "see you", "that's all"])) return tr("bye.reply", "");
      return null;
    }
    if (/^(السلام|سلام|هاي|هلا|اهلا|أهلا|ازيك|ازيكم|صباح|مساء)/.test(g) || hasAny(g, ["السلام عليكم", "صباح الخير", "مساء الخير", "اخبارك"]))
      return "وعليكم السلام ورحمة الله 🌿\nأنا تحت أمرك — اسألني في أي حاجة تخص القسم وأنا أرد عليك بالأرقام.";
    if (hasAny(g, ["شكرا", "شكرًا", "تسلم", "متشكر", "برافو"]))
      return "العفو 🙏 أي حاجة تانية تحت أمرك.";
    if (hasAny(g, ["مين انت", "انت مين", "اسمك", "بتعمل ايه", "بتعرف", "مساعدة", "ساعدني", "help"]))
      return "أنا الموظف المسؤول عن القسم ده في الشركة الافتراضية.\nشغلي إني أرد على أسئلتك من بيانات القسم نفسها: أرقام، حالات، وإجراءات.\nاكتب سؤالك عادي بالعربي، أو اختار من الأسئلة السريعة تحت.";
    if (hasAny(g, ["مع السلامه", "مع السلامة", "باي", "سلام"]))
      return "في رعاية الله 👋 أي وقت تحتاجني أنا هنا.";
    return null;
  }

  function answer(dept, q) {
    const g = globalReply(q);
    if (g) return g;
    const t = norm(q);
    let best = null, bestScore = 0;
    dept.rules.forEach((r) => {
      let s = 0;
      r.k.forEach((k) => { if (t.indexOf(norm(k)) !== -1) s += norm(k).length > 4 ? 2 : 1; });
      if (r.w) s *= r.w;
      if (s > bestScore) { bestScore = s; best = r; }
    });
    if (best && bestScore > 0) return best.a(q);
    return dept.fallback;
  }

  /* ---------------- render: page ---------------- */
  function heroKpis() {
    const items = [
      { v: fmt(FINANCE.salesMonth), l: tr("kpi.heroSales", "مبيعات الشهر") },
      { v: num(openPOs().length), l: tr("kpi.heroPO", "أوامر شراء مفتوحة") },
      { v: num(lowStock().length), l: tr("kpi.heroLow", "أصناف تحت الحد") },
      { v: fmt(totalDue()), l: tr("kpi.heroDue", "مستحقات العملاء") }
    ];
    $("#heroKpis").innerHTML = items.map((i) =>
      `<div class="hero-kpi"><b>${i.v}</b><span>${i.l}</span></div>`).join("");
  }

  function kpiCards() {
    const pct = Math.round((FINANCE.salesMonth / COMPANY.salesTarget) * 100);
    const cards = [
      { v: fmt(FINANCE.salesMonth), l: (LANG === "en" ? COMPANY.month + " sales" : "مبيعات " + COMPANY.month), note: `${pct}${tr("kpi.ofTarget", "% من الهدف")}`, accent: "#1f7a52" },
      { v: fmt(totalDue()), l: tr("kpi.receivables", "مستحقات على العملاء"), note: `${dueInvoices().length} ${tr("kpi.invoicesN", "فواتير")}`, accent: "#8a5a1c", warn: true },
      { v: num(openPOs().length), l: tr("kpi.openPO", "أوامر شراء مفتوحة"), note: tr("kpi.openPONote", "بانتظار موافقة أو توريد"), accent: "#2b5c9b" },
      { v: num(lowStock().length), l: tr("kpi.low", "أصناف تحت الحد الأدنى"), note: tr("kpi.lowNote", "محتاجة توريد"), accent: "#b83b3b", warn: true },
      { v: fmt(totalStockValue()), l: tr("kpi.stockValue", "قيمة المخزون"), note: `${ITEMS.length} ${tr("kpi.itemsN", "صنف")}`, accent: "#6b4a8f" }
    ];
    $("#kpiGrid").innerHTML = cards.map((c) =>
      `<div class="kpi" style="--accent:${c.accent}"><b>${c.v}</b><span>${c.l}</span><em class="${c.warn ? "warn" : ""}">${c.note}</em></div>`).join("");
  }


  /* ---------------- avatars ---------------- */
  const AVATAR_LOOK = {
    purchasing: { skin: "#f0c3a0", hair: "#3a271c", style: "bun",    tone: "#1f6f5c" },
    warehouse:  { skin: "#e2ac82", hair: "#1f1712", style: "short",  tone: "#2b5c9b" },
    sales:      { skin: "#efc09b", hair: "#241a13", style: "short",  tone: "#8a5a1c" },
    accounting: { skin: "#f4cca9", hair: "#4a3426", style: "hijab",  tone: "#6b4a8f" },
    hr:         { skin: "#e6b189", hair: "#1b1410", style: "short",  tone: "#1f7a52" },
    marketing:  { skin: "#f2c6a5", hair: "#33241b", style: "long",   tone: "#a8457d" },
    audit:      { skin: "#eec19e", hair: "#2a1d16", style: "hijab",  tone: "#b83b3b" },
    management: { skin: "#eebf9a", hair: "#20170f", style: "short",  tone: "#0d2440" }
  };

  function avatarSVG(d, size) {
    const a = AVATAR_LOOK[d.id] || AVATAR_LOOK.management;
    const accent = d.accent || a.tone;
    const gid = "avg-" + d.id;
    const s = size || 46;
    const hair = a.hair, skin = a.skin;
    let back = "", front = "";
    if (a.style === "hijab") {
      back = `<circle cx="32" cy="27" r="14.6" fill="${a.tone}"/>`;
      front = `<path d="M20.4 25.2c1.7-5.9 6.2-9.2 11.6-9.2s9.9 3.3 11.6 9.2c-3.1-2.7-7.1-4-11.6-4s-8.5 1.3-11.6 4z" fill="${a.tone}"/>`;
    } else if (a.style === "long") {
      back = `<circle cx="32" cy="27" r="14.6" fill="${hair}"/>
        <path d="M18.2 26.5c0-3 1.2-5.6 2.6-7.2v13.2c0 4.2-.6 8.2-1.6 12-1-5.4-1-12.4-1-18z" fill="${hair}" opacity=".92"/>`;
      front = `<path d="M20.8 25.4c.8-6.4 5.2-10.2 11.2-10.2s10.4 3.8 11.2 10.2c-1.8-2.8-4.6-4.2-7.6-4.6-2.6-.4-6-.2-8.6 1-1.6.8-3.2 1.9-6.2 3.6z" fill="${hair}"/>`;
    } else if (a.style === "bun") {
      back = `<circle cx="32" cy="27" r="14.2" fill="${hair}"/><circle cx="32" cy="11.4" r="4.9" fill="${hair}"/>`;
      front = `<path d="M20.4 25.6c.7-6.5 5-10.3 11.6-10.3s10.9 3.8 11.6 10.3c-1.7-2.7-4.4-4.1-7.4-4.5-2.8-.4-6.4-.2-9 1-1.8.8-3.4 1.9-6.8 3.5z" fill="${hair}"/>`;
    } else {
      back = `<circle cx="32" cy="27" r="14.2" fill="${hair}"/>`;
      front = `<path d="M20.5 25.4c.6-6.6 5-10.4 11.5-10.4s10.9 3.8 11.5 10.4c-1.7-2.7-4.4-4.1-7.4-4.5-2.8-.4-6.4-.2-9 1-1.8.8-3.4 1.9-6.6 3.5z" fill="${hair}"/>`;
    }
    return `<span class="ava" style="width:${s}px;height:${s}px" aria-hidden="true">
      <svg viewBox="0 0 64 64" role="presentation">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stop-color="rgba(255,255,255,.34)"/><stop offset="1" stop-color="rgba(0,0,0,.34)"/></linearGradient></defs>
        <circle cx="32" cy="32" r="32" fill="${accent}"/>
        <circle cx="32" cy="32" r="32" fill="url(#${gid})"/>
        <circle cx="32" cy="32" r="31" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.6"/>
        <path d="M10 61c2.8-7.6 11-12.8 22-12.8s19.2 5.2 22 12.8z" fill="#f7fafc"/>
        ${back}
        <circle cx="32" cy="27.6" r="12.2" fill="${skin}"/>
        ${front}
        <circle class="ava-eye" cx="27.6" cy="27.8" r="1.6" fill="#2b2118"/>
        <circle class="ava-eye" cx="36.4" cy="27.8" r="1.6" fill="#2b2118" style="animation-delay:.14s"/>
        <path d="M28.4 32.9c2 2.4 5.2 2.4 7.2 0" fill="none" stroke="#a9613f" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M27.4 48.4 32 52.6l4.6-4.2 2.8 1.7-7.4 7.9-7.4-7.9z" fill="${accent}"/>
      </svg>
      <i class="ava-live"></i>
    </span>`;
  }

  /* ---------------- motion ---------------- */
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function countUp(el, target, suffix) {
    const done = () => { el.textContent = Number(target).toLocaleString("en-US") + suffix; };
    if (reduceMotion() || !target) { done(); return; }
    const dur = 850, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = target * eased;
      el.textContent = (target % 1 ? Number(v.toFixed(1)) : Math.round(v)).toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
    setTimeout(done, dur + 400);
  }

  function animateKpis() {
    document.querySelectorAll(".kpi b, .hero-kpi b").forEach((b) => {
      const m = b.textContent.trim().match(/^([\d.,]+)(.*)$/);
      if (!m) return;
      const target = parseFloat(m[1].replace(/,/g, ""));
      if (!isFinite(target)) return;
      countUp(b, target, m[2]);
    });
  }

  function applyReveal() {
    if (reduceMotion() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    const revealNow = () => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15) el.classList.add("in");
      });
    };
    setTimeout(revealNow, 900);
    window.addEventListener("load", () => setTimeout(revealNow, 120));
    document.querySelectorAll(".hero-copy, .hero-card, .section-head, .kpi, .dept, .how-card, .contact-in").forEach((el, i) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(340, (i % 6) * 65) + "ms";
      io.observe(el);
    });
  }

  function headerScroll() {
    const bar = document.querySelector(".topbar");
    if (!bar) return;
    const on = () => bar.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", on, { passive: true });
    on();
  }

  function initials(name) { return name.trim().split(" ").slice(0, 2).map((w) => w[0]).join(""); }

  function deptCards() {
    $("#deptGrid").innerHTML = DEPT_LIST.map((d) => {
      const stat = d.id === "purchasing" ? `${SUPPLIERS.length} ${tr("stat.suppliers", "موردين")}`
        : d.id === "warehouse" ? `${ITEMS.length} ${tr("stat.items", "صنف")}`
        : d.id === "sales" ? `${CUSTOMERS.length} ${tr("stat.customers", "عملاء")}`
        : d.id === "accounting" ? `${INVOICES.length} ${tr("stat.invoices", "فواتير")}`
        : d.id === "marketing" ? `${MARKETING.instagram.followers} ${tr("stat.followers", "متابع")}`
        : d.id === "audit" ? `${AUDIT.findings.filter((f) => f.status === "مفتوحة").length} ${tr("stat.findings", "ملاحظات مفتوحة")}`
        : `${TEAM.length} ${tr("stat.team", "أفراد")}`;
      return `<article class="dept" style="--accent:${d.accent}">
        <div class="dept-top">
          <span class="dept-icon">${d.icon}</span>
          <div>
            <h3>${d.name}</h3>
            <small>${stat}</small>
          </div>
        </div>
        <div class="emp">
          ${avatarSVG(d, 52)}
          <span class="emp-info"><b>${d.employee}</b><span>${d.role}</span></span>
        </div>
        <div class="dept-q">${tr("dept.tryAsk", "جرب تسأل:")} <b>${d.sample}</b></div>
        <button class="dept-btn" type="button" data-open-dept="${d.id}">${tr("dept.chatWith", "كلّم")} ${d.employee.split(" ")[0]} ${LANG === "en" ? "→" : "←"}</button>
      </article>`;
    }).join("");
  }

  function contactInfo() {
    $("#contactLine").textContent = LANG === "en"
      ? `${COMPANY.address} · ${COMPANY.phone} · ${COMPANY.month}`
      : `${COMPANY.address} · تليفون ${COMPANY.phone} · ${COMPANY.month}`;
    const a = $("#contactPhone");
    a.href = "tel:" + COMPANY.phoneIntl;
    a.textContent = tr("contact.call", "اتصال") + " " + COMPANY.phone;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------------- chat ---------------- */
  const chat = {
    dept: null,
    history: {},
    open(id) {
      const d = DEPT_LIST.find((x) => x.id === id);
      if (!d) return;
      this.dept = d;
      $("#chatName").textContent = d.employee;
      $("#chatRole").textContent = d.role + " · " + d.name;
      const chatAva = $("#chatAvatar");
      chatAva.className = "avatar-lg";
      chatAva.style.background = "transparent";
      chatAva.innerHTML = avatarSVG(d, 52);
      $("#chatChips").innerHTML = d.chips.map((c) => `<button class="chip" type="button" data-chip="${c}">${c}</button>`).join("");
      const body = $("#chatBody");
      body.innerHTML = "";
      const saved = this.history[d.id];
      if (saved && saved.length) {
        saved.forEach((m) => this.bubble(m.who, m.text, m.time, true));
      } else {
        this.bubble("bot", d.greet, null, true);
        this.history[d.id] = [{ who: "bot", text: d.greet, time: this.now() }];
      }
      body.scrollTop = body.scrollHeight;
      $("#chatPanel").classList.add("open");
      $("#chatPanel").setAttribute("aria-hidden", "false");
      $("#chatOverlay").hidden = false;
      document.body.style.overflow = window.innerWidth < 641 ? "hidden" : "";
      setTimeout(() => $("#chatInput").focus(), 260);
    },
    close() {
      $("#chatPanel").classList.remove("open");
      $("#chatPanel").setAttribute("aria-hidden", "true");
      $("#chatOverlay").hidden = true;
      document.body.style.overflow = "";
    },
    now() {
      return new Date().toLocaleTimeString(LANG === "en" ? "en-US" : "ar-EG", { hour: "2-digit", minute: "2-digit" });
    },
    bubble(who, text, time, skipAnim) {
      const el = document.createElement("div");
      el.className = "msg " + (who === "me" ? "me" : "bot");
      el.innerHTML = this.escape(text).replace(/\n/g, "<br>") +
        `<time>${time || this.now()}</time>` +
        (who === "me" ? "" : `<button class="play-btn" type="button" aria-label="${L("اسمع الرد")}" title="${L("اسمع الرد بصوت")}">🔊</button>`);
      if (skipAnim) el.style.animation = "none";
      $("#chatBody").appendChild(el);
      return el;
    },
    escape(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    },
    typing(on) {
      const ex = $("#typing");
      if (!on) { if (ex) ex.remove(); return; }
      if (ex) return;
      const el = document.createElement("div");
      el.className = "typing"; el.id = "typing";
      el.innerHTML = "<i></i><i></i><i></i>";
      $("#chatBody").appendChild(el);
      $("#chatBody").scrollTop = $("#chatBody").scrollHeight;
    },
    send(text) {
      const d = this.dept;
      if (!d || !text.trim()) return;
      const msg = text.trim().slice(0, 300);
      Voice.unlock();
      const t = this.now();
      this.bubble("me", msg, t);
      (this.history[d.id] = this.history[d.id] || []).push({ who: "me", text: msg, time: t });
      $("#chatInput").value = "";
      const canned = answer(d, msg);
      this.typing(true);
      const delay = Math.min(1500, 350 + canned.length * 6);
      const finish = (txt) => {
        this.typing(false);
        const rt = this.now();
        this.bubble("bot", txt, rt);
        Voice.play(txt, d);
        this.history[d.id].push({ who: "bot", text: txt, time: rt });
        if (this.history[d.id].length > 60) this.history[d.id] = this.history[d.id].slice(-60);
        try { localStorage.setItem(LANG === "en" ? "vc-chat-en" : "vc-chat", JSON.stringify(this.history)); } catch (e) {}
        $("#chatBody").scrollTop = $("#chatBody").scrollHeight;
      };
      if (AI.ready) {
        const hist = this.history[d.id].slice(-6);
        aiReply(d, msg, hist).then((txt) => finish(txt || canned)).catch(() => finish(canned));
      } else {
        setTimeout(() => finish(canned), delay);
      }
      $("#chatBody").scrollTop = $("#chatBody").scrollHeight;
    }
  };

  /* ---------------- wiring ---------------- */
  function init() {
    const CHAT_KEY = LANG === "en" ? "vc-chat-en" : "vc-chat";
    try { chat.history = JSON.parse(localStorage.getItem(CHAT_KEY) || "{}") || {}; } catch (e) { chat.history = {}; }
    heroKpis(); kpiCards(); deptCards(); contactInfo();
    animateKpis(); applyReveal(); headerScroll();
    if (LANG !== "en") aiCheck();
    Voice.init();

    document.addEventListener("click", (e) => {
      const pb = e.target.closest(".play-btn");
      if (pb) {
        const bubble = pb.closest(".msg");
        const txt = bubble ? bubble.innerText.replace(/\n\d{1,2}:\d{2}\s*[صم]?$/,"").trim() : "";
        playFor(pb, txt, chat.dept);
        return;
      }
      const opener = e.target.closest("[data-open-dept]");
      if (opener) { chat.open(opener.getAttribute("data-open-dept")); return; }
      const chip = e.target.closest("[data-chip]");
      if (chip) { chat.send(chip.getAttribute("data-chip")); return; }
    });
    $("#chatClose").addEventListener("click", () => chat.close());
    $("#chatOverlay").addEventListener("click", () => chat.close());
    $("#chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      chat.send($("#chatInput").value);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("#chatPanel").classList.contains("open")) chat.close();
    });
  }

  /* helpers the English department set (i18n.js) answers with */
  window.VC_HELP = {
    openPOs: openPOs, dueInvoices: dueInvoices, totalDue: totalDue, lowStock: lowStock,
    totalStockValue: totalStockValue, bullets: bullets, fmt: fmt, num: num, fmtDate: fmtDate,
    findItem: findItem, findCustomer: findCustomer, supForItem: supForItem
  };

  if (typeof window !== "undefined") window.VC = { answer: answer, DEPARTMENTS: DEPT_LIST, findItem: findItem, chat: chat, voice: Voice };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
