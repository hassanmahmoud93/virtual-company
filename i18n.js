/* ===========================================================
   i18n.js — English layer for the virtual company demo
   Loaded after data.js and before app.js.
   Arabic is authored in the markup/app; this file supplies English.
   All names and numbers are fictional demo data.
   =========================================================== */
(function () {
  "use strict";

  var LANG = window.VC_LANG === "en" ? "en" : "ar";

  /* ---------------- UI strings ---------------- */
  var EN = {
    "brand.mark": "D",
    "hall.canvas": "3D view of the company departments",
    "kpis.aria": "Company figures",
    "depts.aria": "Company departments",
    "chat.panel": "Employee chat",
    "cur": "EGP",

    "meta.title": "Virtual Company — live showcase",
    "meta.desc": "A working demo of a company staffed by virtual employees: seven departments, each one answering questions from its own data. Fictional data only.",

    "brand.name": "Demo Co.",
    "brand.sub": "Virtual company showcase",
    "brand.aria": "Demo Co. home",

    "nav.hall": "The hall",
    "nav.departments": "Departments",
    "nav.how": "How it works",
    "nav.contact": "Contact",
    "pill.demo": "Live demo",

    "hero.eyebrow": "VIRTUAL COMPANY",
    "hero.h1": "Every department comes with someone who answers",
    "hero.lede": "Seven departments, and in each one a virtual employee who knows that department's numbers: stock on hand, suppliers and purchase orders, customers and quotes, invoices and receivables, the team and leave, marketing campaigns, and internal audit findings. Ask in plain English and you get the figure, not a runaround.",
    "hero.cta1": "Try it: talk to the sales manager",
    "hero.cta2": "See every department",
    "hero.note": "Rule-based answers built on the company's own data. No paid AI subscription, no setup.",
    "hero.cardTitle": "December 2026 snapshot",

    "hall.h2": "The company hall",
    "hall.p": "Seven employees, one desk each. Click any robot and start talking.",
    "hall.hud": "December sales",
    "hall.hint": "Click any robot 👆",
    "hall.fallback": "Your browser doesn't run WebGL, so the 3D hall can't load. Use the department cards below.",

    "depts.h2": "Departments",
    "depts.p": "Pick a department and talk to the person who runs it.",

    "how.h2": "How this demo works",
    "how.p": "One clear idea, built simply enough to sit on top of real AI employees later.",
    "how.c1t": "Department data",
    "how.c1p": "Each department keeps its own data in one file: items, suppliers, customers, invoices, team. Every figure you see in an answer comes from that same file.",
    "how.c2t": "Answer logic",
    "how.c2p": "The employee reads the keywords and product names in your question and answers with the right calculation: stock on hand, price, receivables, leave balance.",
    "how.c3t": "Ready to extend",
    "how.c3p": "The same interface can later be wired to a real language model or a real ERP without changing how it looks.",
    "how.note": "Every name and number on this page is demo data.",

    "contact.h2": "Demo Supplies Co. — showcase",
    "contact.call": "Call",
    "contact.email": "Email us",
    "footer.copy": "Demo Supplies Co. — demo showcase",
    "footer.note": "Fictional data only · English and Arabic · works on mobile and desktop",

    "kpi.sales": "Sales this month",
    "kpi.ofTarget": "% of target",
    "kpi.receivables": "Customer receivables",
    "kpi.invoicesN": "invoices",
    "kpi.openPO": "Open purchase orders",
    "kpi.openPONote": "Awaiting approval or delivery",
    "kpi.low": "Items below minimum",
    "kpi.lowNote": "Need replenishment",
    "kpi.stockValue": "Inventory value",
    "kpi.itemsN": "items",
    "kpi.heroSales": "Sales this month",
    "kpi.heroPO": "Open purchase orders",
    "kpi.heroLow": "Items below minimum",
    "kpi.heroDue": "Customer receivables",

    "stat.suppliers": "suppliers",
    "stat.items": "items",
    "stat.customers": "customers",
    "stat.invoices": "invoices",
    "stat.followers": "followers",
    "stat.findings": "open findings",
    "stat.team": "people",
    "dept.tryAsk": "Try asking:",
    "dept.chatWith": "Chat with",

    "chat.close": "Close",
    "chat.speak": "Read replies aloud",
    "chat.online": "Online",
    "chat.placeholder": "Type your question…",
    "chat.yourMessage": "Your message",
    "chat.send": "Send",
    "chat.sendText": "Send",
    "chat.mic": "Ask with the microphone",
    "chat.hearReply": "Play this answer",
    "chat.noscript": "This page needs JavaScript enabled in your browser.",

    "voice.off": "Sound off — replies will be text only",
    "voice.on": "Sound on — I'll read the replies aloud",
    "voice.noArabic": "The speech service isn't reachable — type your question instead.",
    "voice.denied": "Microphone blocked — allow it in your browser settings, or just type your question.",
    "voice.browserNo": "This browser won't allow the microphone — type your question.",
    "voice.noSpeech": "I didn't catch that — try again.",
    "voice.noMic": "No microphone found on this device.",
    "voice.network": "Speech-to-text needs a connection — try again.",
    "voice.notWorking": "Voice isn't working right now — type your question.",
    "voice.listening": "Go ahead, I'm listening…",
    "voice.unavailable": "Voice isn't available — type your question.",
    "voice.micDenied": "Microphone blocked — type your question instead.",

    "greet.reply": "Hello 🌿\nAsk me anything about this department and I'll answer with the figures.",
    "thanks.reply": "Any time 🙏 Anything else I can pull for you?",
    "who.reply": "I'm the virtual employee who runs this department.\nMy job is to answer from the department's own data: numbers, statuses and procedures.\nType your question in plain English, or pick one of the quick questions below.",
    "bye.reply": "Goodbye 👋 I'm here whenever you need me."
  };


  /* strings app.js passes through L() by their Arabic text */
  Object.assign(EN, {
    "الصوت مقفول — اضغط للتشغيل": "Sound off — press to turn it on",
    "الصوت شغال — اضغط للإيقاف": "Sound on — press to turn it off",
    "الصوت اتقفل — الردود هتظهر كتابة بس": "Sound off — replies will be text only",
    "الصوت شغال — هقرا الردود": "Sound on — I'll read the replies aloud",
    "الصوت من السيرفر مش واصل — من إعدادات أندرويد نزّل صوت عربي (Text-to-speech).": "The speech service isn't reachable — type your question instead.",
    "الميكروفون مرفوض — اسمح للموقع بالميكروفون من إعدادات المتصفح، أو اكتب سؤالك.": "Microphone blocked — allow it in your browser settings, or just type your question.",
    "المتصفح مش سامح بالصوت — اكتب سؤالك عادي.": "This browser won't allow the microphone — type your question.",
    "مسمعتش حاجة — جرّب تاني.": "I didn't catch that — try again.",
    "مفيش ميكروفون متاح على الجهاز.": "No microphone found on this device.",
    "التحويل للكلام محتاج إنترنت — جرّب تاني.": "Speech-to-text needs a connection — try again.",
    "الصوت مش شغال دلوقتي — اكتب سؤالك عادي.": "Voice isn't working right now — type your question.",
    "اتفضل اتكلم… (هقرا الرد بصوت)": "Go ahead, I'm listening…",
    "الصوت مش متاح — اكتب سؤالك عادي.": "Voice isn't available — type your question.",
    "الصوت مش راضي يشتغل على المتصفح ده — جرّب من كروم، أو نزّل صوت عربي من إعدادات أندرويد.": "Voice won't play in this browser — type your question instead.",
    "اسمع الرد": "Play this answer",
    "اسمع الرد بصوت": "Play this answer aloud",
    "اتكلم بالميكروفون": "Ask with the microphone",
    "اتكلم": "Speak",
    "رسالتك": "Your message",
    "محادثة الموظف": "Employee chat",
    "أرقام الشركة": "Company figures",
    "أقسام الشركة": "Company departments"
  });

  window.VC_I18N = { en: EN };

  if (LANG !== "en") return;

  /* ---------------- translate the demo data in place ----------------
     Status and risk values stay as authored because the logic compares
     them; they are translated for display with the st() helper below. */
  var ITEM_EN = {
    "EL-1001": ["Power cable 3×2.5 mm", "100 m roll", "Warehouse A · shelf 3", "rolls"],
    "EL-1002": ["LED bulb 18 W", "carton of 25", "Warehouse A · shelf 5", "cartons"],
    "EL-1003": ["12-way distribution board", "piece", "Warehouse A · shelf 1", "pieces"],
    "PL-2001": ["PVC pipe 2 inch", "6 m length", "Warehouse B · yard", "lengths"],
    "PL-2002": ["PVC elbow 2 inch", "piece", "Warehouse B · shelf 1", "pieces"],
    "PL-2003": ["Brass valve 1/2 inch", "piece", "Warehouse B · shelf 4", "pieces"],
    "MT-3001": ["Water pump 1.5 HP", "piece", "Warehouse C · shelf 2", "pieces"],
    "MT-3002": ["Submersible pump 0.5 HP", "piece", "Warehouse C · shelf 2", "pieces"],
    "TL-4001": ["6-piece screwdriver set", "set", "Warehouse A · shelf 8", "sets"],
    "TL-4002": ["7 inch angle grinder", "piece", "Warehouse A · shelf 9", "pieces"],
    "PT-5001": ["White emulsion paint 9 L", "pail", "Warehouse B · shelf 6", "pails"],
    "OF-6001": ["A4 copy paper 80 gsm", "500-sheet ream", "Warehouse D · shelf 1", "reams"],
    "OF-6002": ["Black laser toner cartridge", "cartridge", "Warehouse D · shelf 3", "cartridges"],
    "CL-7001": ["Floor cleaner 4 L", "gallon", "Warehouse D · shelf 5", "gallons"]
  };

  var SUP_EN = {
    "النور للكهرباء": ["Al Nour Electrical", "Electrical", "5% off orders above EGP 20,000"],
    "الدلتا للتوريدات الصحية": ["Delta Sanitary Supplies", "Plumbing", "Prices held to the end of the month"],
    "تكنو باور للموتورات": ["TechnoPower Motors", "Motors & pumps", "One-year warranty on pumps"],
    "المصرية للأدوات": ["Egyptian Tools Co.", "Tools", "Fastest supplier we have"],
    "سمارت أوفيس": ["Smart Office", "Office supplies", "Working with us since 2024"],
    "كلين تك": ["CleanTech", "Cleaning & pantry", "New supplier — on trial"]
  };

  var CUST_EN = {
    "شركة النور للمشروبات": ["Al Nour Beverages", "Beverages"],
    "الواحة لإدارة المرافق": ["Al Waha Facilities Management", "Facilities"],
    "مصنع النيل للبلاستيك": ["Nile Plastics Factory", "Manufacturing"],
    "فندق بلو نايل": ["Blue Nile Hotel", "Hospitality"],
    "مدارس المستقبل": ["Future Schools", "Education"],
    "الدلتا للمقاولات": ["Delta Contracting", "Contracting"]
  };

  var PERSON_EN = {
    "سارة عبد الرحمن": "Sara Abdel Rahman",
    "محمود السيد": "Mahmoud El-Sayed",
    "كريم فؤاد": "Karim Fouad",
    "هبة مصطفى": "Heba Mostafa",
    "أحمد نبيل": "Ahmed Nabil",
    "منى شريف": "Mona Sherif",
    "سلمى فتحي": "Salma Fathy",
    "سامي عبد الله": "Sami Abdullah"
  };

  var TITLE_EN = {
    "مدير المشتريات": "Head of Purchasing",
    "أمين المخزن": "Warehouse Supervisor",
    "مدير المبيعات": "Sales Manager",
    "محاسب أول": "Senior Accountant",
    "مسؤول الموارد البشرية": "HR Manager",
    "مسؤول التسويق": "Marketing Lead",
    "مراجع داخلي أول": "Senior Internal Auditor",
    "مدير المبيعات والعقود": "Sales and Contracts Director"
  };

  try {
    COMPANY.name = "Demo Supplies Co. (showcase)";
    COMPANY.short = "Demo Co.";
    COMPANY.address = "12 El Namouzag St., Nasr City, Cairo";
    COMPANY.month = "December 2026";

    ITEMS.forEach(function (it) {
      var e = ITEM_EN[it.code];
      if (e) { it.name = e[0]; it.unit = e[1]; it.wh = e[2]; it.unitPlural = e[3]; }
    });

    SUPPLIERS.forEach(function (s) {
      var e = SUP_EN[s.name];
      if (e) { s.name = e[0]; s.cat = e[1]; s.note = e[2]; }
    });

    CUSTOMERS.forEach(function (c) {
      var e = CUST_EN[c.name];
      if (e) { c.name = e[0]; c.sector = e[1]; }
    });

    TEAM.forEach(function (t) {
      if (PERSON_EN[t.name]) t.name = PERSON_EN[t.name];
      if (TITLE_EN[t.title]) t.title = TITLE_EN[t.title];
    });

    LEAVES.forEach(function (l) {
      if (PERSON_EN[l.name]) l.name = PERSON_EN[l.name];
      l.type = l.type.indexOf("سنوية") !== -1 ? "Annual leave, 3 days"
        : l.type.indexOf("مرضية") !== -1 ? "Sick leave, 1 day" : l.type;
    });

    if (typeof MARKETING !== "undefined") {
      MARKETING.website.note = "The site still isn't showing up in Google results";
      MARKETING.outreach.note = "Supplier registration on procurement portals";
      MARKETING.campaigns = [
        { name: "Supply-category posts", channel: "Instagram", status: "Running", result: "12k reach" },
        { name: "Company intro reels", channel: "Instagram", status: "In production", result: "Needs design" },
        { name: "Supplier registration emails", channel: "Email", status: "Running", result: "6 replies out of 74" },
        { name: "Search visibility work", channel: "SEO", status: "Running", result: "Awaiting indexing" }
      ];
      MARKETING.plan = [
        "Post: electrical tools for factories",
        "Reel: a walk through the warehouse",
        "Post: demo clients (Al Nour and Al Waha)",
        "Follow-up email to the registration portals"
      ];
    }

    var SUP_NAMES = {}, CUST_NAMES = {};
    Object.keys(SUP_EN).forEach(function (k) { SUP_NAMES[k] = SUP_EN[k][0]; });
    Object.keys(CUST_EN).forEach(function (k) { CUST_NAMES[k] = CUST_EN[k][0]; });
    PURCHASE_ORDERS.forEach(function (p) { if (SUP_NAMES[p.supplier]) p.supplier = SUP_NAMES[p.supplier]; });
    INVOICES.forEach(function (i) { if (CUST_NAMES[i.customer]) i.customer = CUST_NAMES[i.customer]; });

    if (typeof AUDIT !== "undefined") {
      AUDIT.findings.forEach(function (f) {
        f.area = f.area === "المخازن" ? "Warehouse"
          : f.area === "المشتريات" ? "Purchasing"
          : f.area === "الحسابات" ? "Accounting"
          : f.area === "المبيعات" ? "Sales" : f.area;
        f.desc = f.desc
          .replace("3 أصناف تحت الحد الأدنى من غير أمر شراء", "3 items below the minimum with no purchase order")
          .replace("أمر شراء PO-1042 من غير توقيع المدير", "Purchase order PO-1042 has no manager signature")
          .replace("فاتورة INV-2212 قربت من الاستحقاق من غير متابعة تحصيل", "Invoice INV-2212 is close to due with no collection follow-up")
          .replace("عرض سعر للكازار صلاحيته انتهت واترسل من غير تحديث", "A quote for El Cazar expired and was sent without being refreshed");
      });
      AUDIT.docs.missing = "Purchase order PO-1042 has no manager signature";
      AUDIT.stockCheck.note = "The whole gap sits in cable and elbow lines";
    }
  } catch (e) { /* data translation is best effort; the page still renders */ }

  /* status / risk labels for display */
  var ST_EN = {
    "مستحقة": "Due",
    "مدفوعة": "Paid",
    "تم الاستلام": "Received",
    "بانتظار موافقة المدير": "Awaiting manager approval",
    "تم الإرسال للمورد": "Sent to supplier",
    "مفتوحة": "Open",
    "قيد المعالجة": "In progress",
    "اتقفلت": "Closed",
    "عالية": "High",
    "متوسطة": "Medium",
    "منخفضة": "Low",
    "بانتظار الموافقة": "Awaiting approval",
    "تمت الموافقة": "Approved",
    "عميل قائم": "Active customer"
  };
  window.VC_ST = function (v) { return ST_EN[v] || v; };

  /* units shown next to the 3D hall robots */
  window.VC_UNITS = {
    purchasing: "suppliers",
    warehouse: "items",
    sales: "customers",
    accounting: "invoices",
    marketing: "followers",
    audit: "findings",
    hr: "people"
  };

  /* ---------------- English departments ----------------
     The answer functions run later, so they reach app.js helpers through
     window.VC_HELP at call time. */
  var st = window.VC_ST;
  var HV = null;
  function hp() { return HV || (HV = window.VC_HELP || {}); }
  function openPOs() { return hp().openPOs(); }
  function dueInvoices() { return hp().dueInvoices(); }
  function totalDue() { return hp().totalDue(); }
  function lowStock() { return hp().lowStock(); }
  function totalStockValue() { return hp().totalStockValue(); }
  function bullets(a) { return hp().bullets(a); }
  function fmt(n) { return hp().fmt(n); }
  function num(n) { return hp().num(n); }
  function fmtDate(d) { return hp().fmtDate(d); }
  function findItem(q) { return hp().findItem(q); }
  function findCustomer(q) { return hp().findCustomer(q); }
  function supForItem(it) { return hp().supForItem(it); }

  window.VC_EN_DEPTS = [
    {
      id: "purchasing", iconKey: "cart", accent: "#1f6f5c",
      name: "Purchasing",
      employee: "Sara Abdel Rahman", role: "Head of Purchasing",
      sample: "What are supplier prices and lead times?",
      chips: ["Open purchase orders", "Supplier prices", "Who delivers fastest?", "Supplier discounts"],
      greet: "Hi 👋 I'm Sara, I run purchasing.\nI can help with supplier prices, purchase orders and lead times. Where do you want to start?",
      rules: [
        { k: ["purchase order", "purchase orders", "po", "open orders", "orders"], a: function () {
          var list = openPOs();
          if (!list.length) return "No open purchase orders right now — everything has been received ✅";
          return "Open purchase orders:\n" + bullets(list.map(function (p) {
            return "• " + p.id + " — " + p.supplier + " — " + fmt(p.total) + " — " + st(p.status);
          })) +
            "\n\nOpen value: " + fmt(list.reduce(function (a, b) { return a + b.total; }, 0)) +
            "\nWant me to approve any of them?";
        }},
        { k: ["price", "prices", "cost", "how much", "quote"], a: function (q) {
          var it = findItem(q);
          if (it) {
            var s = supForItem(it);
            return "• " + it.name + " (" + it.code + ")\n• Current price: " + fmt(it.price) + " per " + it.unit +
              "\n• Usual supplier: " + s.name + " — " + s.lead + "-day lead time, rated " + s.rating + "/5" +
              "\n• Last price update: " + fmtDate(s.last) +
              "\n\nIf you want an order, tell me the quantity and I'll draft it for approval.";
          }
          return "We keep an updated price on every item. Name the item (for example: power cable, water pump, A4 paper) and I'll give you the price and the supplier.";
        }},
        { k: ["supplier", "suppliers", "vendor", "vendors"], a: function () {
          return "Approved suppliers:\n" + bullets(SUPPLIERS.map(function (s) {
            return "• " + s.name + " — " + s.cat + " — " + s.lead + "-day lead time — rated " + s.rating + "/5";
          }));
        }},
        { w: 3, k: ["fastest", "lead time", "lead times", "how long", "delivery time", "soonest"], a: function () {
          var s = SUPPLIERS.slice().sort(function (a, b) { return a.lead - b.lead; });
          return "Lead time by supplier:\n" + bullets(s.map(function (x, i) { return (i + 1) + ". " + x.name + " — " + x.lead + " days"; })) +
            "\n\nFastest is " + s[0].name + " at " + s[0].lead + " days.";
        }},
        { k: ["discount", "discounts", "negotiate", "price cut", "better price"], a: function () {
          return "Discounts on the table right now:\n" + bullets(SUPPLIERS.filter(function (s) { return s.note; }).map(function (s) {
            return "• " + s.name + ": " + s.note;
          })) + "\n\nI can also pull three competing quotes before we commit to any order.";
        }},
        { w: 3, k: ["create", "raise", "new order", "place an order", "request a quote", "buy"], a: function () {
          return "Happy to draft an order. I need three things from you:\n• Item and quantity\n• Preferred supplier (or leave it to me and I'll take the best price)\n• Required delivery date\n\nSend those and I'll have the purchase order ready for approval.";
        }},
        { w: 2, k: ["rating", "ratings", "performance", "score"], a: function () {
          var s = SUPPLIERS.slice().sort(function (a, b) { return b.rating - a.rating; });
          return "Supplier ratings over the last three months:\n" + bullets(s.map(function (x, i) { return (i + 1) + ". " + x.name + " — " + x.rating + "/5"; })) +
            "\n\nBest is " + s[0].name + "; weakest is " + s[s.length - 1].name + " at " + s[s.length - 1].rating + "/5 and needs a review.";
        }}
      ],
      fallback: "I run purchasing, so this is where I can help:\n• Item prices and suppliers\n• Open purchase orders\n• Lead times and supplier ratings\n• Discounts and negotiation\n\nTry: \"price of the 1.5 HP water pump\" or \"open purchase orders\"."
    },

    {
      id: "warehouse", iconKey: "box", accent: "#2b5c9b",
      name: "Warehouse",
      employee: "Mahmoud El-Sayed", role: "Warehouse Supervisor",
      sample: "How much power cable is in stock?",
      chips: ["Items below minimum", "A4 paper stock", "Inventory value", "Goods receipt"],
      greet: "Hi, I'm Mahmoud on the warehouse floor 👋\nAsk me about stock on any item, what's running low, or how receiving and stock counts work.",
      rules: [
        { k: ["low", "below minimum", "running low", "shortage", "reorder", "out of stock"], a: function () {
          var l = lowStock();
          if (!l.length) return "Nothing is below its minimum right now ✅";
          return "Items below the minimum:\n" + bullets(l.map(function (i) {
            return "• " + i.name + " — " + i.stock + " " + (i.unitPlural || i.unit) + " on hand (minimum " + i.min + ")";
          })) + "\n\nThat's " + l.length + " items needing purchase orders. Shall I have Sara raise them?";
        }},
        { k: ["value", "inventory value", "worth", "total stock"], a: function () {
          return "Inventory value today: " + fmt(totalStockValue()) + "\nItems on file: " + ITEMS.length + "\nWarehouses: 4 (A, B, C, D)";
        }},
        { k: ["stock count", "count", "audit the stock", "inventory check"], a: function () {
          return "The last stock count was 1 December 2026:\n• 14 items counted\n• 3 small variances logged and corrected\n• Next count: 1 January 2027\n\nIf you want a count on one item, just name it.";
        }},
        { k: ["receiving", "goods receipt", "receive", "delivery note", "inbound"], a: function () {
          return "How receiving works here:\n1. The purchase order has to be approved\n2. We open a goods receipt note (draft)\n3. Quantity and specs are matched against the order\n4. Manager approves — only then does stock go up\n\nOne rule we don't break: stock doesn't move before that approval, so the book and the shelf always agree.";
        }},
        { k: ["transfer", "move stock", "between warehouses"], a: function () {
          return "Moving stock between warehouses:\n• A transfer note from the source warehouse\n• The receiver signs for it\n• It comes off the source and lands in the destination the same day";
        }},
        { k: ["stock", "on hand", "how much", "how many", "balance", "in stock", "available"], a: function (q) {
          var it = findItem(q);
          if (it) {
            var flag = it.stock < it.min ? "⚠️ Below minimum — needs replenishment" : "✅ Above minimum";
            return "• " + it.name + " — " + it.code +
              "\n• On hand: " + it.stock + " " + (it.unitPlural || it.unit) +
              "\n• Minimum: " + it.min +
              "\n• Location: " + it.wh +
              "\n• Stock value: " + fmt(it.stock * it.price) +
              "\n• Status: " + flag;
          }
          return "Name the item you want the stock for (for example: power cable, PVC pipe, A4 paper) and I'll give you the quantity and where it sits.";
        }}
      ],
      fallback: "I run the warehouse. I can help with:\n• Stock on any item and where it is\n• Items below the minimum\n• Inventory value and stock counts\n• Receiving and transfers\n\nTry: \"PVC pipe stock\" or \"items below minimum\"."
    },

    {
      id: "sales", iconKey: "trend", accent: "#8a5a1c",
      name: "Sales",
      employee: "Karim Fouad", role: "Sales Manager",
      sample: "How are sales this month, and who's the top customer?",
      chips: ["This month's sales", "Top customer", "Open quotes", "Monthly target"],
      greet: "Hi, I'm Karim, the sales manager 👋\nI have this month's sales, the customer list and the open quotes. Where shall we start?",
      rules: [
        { k: ["sales", "sold", "revenue", "this month", "top line"], a: function () {
          var pct = Math.round((FINANCE.salesMonth / COMPANY.salesTarget) * 100);
          return "Sales for " + COMPANY.month + ": " + fmt(FINANCE.salesMonth) +
            "\nTarget: " + fmt(COMPANY.salesTarget) + " — " + pct + "% achieved" +
            "\nInvoices logged: " + INVOICES.length +
            "\n\n" + fmt(COMPANY.salesTarget - FINANCE.salesMonth) + " still to go, with roughly two weeks left.";
        }},
        { k: ["target", "quota", "goal"], a: function () {
          var pct = Math.round((FINANCE.salesMonth / COMPANY.salesTarget) * 100);
          return "Monthly target " + fmt(COMPANY.salesTarget) + ", booked " + fmt(FINANCE.salesMonth) + " (" + pct + "%).\nAt this pace we close the month around " + fmt(Math.round(FINANCE.salesMonth * 1.35)) + ".";
        }},
        { w: 2, k: ["top", "top customer", "biggest", "largest", "best customer", "key account"], a: function () {
          var byCust = {};
          INVOICES.forEach(function (i) { byCust[i.customer] = (byCust[i.customer] || 0) + i.amount; });
          var top = Object.keys(byCust).sort(function (a, b) { return byCust[b] - byCust[a]; }).slice(0, 3);
          return "Largest customers by invoiced value:\n" + bullets(top.map(function (c, i) { return (i + 1) + ". " + c + " — " + fmt(byCust[c]); }));
        }},
        { w: 2, k: ["customer", "customers", "account", "owes", "outstanding", "client"], a: function (q) {
          var c = findCustomer(q);
          if (c) return "• " + c.name + " — " + c.sector +
            "\n• Last invoice: " + fmtDate(c.last) +
            "\n• Outstanding: " + (c.outstanding ? fmt(c.outstanding) : "nothing, fully paid ✅");
          return "Current customers:\n" + bullets(CUSTOMERS.map(function (c) {
            return "• " + c.name + " (" + c.sector + ") — " + (c.outstanding ? "owes " + fmt(c.outstanding) : "paid up");
          }));
        }},
        { k: ["quote", "quotes", "quotation", "quotations", "proposal"], a: function () {
          return "Open quotes:\n• Al Waha — 4 electrical items — EGP 28,700 — awaiting reply\n• Future Schools — office supplies — EGP 12,300 — awaiting reply\n• Blue Nile Hotel — pumps — EGP 19,800 — sent today\n\nQuotes hold for 14 days. Who should I chase first?";
        }},
        { w: 3, k: ["prepare a quote", "make a quote", "price it", "send a quote"], a: function () {
          return "To put a quote together I need:\n• Customer name\n• Items and quantities\n• Whether the price includes VAT (14%)\n\nI'll build it and send it to you for review before it goes out.";
        }},
        { k: ["complaint", "complaints", "late", "delay", "upset"], a: function () {
          return "When a customer complains, this is the path:\n1. Log the complaint and the details\n2. Check the delivery note or invoice behind it\n3. Come back to the customer with a date\n4. Follow it until it's closed\n\nTell me what the complaint is and I'll open it.";
        }},
        { k: ["discount for", "special price", "lower price"], a: function () {
          return "Reps can approve up to 3%; anything deeper needs the manager. For a customer who repeats every month I can set a special price against a minimum order quantity.";
        }}
      ],
      fallback: "I'm the sales manager. I can help with:\n• This month's sales and the target\n• Customers and the biggest accounts\n• Open quotes\n• Customer complaints\n\nTry: \"this month's sales\" or \"top customer\"."
    },

    {
      id: "accounting", iconKey: "calc", accent: "#6b4a8f",
      name: "Accounting",
      employee: "Heba Mostafa", role: "Senior Accountant",
      sample: "How much is overdue from customers?",
      chips: ["Receivables", "Due invoices", "VAT", "This month's expenses"],
      greet: "Hi, I'm Heba from accounting 👋\nAsk me about receivables, invoices, VAT or this month's expenses.",
      rules: [
        { k: ["receivable", "receivables", "overdue", "collect", "owed to us", "we owe", "debtors"], a: function () {
          var due = dueInvoices();
          return "Total receivables: " + fmt(totalDue()) + "\nacross " + due.length + " customers:\n" +
            bullets(due.map(function (i) { return "• " + i.customer + " — " + fmt(i.amount) + " — due " + fmtDate(i.due); })) +
            "\n\nThe oldest invoice is the one to chase first.";
        }},
        { k: ["invoice", "invoices", "billing"], a: function () {
          return "Recent invoices:\n" + bullets(INVOICES.map(function (i) {
            return "• " + i.id + " — " + i.customer + " — " + fmt(i.amount) + " — " + st(i.status);
          }));
        }},
        { k: ["vat", "tax", "sales tax"], a: function () {
          return "VAT is 14% on supplies.\n• Every invoice is electronic and tied to tax number 773985832\n• The monthly return is filed before the 15th of the following month";
        }},
        { k: ["withholding", "deduction"], a: function () {
          return "Withholding:\n• 1% on supplies\n• 3% on services and contracting\n\nWe deduct it on the invoice and collect the withholding certificate from the customer at year end.";
        }},
        { k: ["expense", "expenses", "spend", "costs"], a: function () {
          return "Expenses for " + COMPANY.month + ":\n• Purchases: " + fmt(FINANCE.purchasesMonth) +
            "\n• Operating expenses: " + fmt(FINANCE.expensesMonth) +
            "\n• Total: " + fmt(FINANCE.purchasesMonth + FINANCE.expensesMonth);
        }},
        { k: ["profit", "margin", "net", "earnings"], a: function () {
          var profit = FINANCE.salesMonth - FINANCE.purchasesMonth - FINANCE.expensesMonth;
          var margin = Math.round((profit / FINANCE.salesMonth) * 100);
          return "Month to date:\n• Sales: " + fmt(FINANCE.salesMonth) +
            "\n• Purchases: " + fmt(FINANCE.purchasesMonth) +
            "\n• Expenses: " + fmt(FINANCE.expensesMonth) +
            "\n• Estimated net: " + fmt(profit) + " (" + margin + "% margin)";
        }},
        { k: ["cash", "bank", "bank balance", "treasury"], a: function () {
          return "Available cash: " + fmt(FINANCE.cashInBank) + "\nThat's after setting aside the cheques still in collection.";
        }},
        { k: ["cheque", "cheques", "check"], a: function () {
          return "We have two cheques in collection worth EGP 34,000, expected within five working days. I'll confirm with the bank and come back to you.";
        }}
      ],
      fallback: "I'm in accounting. I can help with:\n• Receivables and collection\n• Invoices and their status\n• VAT and withholding\n• Expenses and profit\n\nTry: \"receivables\" or \"this month's expenses\"."
    },

    {
      id: "hr", iconKey: "users", accent: "#9a3f5a",
      name: "People & HR",
      employee: "Ahmed Nabil", role: "HR Manager",
      sample: "Who's on the team, and how does leave work?",
      chips: ["The team", "Leave requests", "Open roles", "Payday"],
      greet: "Hi, I'm Ahmed from HR 👋\nI can help with the team, leave, open roles and attendance policy.",
      rules: [
        { k: ["team", "staff", "employees", "who works", "headcount"], a: function () {
          return "The team (" + TEAM.length + " people):\n" + bullets(TEAM.map(function (t) {
            return "• " + t.name + " — " + t.title + " — " + (t.years === 1 ? "1 year" : t.years + " years") + " with the company";
          }));
        }},
        { k: ["leave", "vacation", "holiday", "time off", "annual leave"], a: function () {
          return "Leave policy:\n• 21 paid days a year\n• Balance renews in January\n• Sick leave needs a medical note\n• Requests go in three days ahead\n\nOpen requests right now:\n" +
            bullets(LEAVES.map(function (l) { return "• " + l.name + " — " + l.type + " — " + st(l.status); }));
        }},
        { k: ["payroll", "salary", "salaries", "pay day", "payday", "wages"], a: function () {
          return "Salaries go out on the 28th of every month.\n• Social insurance is deducted and remitted monthly\n• Payroll closes on the 25th\n• Any advance needs the manager's approval";
        }},
        { k: ["hiring", "vacancy", "vacancies", "open role", "job", "recruit"], a: function () {
          return "Open roles:\n• Sales representative (one year of experience or more)\n• Assistant warehouse supervisor\n\nWhat we look for: reliability, product knowledge, and the ability to hold a customer conversation. If you know someone, send them my way.";
        }},
        { k: ["attendance", "check in", "check out", "late", "hours"], a: function () {
          return "Hours are 9:00 to 5:00, Saturday to Thursday.\n• 15-minute grace period\n• Repeated lateness is deducted\n• Check-in is on the phone";
        }},
        { k: ["training", "course", "development"], a: function () {
          return "Next quarter's training plan: technical product training for sales, and warehouse procedure training for new joiners. If you want someone specific on it, tell me.";
        }},
        { k: ["contract", "contracts", "insurance"], a: function () {
          return "Every contract is current and renewed, and social insurance is correct for two of the team. Any new hire takes about a week of paperwork.";
        }}
      ],
      fallback: "I'm the HR manager. I can help with:\n• The team and their roles\n• Leave and the leave policy\n• Open roles and hiring\n• Attendance and payroll\n\nTry: \"who's on the team?\" or \"leave requests\"."
    },

    {
      id: "marketing", iconKey: "megaphone", accent: "#b3561f",
      name: "Marketing",
      employee: "Mona Sherif", role: "Marketing Lead",
      sample: "How did this month's campaigns do?",
      chips: ["Campaign results", "Instagram", "Marketing budget", "Content plan"],
      greet: "Hi, I'm Mona, I run marketing 👋\nI can help with campaigns, social media, the marketing budget and the content plan.",
      rules: [
        { k: ["campaign", "campaigns", "ads", "advertising"], a: function () {
          return "Current campaigns:\n" + bullets(MARKETING.campaigns.map(function (c) {
            return "• " + c.name + " (" + c.channel + ") — " + c.status + " — " + c.result;
          }));
        }},
        { k: ["instagram", "social", "followers", "reach", "ig"], a: function () {
          var i = MARKETING.instagram;
          return "Instagram " + i.handle + ":\n• Followers: " + num(i.followers) +
            "\n• Posts this month: " + i.postsMonth +
            "\n• Reach: " + num(i.reachMonth) +
            "\n• Profile visits: " + num(i.visits) +
            "\n\nOur best-performing content is the technical product posts (electrical and pumps).";
        }},
        { k: ["website", "web", "traffic", "seo", "google"], a: function () {
          var w = MARKETING.website;
          return "Website:\n• Visits this month: " + num(w.visitsMonth) +
            "\n• WhatsApp clicks from the site: " + w.whatsappClicks +
            "\n• Note: " + w.note +
            "\n\nMy plan: rewrite the title and description around supply keywords, then get the company listed on Google.";
        }},
        { k: ["budget", "spend", "spending"], a: function () {
          var b = MARKETING.budget;
          return "Marketing budget: " + fmt(b.total) +
            "\nSpent: " + fmt(b.spent) + " (" + Math.round((b.spent / b.total) * 100) + "%)" +
            "\nRemaining: " + fmt(b.total - b.spent);
        }},
        { k: ["content plan", "content", "post", "posts", "calendar"], a: function () {
          return "Content plan for next week:\n" + bullets(MARKETING.plan.map(function (p, i) { return (i + 1) + ". " + p; })) +
            "\n\nEvery post goes out with a matching image and a caption carrying the search terms.";
        }},
        { k: ["lead", "leads", "inquiries", "enquiries", "new customers", "requests"], a: function () {
          return "Inquiries this month:\n• From Instagram: 19\n• From the website WhatsApp button: " + MARKETING.website.whatsappClicks + " clicks\n• From email: " + MARKETING.outreach.replies + " replies\n\nMost of them are about electrical tools and pumps.";
        }},
        { k: ["email", "outreach", "portals", "supplier registration"], a: function () {
          var o = MARKETING.outreach;
          return "Supplier registration campaign:\n• Emails sent: " + o.emailsSent +
            "\n• Replies: " + o.replies +
            "\n• Portals we're registered on: " + o.portals +
            "\n\nReply rate is 8%, and the companies that went quiet need a second follow-up.";
        }},
        { k: ["reel", "reels", "video", "videos"], a: function () {
          return "Reels:\n• One every 2-3 days\n• Branded motion graphics, no filming\n• Last reel: company introduction — 4.2k views\n\nNext one: a walk through the warehouse.";
        }}
      ],
      fallback: "I run marketing. I can help with:\n• Campaign results\n• Instagram and the website\n• The marketing budget\n• The content plan and inquiries\n\nTry: \"campaign results\" or \"content plan\"."
    },

    {
      id: "audit", iconKey: "shield", accent: "#3f5b6e",
      name: "Internal Audit",
      employee: "Salma Fathy", role: "Senior Internal Auditor",
      sample: "What findings are still open?",
      chips: ["Open findings", "Document cycle", "Stock count result", "Monthly report"],
      greet: "Hi, I'm Salma from internal audit 👋\nI can help with findings and exceptions, the document cycle, stock count reconciliation, approvals and audit reports.",
      rules: [
        { k: ["finding", "findings", "exceptions", "issues", "observations"], a: function () {
          var open = AUDIT.findings.filter(function (f) { return f.status === "مفتوحة"; });
          var prog = AUDIT.findings.filter(function (f) { return f.status === "قيد المعالجة"; });
          var done = AUDIT.findings.filter(function (f) { return f.status === "اتقفلت"; });
          return "Audit findings:\n" + bullets(AUDIT.findings.map(function (f) {
            return "• " + f.id + " (" + f.area + ") — " + f.desc + " — risk " + st(f.risk) + " — " + st(f.status);
          })) + "\n\nOpen: " + open.length + " · In progress: " + prog.length + " · Closed: " + done.length;
        }},
        { k: ["document", "documents", "paperwork", "file", "cycle"], a: function () {
          var d = AUDIT.docs;
          return "Document cycle at the last check: " + d.complete + " of " + d.total + " files complete.\n• Missing: " + d.missing +
            "\n\nThe rule here: approved purchase order → goods receipt → invoice or issue note → posting in accounting. Any file missing a step stops payment there.";
        }},
        { k: ["stock count", "count", "reconciliation", "variance", "difference"], a: function () {
          var s = AUDIT.stockCheck;
          return "Stock count reconciliation: " + s.diffPct + "% variance between the book and the physical count (" + s.items + " items).\n• " + s.note +
            "\n\nRecommendation: a weekly count on fast-moving items, and a full count before the month closes.";
        }},
        { k: ["approval", "approvals", "signature", "sign off"], a: function () {
          var a = AUDIT.approvals;
          return "Approvals check: " + a.missing + " of " + a.checked + " purchase orders are missing the manager's approval, and " + a.invoicesWithoutPO + " invoices have no matching purchase order.\n\nRecommendation: an unapproved order stops, and an invoice with no order goes back to purchasing.";
        }},
        { k: ["report", "reports", "summary"], a: function () {
          var open = AUDIT.findings.filter(function (f) { return f.status === "مفتوحة"; }).length;
          var high = AUDIT.findings.filter(function (f) { return f.risk === "عالية"; }).length;
          var firstHigh = AUDIT.findings.find(function (f) { return f.risk === "عالية"; });
          return "December audit report:\n• " + AUDIT.findings.length + " findings, " + open + " open" +
            "\n• Highest risk: " + high + " high finding (" + (firstHigh ? firstHigh.area : "—") + ")" +
            "\n• Last audit: " + fmtDate(AUDIT.lastAudit) + " — next: " + fmtDate(AUDIT.nextAudit) +
            "\n• Documents: " + AUDIT.docs.complete + " of " + AUDIT.docs.total + " complete";
        }},
        { k: ["risk", "risks", "exposure"], a: function () {
          return "Top risks right now:\n1. Purchase order approvals — high\n2. Items below minimum with no purchase order — medium\n3. Collection follow-up on invoices close to due — medium\n\nEvery open finding has an owner and a date, and stays open until it's closed.";
        }},
        { k: ["plan", "programme", "schedule", "next quarter"], a: function () {
          return "Audit programme for next quarter:\n• January — warehouses and stock counts\n• February — purchasing and suppliers\n• March — accounting and collection\n\nEach audit produces a report within three working days, and every finding is logged with an owner and a date.";
        }}
      ],
      fallback: "I'm in internal audit. I can help with:\n• Findings and exceptions, and where they stand\n• Missing documents in the cycle\n• Stock count reconciliation\n• Approvals and audit reports\n\nTry: \"open findings\" or \"document cycle\"."
    }
  ];

  /* ---------------- apply English to the static markup ---------------- */
  function apply() {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    document.title = EN["meta.title"];
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", EN["meta.desc"]);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!EN[k]) return;
      var attr = el.getAttribute("data-i18n-attr");
      if (attr) el.setAttribute(attr, EN[k]);
      else el.textContent = EN[k];
    });

    var inp = document.getElementById("chatInput");
    if (inp) {
      inp.setAttribute("aria-label", EN["chat.yourMessage"]);
      inp.setAttribute("placeholder", EN["chat.placeholder"]);
    }
    var sendBtn = document.querySelector("#chatForm button[type=submit]");
    if (sendBtn) sendBtn.textContent = EN["chat.sendText"];

    var cur = document.getElementById("hallCur");
    if (cur) cur.textContent = EN["cur"];

    var nums = ["1", "2", "3"];
    document.querySelectorAll(".how-num").forEach(function (el, i) {
      if (nums[i]) el.textContent = nums[i];
    });

    var t = document.getElementById("langToggle");
    if (t) {
      t.textContent = "ع";
      t.setAttribute("aria-label", "التبديل إلى العربية");
      t.setAttribute("title", "العربية");
      t.setAttribute("href", "?lang=ar");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
