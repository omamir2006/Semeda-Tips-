(function () {
  "use strict";

  // Hosted JSON URL for online daily tips (falls back to built-in tips offline)
  const ONLINE_TIPS_URL = "tips.json";

  const FALLBACK_TIPS = [
    { text: "«لو طفلك بيعيط بعد الرضاعة، جربي تخليه ياخد وضع عمودي 15 دقيقة قبل ما تنيميه.»", category: "الرضاعة والمغص" },
    { text: "«روتين ثابت قبل النوم زي حمام دافي وإضاءة هادية بيساعد الرضيع يفرق بين الليل والنهار.»", category: "النوم" },
    { text: "«في فترة التسنين، عضّاضة ساقعة في التلاجة (مش الفريزر) بتهدي اللثة جدًا.»", category: "التسنين" },
    { text: "«لو طفلك بيعيط ومش جعان ولا محتاج تغيير، جربي تمارين الدراجة برفق لرجليه عشان الغازات.»", category: "المغص" },
    { text: "«أول ما تبدئي الأكل الصلب عند 6 شهور، قدمي نوع واحد بس لمدة 3 أيام عشان تلاحظي أي حساسية.»", category: "الأكل الصلب" },
    { text: "«النوم على الضهر على مرتبة ثابتة ومن غير مخدات أو بطاطين زيادة هو الأأمن للرضيع.»", category: "النوم" },
    { text: "«ما تقارنيش طفلك بحد تاني؛ كل طفل ليه إيقاعه الخاص في النوم والرضاعة والتطور.»", category: "دعم للأم" },
    { text: "«التلامس الجلدي (Skin-to-Skin) بيهدي ضربات قلب الرضيع وبيقلل البكاء بسرعة.»", category: "البكاء" },
    { text: "«شربك للمية الكافية وأكلك المتوازن بيفرق جدًا في طاقتك وإدرار اللبن.»", category: "الرضاعة" },
    { text: "«لو تعبانة ومحتاجة 10 دقايق ترتاحي، سيبي الطفل في سريره الآمن وخدي نفس عميق، صحتك النفسية مهمة.»", category: "دعم للأم" }
  ];

  const REVIEWS = [
    { stars: 5, text: "«نصايحها بسيطة وفرقت معايا في نوم بنتي.»", author: "مامي س." },
    { stars: 5, text: "«حسيت إني مش لوحدي، والخطة كانت واضحة.»", author: "مامي م." },
    { stars: 5, text: "«أحلى حاجة إنها بتشرح بهدوء.»", author: "مامي ن." },
    { stars: 4, text: "«الكلام عملي جدًا وساعدني في موضوع المغص، بس كنت أتمنى وقت المكالمة يكون أطول شوية.»", author: "مامي هـ." },
    { stars: 3, text: "«النصايح لطيفة ومفيدة، بس ابني أخد وقت أطول على ما اتعود على الروتين الجديد.»", author: "مامي د." },
    { stars: 5, text: "«كنت تايهة في الرضاعة الطبيعية، وبعد الاستشارة ارتحت نفسيًا جدًا.»", author: "مامي ي." },
    { stars: 4, text: "«خطة التسنين ريحتني كتير، كان نفسي بس يكون فيه فيديوهات توضيحية أكتر.»", author: "مامي ر." },
    { stars: 3, text: "«الاستشارة كويسة وبسيطة، لكن بعض النصايح كنت عارفاها قبل كده، بس التنظيم فرق معايا.»", author: "مامي ل." },
    { stars: 4, text: "«أسلوبها مريح وبيطمن أي أم جديدة، وسعر الاستشارة مناسب جدًا.»", author: "مامي ك." }
  ];

  function initDailyTip() {
    const tipSectionEl = document.getElementById("tip");
    const tipCardEl = document.querySelector("#tip .tip");
    const tipTextEl = document.getElementById("tip-text");
    const tipMetaEl = document.getElementById("tip-meta");
    const nextTipBtn = document.getElementById("next-tip");
    const topicCards = Array.from(document.querySelectorAll(".topic-card[data-topic]"));
    if (!tipTextEl || !tipMetaEl || !nextTipBtn) return;

    let tips = FALLBACK_TIPS;
    let sourceLabel = "نصائح صميدة";
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    let tipIndex = dayOfYear % tips.length;

    function renderTip() {
      const tip = tips[tipIndex];
      tipTextEl.textContent = tip.text;
      tipMetaEl.textContent = `${tip.category} · نصيحة ${tipIndex + 1} من ${tips.length} · ${sourceLabel}`;
    }

    function setActiveTopic(topic) {
      topicCards.forEach((card) => {
        card.classList.toggle("active", Boolean(topic) && card.dataset.topic === topic);
      });
    }

    function showTopicTip(topic) {
      let matches = tips
        .map((t, idx) => (t.category === topic ? idx : -1))
        .filter((idx) => idx !== -1);

      if (matches.length === 0) {
        matches = tips
          .map((t, idx) => (t.category && t.category.includes(topic) ? idx : -1))
          .filter((idx) => idx !== -1);
      }

      if (matches.length > 0) {
        const curPos = matches.indexOf(tipIndex);
        tipIndex = curPos >= 0 ? matches[(curPos + 1) % matches.length] : matches[0];
        renderTip();
      }

      setActiveTopic(topic);

      if (tipSectionEl) {
        tipSectionEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (tipCardEl) {
        tipCardEl.classList.remove("tip-pulse");
        void tipCardEl.offsetWidth;
        tipCardEl.classList.add("tip-pulse");
      }
    }

    topicCards.forEach((card) => {
      card.addEventListener("click", (event) => {
        event.preventDefault();
        const topic = card.dataset.topic || "";
        if (topic) showTopicTip(topic);
      });
    });

    async function loadOnlineTips() {
      try {
        const res = await fetch(ONLINE_TIPS_URL, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data)) return;

        const validTips = data.filter((item) => item && typeof item.text === "string" && item.text.trim() !== "");
        if (validTips.length === 0) return;

        tips = validTips;
        tipIndex = dayOfYear % tips.length;
        sourceLabel = "محدّثة أونلاين";
        renderTip();
      } catch {
        // Keep built-in tips when offline or opened via file://
      }
    }

    nextTipBtn.addEventListener("click", () => {
      tipIndex = (tipIndex + 1) % tips.length;
      setActiveTopic("");
      renderTip();
    });

    renderTip();
    loadOnlineTips();
  }

  function createStarBar(count) {
    const starsEl = document.createElement("div");
    starsEl.className = "stars";
    starsEl.append("★".repeat(count));

    if (count < 5) {
      const emptyEl = document.createElement("span");
      emptyEl.className = "empty";
      emptyEl.textContent = "☆".repeat(5 - count);
      starsEl.appendChild(emptyEl);
    }
    return starsEl;
  }

  function initReviews() {
    const listEl = document.getElementById("rev-list");
    const nextBtn = document.getElementById("next-rev");
    if (!listEl || !nextBtn) return;

    let currentIndex = 0;

    function renderReviews() {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 3; i++) {
        const review = REVIEWS[(currentIndex + i) % REVIEWS.length];
        const card = document.createElement("div");
        card.className = "card";

        const textEl = document.createElement("p");
        textEl.textContent = review.text;

        const authorEl = document.createElement("b");
        authorEl.textContent = review.author;

        card.append(createStarBar(review.stars), textEl, authorEl);
        fragment.appendChild(card);
      }
      listEl.replaceChildren(fragment);
    }

    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % REVIEWS.length;
      renderReviews();
    });
  }

  function initMotion() {
    const items = Array.from(document.querySelectorAll(".wp-item"));
    const wpDepth = new Map();
    items.forEach((el, i) => {
      el.style.setProperty("--fd", `${5 + ((i * 3) % 6)}s`);
      el.style.setProperty("--fl", `${-(((i * 37) % 50) / 10)}s`);
      wpDepth.set(el, 0.3 + ((((i * 29) % 100) / 100)) * 0.9);
    });

    const revealEls = Array.from(
      document.querySelectorAll(".tip,.scene,h2,.sub,.grid .card,.steps .step,section li,details,.free")
    );
    revealEls.forEach((el) => {
      el.classList.add("reveal");
      if (el.classList.contains("scene")) el.classList.add("zoom");
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty("--rd", `${(Math.max(0, siblings.indexOf(el)) % 3) * 0.12}s`);
    });

    [".hero .badge", ".hero h1", ".hero .cta"].forEach((selector, i) => {
      const el = document.querySelector(selector);
      if (!el) return;
      el.classList.add("intro");
      if (i > 0) el.classList.add(`i${i + 1}`);
    });

    const hdr = document.querySelector("header");
    const onScroll = () => {
      if (hdr) hdr.classList.toggle("shrunk", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }

    const leaves = items
      .filter((el) => el.classList.contains("leaf"))
      .map((el) => ({ el, depth: wpDepth.get(el) || 0.75 }));

    const freeRadiusByAsset = { "18.png": 29, "19.png": 24, "20.png": 36, "21.png": 33 };
    const floaters = items
      .filter((el) => !el.classList.contains("leaf"))
      .map((el, idx) => {
        el.classList.add("wp-free");
        const src = el.getAttribute("src") || "";
        const assetKey = Object.keys(freeRadiusByAsset).find((k) => src.includes(k)) || "19.png";
        const baseScale = parseFloat(el.style.getPropertyValue("--s")) || 1;
        const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
        const speed = 0.05 + ((idx * 7) % 5) * 0.015;

        return {
          el,
          baseRadius: freeRadiusByAsset[assetKey] * baseScale,
          radius: freeRadiusByAsset[assetKey] * baseScale,
          homeX: 0,
          homeY: 0,
          dx: 0,
          dy: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          depth: wpDepth.get(el) || 0.75,
          bumpCooldown: 0
        };
      });

    let lastVw = window.innerWidth;
    function syncFloaterMetrics(preserveScrollResize) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (preserveScrollResize && vw === lastVw && vw <= 820) return;
      lastVw = vw;
      const boxRatio = vw <= 520 ? 250 / 500 : vw <= 820 ? 340 / 500 : 1;

      floaters.forEach((f) => {
        const leftStr = f.el.style.left || "50%";
        const topStr = f.el.style.top || "50%";
        f.homeX = leftStr.endsWith("%") ? (parseFloat(leftStr) / 100) * vw : parseFloat(leftStr);
        f.homeY = topStr.endsWith("%") ? (parseFloat(topStr) / 100) * vh : parseFloat(topStr);
        f.radius = f.baseRadius * boxRatio;
      });
    }

    syncFloaterMetrics(false);
    window.addEventListener("resize", () => syncFloaterMetrics(true), { passive: true });

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let ptrX = -9999;
    let ptrY = -9999;
    let prevPtrX = -9999;
    let prevPtrY = -9999;
    let sy = 0;
    let tsy = 0;

    function updatePointer(clientX, clientY, updateParallax) {
      prevPtrX = ptrX;
      prevPtrY = ptrY;
      ptrX = clientX;
      ptrY = clientY;
      if (updateParallax) {
        tx = clientX / window.innerWidth - 0.5;
        ty = clientY / window.innerHeight - 0.5;
      }
    }

    window.addEventListener("mousemove", function (e) {
      updatePointer(e.clientX, e.clientY, true);
    });
    window.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches[0]) {
        ptrX = e.touches[0].clientX;
        ptrY = e.touches[0].clientY;
        prevPtrX = ptrX;
        prevPtrY = ptrY;
      }
    }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, false);
      }
    }, { passive: true });
    window.addEventListener("touchend", function () {
      ptrX = -9999;
      ptrY = -9999;
      prevPtrX = -9999;
      prevPtrY = -9999;
    }, { passive: true });
    window.addEventListener("touchcancel", function () {
      ptrX = -9999;
      ptrY = -9999;
      prevPtrX = -9999;
      prevPtrY = -9999;
    }, { passive: true });
    window.addEventListener("scroll", function () {
      tsy = window.scrollY;
    }, { passive: true });

    function clampSpeed(f, dragFactor) {
      const sp = Math.hypot(f.vx, f.vy);
      if (sp > 3.2) {
        f.vx = (f.vx / sp) * 3.2;
        f.vy = (f.vy / sp) * 3.2;
      } else if (sp > 0.12 && dragFactor) {
        f.vx *= dragFactor;
        f.vy *= dragFactor;
      } else if (sp < 0.03 && sp > 0) {
        f.vx = (f.vx / sp) * 0.03;
        f.vy = (f.vy / sp) * 0.03;
      }
    }

    const wallRestitution = (v) => Math.min(0.9, 0.25 + Math.abs(v) * 0.45);
    let lastTs = performance.now();

    function tick(nowTs) {
      const dt = Math.min(2.5, Math.max(0.25, (nowTs - lastTs) / 16.667));
      lastTs = nowTs;

      const lerp = 1 - Math.pow(0.94, dt);
      const syLerp = 1 - Math.pow(0.92, dt);
      const dragFactor = Math.pow(0.99, dt);

      mx += (tx - mx) * lerp;
      my += (ty - my) * lerp;
      sy += (tsy - sy) * syLerp;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const topWall = vw <= 520 ? 58 : 74;

      // Corner & edge leaves keep gentle parallax
      for (let i = 0; i < leaves.length; i++) {
        const leaf = leaves[i];
        leaf.el.style.translate = `${(-mx * 40 * leaf.depth).toFixed(1)}px ${(-my * 40 * leaf.depth - sy * 0.06 * leaf.depth).toFixed(1)}px`;
      }

      // Move floaters and bounce dynamically off viewport edges and cursor/touch speed
      for (let i = 0; i < floaters.length; i++) {
        const f = floaters[i];
        if (f.bumpCooldown > 0) f.bumpCooldown = Math.max(0, f.bumpCooldown - dt);

        f.dx += f.vx * dt;
        f.dy += f.vy * dt;

        let cx = f.homeX + f.dx;
        let cy = f.homeY + f.dy;

        if (cx - f.radius < 0) {
          f.dx += f.radius - cx;
          f.vx = Math.abs(f.vx) * wallRestitution(f.vx);
        } else if (cx + f.radius > vw) {
          f.dx -= (cx + f.radius) - vw;
          f.vx = -Math.abs(f.vx) * wallRestitution(f.vx);
        }

        if (cy - f.radius < topWall) {
          f.dy += topWall + f.radius - cy;
          f.vy = Math.abs(f.vy) * wallRestitution(f.vy);
        } else if (cy + f.radius > vh) {
          f.dy -= (cy + f.radius) - vh;
          f.vy = -Math.abs(f.vy) * wallRestitution(f.vy);
        }

        // Dynamic mouse/touch contact: fast sweep transfers strong velocity, slow touch barely nudges
        if (ptrX > -100 && f.bumpCooldown === 0) {
          cx = f.homeX + f.dx - mx * 24 * f.depth;
          cy = f.homeY + f.dy - my * 24 * f.depth - sy * 0.04 * f.depth;
          const mdx = cx - ptrX;
          const mdy = cy - ptrY;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist > 0 && mdist < f.radius + 26) {
            const pvx = prevPtrX > -100 ? Math.max(-20, Math.min(20, ptrX - prevPtrX)) : 0;
            const pvy = prevPtrY > -100 ? Math.max(-20, Math.min(20, ptrY - prevPtrY)) : 0;
            const ptrSpeed = Math.hypot(pvx, pvy);
            const push = 0.04 + Math.min(1.6, ptrSpeed * 0.09);
            f.vx += (mdx / mdist) * push + pvx * 0.06;
            f.vy += (mdy / mdist) * push + pvy * 0.06;
            f.bumpCooldown = 14;
          }
        }

        clampSpeed(f, dragFactor);
      }

      // Dynamic element-to-element bounce proportional to closing speed
      for (let i = 0; i < floaters.length; i++) {
        const a = floaters[i];
        const ax = a.homeX + a.dx;
        const ay = a.homeY + a.dy;

        for (let j = i + 1; j < floaters.length; j++) {
          const b = floaters[j];
          const bx = b.homeX + b.dx;
          const by = b.homeY + b.dy;

          const dx = bx - ax;
          const dy = by - ay;
          const minDist = a.radius + b.radius;
          const dist = Math.hypot(dx, dy);

          if (dist > 0 && dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minDist - dist) * 0.35;

            a.dx -= nx * overlap;
            a.dy -= ny * overlap;
            b.dx += nx * overlap;
            b.dy += ny * overlap;

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;

            if (velAlongNormal < 0) {
              const closingSpeed = -velAlongNormal;
              const restitution = Math.min(0.95, 0.25 + closingSpeed * 0.45);
              const impulse = (1 + restitution) * closingSpeed * 0.5;

              a.vx -= impulse * nx;
              a.vy -= impulse * ny;
              b.vx += impulse * nx;
              b.vy += impulse * ny;

              clampSpeed(a, 0);
              clampSpeed(b, 0);
            }
          }
        }
      }

      // Apply translation without any dynamic rotation
      for (let i = 0; i < floaters.length; i++) {
        const f = floaters[i];
        const px = f.dx - mx * 24 * f.depth;
        const py = f.dy - my * 24 * f.depth - sy * 0.04 * f.depth;
        f.el.style.translate = px.toFixed(1) + "px " + py.toFixed(1) + "px";
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }

    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    temp.style.pointerEvents = "none";
    document.body.appendChild(temp);
    temp.select();
    temp.setSelectionRange(0, temp.value.length);

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    temp.remove();
    return copied;
  }

  function initBookingForm() {
    const bookingForm = document.getElementById("booking-form");
    if (!bookingForm) return;

    const typeInput = document.getElementById("booking-type");
    const dateInput = document.getElementById("booking-date");
    const timeInput = document.getElementById("booking-time");
    const nameInput = document.getElementById("booking-name");
    const phoneInput = document.getElementById("booking-phone");
    const problemInput = document.getElementById("booking-problem");
    const summaryEl = document.getElementById("booking-summary");
    const submitBtn = document.getElementById("booking-submit");

    const typeButtons = Array.from(bookingForm.querySelectorAll(".consult-card"));
    const calMonthEl = document.getElementById("cal-month");
    const calDaysEl = document.getElementById("cal-days");
    const calPrevBtn = document.getElementById("cal-prev");
    const calNextBtn = document.getElementById("cal-next");
    const calTodayBtn = document.getElementById("cal-today-btn");
    const timeHeadEl = document.getElementById("time-head");
    const timeSlotsEl = document.getElementById("time-slots");

    if (
      !typeInput || !dateInput || !timeInput || !nameInput || !phoneInput || !problemInput ||
      !submitBtn || !calMonthEl || !calDaysEl || !calPrevBtn || !calNextBtn || !timeHeadEl || !timeSlotsEl
    ) {
      return;
    }

    const TIME_SLOTS = [
      { hour: 10, label: "10:00 صباحًا" },
      { hour: 11, label: "11:00 صباحًا" },
      { hour: 12, label: "12:00 ظهرًا" },
      { hour: 13, label: "01:00 ظهرًا" },
      { hour: 14, label: "02:00 عصرًا" },
      { hour: 15, label: "03:00 عصرًا" },
      { hour: 16, label: "04:00 عصرًا" },
      { hour: 17, label: "05:00 مساءً" },
      { hour: 18, label: "06:00 مساءً" },
      { hour: 19, label: "07:00 مساءً" },
      { hour: 20, label: "08:00 مساءً" },
      { hour: 21, label: "09:00 مساءً" }
    ];

    const monthFormatter = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { month: "long", year: "numeric" });
    const fullDateFormatter = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    function getClockState() {
      const current = new Date();
      const today = new Date(current.getFullYear(), current.getMonth(), current.getDate());
      const minBookable = current.getHours() >= 21
        ? new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
        : today;
      return { current, today, minBookable };
    }

    const initialClock = getClockState();
    let viewYear = initialClock.today.getFullYear();
    let viewMonth = initialClock.today.getMonth();
    let selectedIso = "";
    let selectedPrice = "";

    const toIsoDate = (date) => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    };

    function updateSummary() {
      if (!summaryEl) return;
      const parts = [];
      if (typeInput.value) parts.push(`${typeInput.value} (${selectedPrice})`);
      if (dateInput.value) parts.push(dateInput.value);
      if (timeInput.value) parts.push(timeInput.value);

      if (parts.length === 0) {
        summaryEl.hidden = true;
        summaryEl.textContent = "";
      } else {
        summaryEl.textContent = `ملخص الموعد: ${parts.join(" · ")}`;
        summaryEl.hidden = false;
      }
    }

    typeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        typeButtons.forEach((b) => {
          b.classList.remove("selected");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("selected");
        btn.setAttribute("aria-pressed", "true");
        typeInput.value = btn.dataset.type || "";
        selectedPrice = btn.dataset.price || "";
        updateSummary();
      });
    });

    function renderTimeSlots(isoDate, isToday) {
      if (!isoDate) {
        timeSlotsEl.replaceChildren();
        timeHeadEl.textContent = "اختاري اليوم من التقويم";
        return;
      }

      const { current } = getClockState();
      timeHeadEl.textContent = `مواعيد ${dateInput.value}`;
      const fragment = document.createDocumentFragment();

      TIME_SLOTS.forEach((slot) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "time-slot";
        btn.textContent = slot.label;

        const disabled = isToday && slot.hour <= current.getHours();
        btn.disabled = disabled;

        if (!disabled && timeInput.value === slot.label) {
          btn.classList.add("selected");
        }

        btn.addEventListener("click", () => {
          timeInput.value = slot.label;
          Array.from(timeSlotsEl.querySelectorAll(".time-slot")).forEach((el) => {
            el.classList.toggle("selected", el === btn);
          });
          updateSummary();
        });

        fragment.appendChild(btn);
      });

      timeSlotsEl.replaceChildren(fragment);
    }

    function renderCalendar() {
      const { current, today, minBookable } = getClockState();
      const firstOfMonth = new Date(viewYear, viewMonth, 1);
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      // Align Saturday as first column: JS getDay() 6 -> 0, 0 -> 1, ..., 5 -> 6
      const startOffset = (firstOfMonth.getDay() + 1) % 7;

      calMonthEl.textContent = monthFormatter.format(firstOfMonth);

      const minMonthIdx = today.getFullYear() * 12 + today.getMonth();
      const curMonthIdx = viewYear * 12 + viewMonth;
      calPrevBtn.disabled = curMonthIdx <= minMonthIdx;
      calNextBtn.disabled = false;
      if (calTodayBtn) calTodayBtn.disabled = curMonthIdx === minMonthIdx;

      const fragment = document.createDocumentFragment();
      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("span");
        empty.className = "cal-empty";
        fragment.appendChild(empty);
      }

      const todayIso = toIsoDate(today);

      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(viewYear, viewMonth, day);
        const iso = toIsoDate(cellDate);
        const isToday = iso === todayIso;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";

        const numEl = document.createElement("span");
        numEl.textContent = String(day);
        btn.appendChild(numEl);

        if (isToday) {
          btn.classList.add("today");
          const tagEl = document.createElement("span");
          tagEl.className = "cal-today-tag";
          tagEl.textContent = "اليوم";
          btn.appendChild(tagEl);
        }

        const fullLabel = fullDateFormatter.format(cellDate);
        const isDisabled = cellDate < minBookable;
        btn.disabled = isDisabled;
        btn.setAttribute("aria-label", isToday ? `اليوم · ${fullLabel}` : fullLabel);
        if (isToday && isDisabled) {
          btn.title = "اليوم (انتهت مواعيد اليوم)";
        } else if (isToday) {
          btn.title = "اليوم";
        }

        if (iso === selectedIso) btn.classList.add("selected");

        btn.addEventListener("click", () => {
          selectedIso = iso;
          dateInput.value = fullLabel;

          if (isToday) {
            const pickedSlot = TIME_SLOTS.find((s) => s.label === timeInput.value);
            if (pickedSlot && pickedSlot.hour <= current.getHours()) {
              timeInput.value = "";
            }
          }

          renderCalendar();
          renderTimeSlots(iso, isToday);
          updateSummary();
        });

        fragment.appendChild(btn);
      }

      calDaysEl.replaceChildren(fragment);
    }

    calPrevBtn.addEventListener("click", () => {
      const target = new Date(viewYear, viewMonth - 1, 1);
      viewYear = target.getFullYear();
      viewMonth = target.getMonth();
      renderCalendar();
    });

    calNextBtn.addEventListener("click", () => {
      const target = new Date(viewYear, viewMonth + 1, 1);
      viewYear = target.getFullYear();
      viewMonth = target.getMonth();
      renderCalendar();
    });

    if (calTodayBtn) {
      calTodayBtn.addEventListener("click", () => {
        const { today } = getClockState();
        viewYear = today.getFullYear();
        viewMonth = today.getMonth();
        renderCalendar();
      });
    }

    renderCalendar();
    renderTimeSlots("", false);

    const statusEl = document.createElement("p");
    statusEl.className = "booking-status";
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
    statusEl.hidden = true;
    bookingForm.insertAdjacentElement("afterend", statusEl);

    let openTimer = null;

    function getFirstMissingControl() {
      if (typeInput.value.trim() === "") return typeButtons[0];
      if (dateInput.value.trim() === "") return calDaysEl.querySelector(".cal-day:not(:disabled)");
      if (timeInput.value.trim() === "") return timeSlotsEl.querySelector(".time-slot:not(:disabled)");
      if (nameInput.value.trim() === "") return nameInput;
      if (phoneInput.value.trim() === "") return phoneInput;
      if (problemInput.value.trim() === "") return problemInput;
      return null;
    }

    async function handleBookingSubmit(event) {
      if (event) event.preventDefault();

      const missingEl = getFirstMissingControl();
      if (missingEl) {
        statusEl.hidden = true;
        window.alert("من فضلك كملي كل البيانات الأول");
        missingEl.focus();
        return;
      }

      const lines = [
        "مرحبًا، حابة أحجز استشارة:",
        `- نوع الاستشارة: ${typeInput.value} (${selectedPrice})`,
        `- اليوم: ${dateInput.value}`,
        `- الساعة: ${timeInput.value}`,
        `- اسم الأم: ${nameInput.value.trim()}`,
        `- رقم الواتساب: ${phoneInput.value.trim()}`,
        `- المشكلة بالتفصيل: ${problemInput.value.trim()}`
      ];

<<<<<<< HEAD
      const message = lines.join("\n");

      await copyToClipboard(message);

      const messengerUrl = "https://m.me/Semedatips?text=" + encodeURIComponent(message);

      statusEl.textContent = "الرسالة جاهزة في المسنجر، دوسي Enter عشان تبعتها";
=======
      await copyToClipboard(lines.join("\n"));

      statusEl.textContent = "تم نسخ بياناتك، الصقيها في المحادثة";
>>>>>>> d44a3c076e39edbe86b0be7d709d44b2a0397aed
      statusEl.hidden = false;

      if (openTimer) clearTimeout(openTimer);
      openTimer = setTimeout(() => {
<<<<<<< HEAD
        const win = window.open(messengerUrl, "_blank", "noopener,noreferrer");
        if (!win) {
          const link = document.createElement("a");
          link.href = messengerUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "افتحي المحادثة ←";
          statusEl.replaceChildren("الرسالة جاهزة في المسنجر، دوسي Enter عشان تبعتها · ", link);
=======
        const win = window.open("https://m.me/Semedatips", "_blank", "noopener,noreferrer");
        if (!win) {
          const link = document.createElement("a");
          link.href = "https://m.me/Semedatips";
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "افتحي المحادثة ←";
          statusEl.replaceChildren("تم نسخ بياناتك، الصقيها في المحادثة · ", link);
>>>>>>> d44a3c076e39edbe86b0be7d709d44b2a0397aed
        }
      }, 900);
    }

    submitBtn.addEventListener("click", handleBookingSubmit);
    bookingForm.addEventListener("submit", handleBookingSubmit);
  }

  initDailyTip();
  initReviews();
  initMotion();
  initBookingForm();
})();
