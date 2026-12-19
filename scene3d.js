/* ===========================================================
   قاعة الشركة ثلاثية الأبعاد — Three.js
   مشهد نيون داكن: أرضية شبكية، روبوت لكل قسم على قاعدة متوهجة،
   اسم القسم وعدّاده فوق كل روبوت، وكاميرا بتتحرك بهدوء.
   الضغط على روبوت بيفتح شات القسم (نفس شات الموقع).
   =========================================================== */
(function () {
  const canvas = document.getElementById("hall3d");
  if (!canvas) return;
  window.addEventListener("error", (e) => {
    document.documentElement.setAttribute("data-err", (e.message || "err").slice(0, 120));
  });
  const stage = canvas.parentElement;
  const fallback = document.getElementById("hallFallback");

  function fail() {
    if (fallback) fallback.hidden = false;
    canvas.style.display = "none";
    if (stage) stage.classList.add("no-webgl");
  }
  if (!window.THREE) return fail();

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "high-performance" });
  } catch (e) { return fail(); }
  if (!renderer || !renderer.getContext()) return fail();

  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const DEPTS = (window.VC && window.VC.DEPARTMENTS) || [];

  /* ---------- مقاسات ---------- */
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  renderer.outputEncoding = THREE.sRGBEncoding;
  if ("ACESFilmicToneMapping" in THREE) { renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; }
  renderer.setClearColor(0x05070c, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x03050a, 0.05);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
  const camBase = new THREE.Vector3(0, 2.85, 9.2);
  camera.position.copy(camBase);
  camera.lookAt(0, 1.55, 0);

  /* ---------- إضاءة ---------- */
  scene.add(new THREE.AmbientLight(0x22334a, 0.45));
  const key = new THREE.DirectionalLight(0xcfe0ff, 0.28);
  key.position.set(4, 9, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x6fd3ff, 0.35);
  rim.position.set(-6, 4, -8);
  scene.add(rim);
  const under = new THREE.PointLight(0x3ad98d, 0.45, 22, 2);
  under.position.set(0, 0.6, 2);
  scene.add(under);

  /* ---------- الأرضية الشبكية ---------- */
  const floorGeo = new THREE.PlaneGeometry(90, 90);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x04070d, roughness: 0.42, metalness: 0.55 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const gridFine = new THREE.GridHelper(90, 90, 0x39a37a, 0x17503c);
  gridFine.material.opacity = 0.8;
  gridFine.material.transparent = true;
  gridFine.position.y = 0.005;
  scene.add(gridFine);

  const gridBold = new THREE.GridHelper(90, 18, 0x7dffc0, 0x2f9a6c);
  gridBold.material.opacity = 0.75;
  gridBold.material.transparent = true;
  gridBold.position.y = 0.012;
  scene.add(gridBold);

  /* ---------- نص/عدّاد كـ sprite ---------- */
  function makeLabel(dept, count, suffix) {
    const cv = document.createElement("canvas");
    cv.width = 512; cv.height = 224;
    const ctx = cv.getContext("2d");
    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 4;

    function draw(value) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      // خلفية الكارت
      const r = 34, w = cv.width - 16, h = cv.height - 16, x = 8, y = 8;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fillStyle = "rgba(6,13,22,.82)";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = dept.accent;
      ctx.stroke();

      ctx.direction = "rtl";
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 66px Tahoma, Arial";
      ctx.fillText(dept.name, cv.width / 2, 92);

      ctx.fillStyle = dept.accent;
      ctx.font = "bold 58px Tahoma, Arial";
      ctx.fillText("★ " + value + " " + suffix, cv.width / 2, 172);
      tex.needsUpdate = true;
    }
    draw(count);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.8, 0.8, 1);
    sprite.renderOrder = 20;
    sprite.userData = { draw: draw };
    return sprite;
  }

  /* ---------- هالة متوهجة ---------- */
  function glowTexture() {
    const s = 128, cv = document.createElement("canvas");
    cv.width = cv.height = s;
    const c = cv.getContext("2d");
    const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(255,255,255,.95)");
    g.addColorStop(0.35, "rgba(255,255,255,.42)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, s, s);
    return new THREE.CanvasTexture(cv);
  }
  const GLOW = glowTexture();

  /* ---------- الروبوت ---------- */
  const robots = [];

  // نفتح لون القسم شوية عشان يبان نيون على الخلفية الداكنة
  function neonColor(hex) {
    const c = new THREE.Color(hex);
    c.offsetHSL(0, 0.35, 0.06);
    return c;
  }

  function makeRobot(dept, count, suffix) {
    const g = new THREE.Group();
    const accent = neonColor(dept.accent);

    const bodyCol = accent.clone().multiplyScalar(0.62).offsetHSL(0, -0.1, 0.16);
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b2430, roughness: 0.38, metalness: 0.72 });
    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyCol, emissive: accent.clone().multiplyScalar(0.45), emissiveIntensity: 0.5, roughness: 0.42, metalness: 0.5 });
    const shell = new THREE.MeshStandardMaterial({ color: 0xf2f6fb, roughness: 0.3, metalness: 0.2, emissive: accent.clone().multiplyScalar(0.18), emissiveIntensity: 0.5 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0a0f16, roughness: 0.12, metalness: 0.9 });
    const neon = new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 1.9, roughness: 0.35, metalness: 0.2 });

    // قاعدة
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.02, 0.16, 40), dark);
    base.position.y = 0.08;
    g.add(base);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 10, 48), neon);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.17;
    g.add(ring);

    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.9, 40), new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.16 }));
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.175;
    g.add(disc);

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: accent, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.set(3.2, 3.2, 1);
    glow.position.y = 0.22;
    g.add(glow);

    const light = new THREE.PointLight(accent, 1.6, 7, 2);
    light.position.set(0, 0.7, 0);
    g.add(light);

    // جسم
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 32, 24), bodyMat);
    body.scale.set(1, 0.94, 1);
    body.position.y = 0.72;
    g.add(body);

    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.035, 8, 36), neon);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.56;
    g.add(belt);

    const belly = new THREE.Mesh(new THREE.CircleGeometry(0.19, 24), neon);
    belly.position.set(0, 0.74, 0.53);
    g.add(belly);

    // رقبة + راس
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.12, 20), dark);
    neck.position.y = 1.14;
    g.add(neck);

    [-1, 1].forEach((sd) => {
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 16), neon);
      ear.rotation.z = Math.PI / 2;
      ear.position.set(sd * 0.45, 1.5, 0.02);
      g.add(ear);
    });

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), shell);
    head.scale.set(1.06, 0.95, 1);
    head.position.y = 1.44;
    g.add(head);

    // فيسور (وش أسود لامع)
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.3, 0.16), glass);
    visor.position.set(0, 1.5, 0.36);
    g.add(visor);

    const visorEdge = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.34, 0.1), neon);
    visorEdge.position.set(0, 1.5, 0.3);
    g.add(visorEdge);

    // عيون
    const eyes = [];
    [-0.15, 0.15].forEach((x) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 12), neon);
      eye.position.set(x, 1.5, 0.45);
      g.add(eye);
      eyes.push(eye);
    });

    // أنتينا
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 8), dark);
    ant.position.y = 1.86;
    g.add(ant);
    const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), neon);
    antTip.position.y = 2.0;
    g.add(antTip);

    // دراعات
    [-1, 1].forEach((s) => {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 6, 12), shell);
      arm.position.set(s * 0.55, 0.78, 0);
      arm.rotation.z = s * 0.5;
      g.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), neon);
      hand.position.set(s * 0.7, 0.6, 0.04);
      g.add(hand);
    });

    // حلقة لون القسم على الراس
    const headRing = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.022, 8, 36), neon);
    headRing.rotation.x = Math.PI / 2;
    headRing.position.y = 1.28;
    g.add(headRing);

    const label = makeLabel({ name: dept.name, accent: "#" + accent.getHexString() }, 0, suffix);
    label.position.y = 2.28;
    g.add(label);

    g.userData = { dept: dept, eyes: eyes, head: head, ring: ring, glow: glow, label: label, target: count, suffix: suffix, count: 0 };
    return g;
  }

  /* ---------- توزيع ---------- */
  const U = window.VC_UNITS || null;
  const STATS = {
    purchasing: [() => (typeof SUPPLIERS !== "undefined" ? SUPPLIERS.length : 0), (U ? U.purchasing : "موردين")],
    warehouse: [() => (typeof ITEMS !== "undefined" ? ITEMS.length : 0), (U ? U.warehouse : "صنف")],
    sales: [() => (typeof CUSTOMERS !== "undefined" ? CUSTOMERS.length : 0), (U ? U.sales : "عملاء")],
    accounting: [() => (typeof INVOICES !== "undefined" ? INVOICES.length : 0), (U ? U.accounting : "فواتير")],
    marketing: [() => (typeof MARKETING !== "undefined" ? MARKETING.instagram.followers : 0), (U ? U.marketing : "متابع")],
    audit: [() => (typeof AUDIT !== "undefined" ? AUDIT.findings.filter((f) => f.status === "مفتوحة").length : 0), (U ? U.audit : "ملاحظة")],
    hr: [() => (typeof TEAM !== "undefined" ? TEAM.length : 0), (U ? U.hr : "أفراد")]
  };

  // شاشة كبيرة: صف واحد قريب بيملا العرض · موبايل: صفين 4+3
  const WIDE = window.innerWidth >= 720;
  const layout = WIDE
    ? [
        { x: -5.9, z: 0.2, s: 1.12, row: 1 },
        { x: -3.95, z: 0.8, s: 1.16, row: 0 },
        { x: -1.97, z: 1.15, s: 1.18, row: 1 },
        { x: 0, z: 1.25, s: 1.2, row: 0 },
        { x: 1.97, z: 1.15, s: 1.18, row: 1 },
        { x: 3.95, z: 0.8, s: 1.16, row: 0 },
        { x: 5.9, z: 0.2, s: 1.12, row: 1 }
      ]
    : [
        { x: -3.0, z: 1.9, s: 0.86, row: 1 },
        { x: -1.0, z: 2.2, s: 0.88, row: 0 },
        { x: 1.0, z: 2.2, s: 0.88, row: 1 },
        { x: 3.0, z: 1.9, s: 0.86, row: 0 },
        { x: -1.95, z: -1.4, s: 0.74, row: 0 },
        { x: 0, z: -1.55, s: 0.76, row: 1 },
        { x: 1.95, z: -1.4, s: 0.74, row: 0 }
      ];



  DEPTS.slice(0, 7).forEach((d, i) => {
    const st = STATS[d.id] || [() => 0, ""];
    const value = typeof st[0] === "function" ? st[0]() : 0;
    const robot = makeRobot(d, value, st[1]);
    const L = layout[i] || { x: (i - 3) * 2.4, z: 0, s: 1 };
    robot.position.set(L.x, 0, L.z);
    robot.scale.setScalar(L.s);
    robot.rotation.y = -L.x * 0.05;
    robot.userData.homeY = 0;

    robot.userData.phase = i * 0.9;
    // على الموبايل: نرفع كارت كل روبوت تاني فوق شوية عشان الأسماء ما تتلخبطش
    const rowFlag = (layout[i] || {}).row;
    const lb = robot.userData.label;
    if (WIDE) {
      // صف واحد: كارت كل روبوت تاني أعلى شوية عشان ما يتلخبطوش
      lb.position.y = rowFlag ? 2.55 : 3.25;
    } else {
      lb.visible = false; // على الموبايل بنستخدم الشريط اللي تحت المشهد
    }
    scene.add(robot);
    robots.push(robot);
  });

  /* ---------- تفاعل ---------- */
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let hovered = null;

  function pick(ev) {
    const r = canvas.getBoundingClientRect();
    ptr.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    ptr.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(robots, true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.dept) o = o.parent;
    return o || null;
  }

  canvas.addEventListener("pointermove", (ev) => {
    const hit = pick(ev);
    if (hit !== hovered) {
      hovered = hit;
      canvas.style.cursor = hit ? "pointer" : "default";
    }
  }, { passive: true });

  canvas.addEventListener("pointerdown", (ev) => {
    const hit = pick(ev);
    if (!hit) return;
    const id = hit.userData.dept.id;
    if (window.VC && window.VC.chat) window.VC.chat.open(id);
  });

  /* ---------- الرسم ---------- */
  let visible = true, running = true, frames = 0;
  const clock = new THREE.Clock();
  let elapsed = 0;
  let countStart = 0;

  let fitZ = 12.7;
  function resize() {
    const w = stage.clientWidth || canvas.clientWidth || 800;
    const h = stage.clientHeight || canvas.clientHeight || 420;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = w < 620 ? 54 : 46;
    camera.updateProjectionMatrix();
    const halfW = Math.tan((camera.fov * Math.PI) / 360) * aspect;
    fitZ = Math.min(24, Math.max(WIDE ? 9.2 : 9.4, (WIDE ? 6.9 : 4.15) / halfW));
    camBase.z = fitZ;
    camBase.y = Math.max(2.6, fitZ * 0.30);
  }
  window.addEventListener("resize", resize);
  resize();

  const hudNum = document.getElementById("hallHudNum");
  const hudTarget = (typeof FINANCE !== "undefined" && FINANCE.salesMonth) || 0;
  let hudVal = 0;

  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    if (!visible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;

    // الكاميرا
    if (!reduce) {
      camera.position.x = camBase.x + Math.sin(elapsed * 0.16) * 0.95;
      camera.position.z = camBase.z + Math.cos(elapsed * 0.12) * 0.9;
      camera.position.y = camBase.y + Math.sin(elapsed * 0.21) * 0.22;
      camera.lookAt(0, 1.5, 0);
    }

    // الروبوتات
    robots.forEach((r, i) => {
      const t = elapsed + r.userData.phase;
      const breathe = reduce ? 0 : Math.sin(t * 1.7) * 0.035;
      r.position.y = r.userData.homeY + breathe;
      if (!reduce) r.userData.head.rotation.y = Math.sin(t * 0.7) * 0.22;
      r.userData.ring.rotation.z = reduce ? 0 : t * 0.5;
      const blink = reduce ? 1 : (Math.sin(t * 2.4) > 0.97 ? 0.12 : 1);
      r.userData.eyes.forEach((e) => { e.scale.y = blink; });

      // عدّاد
      const u = r.userData;
      if (u.count < u.target) {
        u.count = Math.min(u.target, u.count + Math.max(1, Math.ceil(u.target / 45)));
        u.label.userData.draw(Math.round(u.count));
      }
    });

    // رقم الـHUD
    if (hudNum && hudVal < hudTarget) {
      hudVal = Math.min(hudTarget, hudVal + Math.max(37, hudTarget / 45));
      hudNum.textContent = Math.round(hudVal).toLocaleString("en-US");
    }

    renderer.render(scene, camera);
    frames++;
    if (frames === 3) canvas.setAttribute("data-frames", String(frames));
  }

  // شريط الأقسام تحت المشهد (موبايل): اسم + عدّاد بلون القسم
  const legend = document.getElementById("hallLegend");
  if (legend && !WIDE) {
    DEPTS.slice(0, 7).forEach((d, i) => {
      const st = STATS[d.id] || [() => 0, ""];
      const val = typeof st[0] === "function" ? st[0]() : 0;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "hall-chip";
      chip.style.setProperty("--c", d.accent);
      chip.innerHTML = '<span>' + d.name + '</span><b>★ ' + val + ' ' + st[1] + '</b>';
      chip.addEventListener("click", () => {
        if (window.VC && window.VC.chat) window.VC.chat.open(d.id);
      });
      legend.appendChild(chip);
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => {
      es.forEach((e) => { visible = e.isIntersecting; });
    }, { threshold: 0.05 }).observe(stage);
  }
  document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) tick(); });

  tick();
})();
