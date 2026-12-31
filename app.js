/* ==========================================================
   مفاجآت 2027 لـ حبيبة مجدي (H ♥ M)
   ========================================================== */

(function () {
  // -------- المودال العام --------
  const modal = document.getElementById("infoModal");
  function showModal(icon, title, body) {
    document.getElementById("infoModalIcon").textContent = icon;
    document.getElementById("infoModalTitle").textContent = title;
    document.getElementById("infoModalBody").textContent = body;
    modal.classList.remove("hidden");
  }
  function hideModal() {
    modal.classList.add("hidden");
  }
  document.getElementById("modalCloseBtn").addEventListener("click", hideModal);
  document.getElementById("modalOkBtn").addEventListener("click", hideModal);
  document.getElementById("modalBackdrop").addEventListener("click", hideModal);

  // -------- أزرار البداية والنهاية --------
  document.getElementById("openSurprisesBtn").addEventListener("click", () => {
    burst(window.innerWidth / 2, window.innerHeight * 0.4, 42);
    playChime();
    document.getElementById("surprisesStart").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("rainBtn").addEventListener("click", () => {
    burst(window.innerWidth * 0.3, window.innerHeight * 0.3, 28);
    setTimeout(() => burst(window.innerWidth * 0.7, window.innerHeight * 0.35, 28), 220);
    playChime();
  });

  document.getElementById("bigFinaleBtn").addEventListener("click", () => {
    burst(window.innerWidth * 0.5, window.innerHeight * 0.45, 52);
    setTimeout(() => burst(window.innerWidth * 0.25, window.innerHeight * 0.32, 32), 240);
    setTimeout(() => burst(window.innerWidth * 0.75, window.innerHeight * 0.34, 32), 480);
    playChime();
    showModal(
      "♥",
      "أحلى سنة عشان إنتي فيها",
      "كل اللي كنت عايزه لقيته فيكي يا حبيبة. ربنا يديمك ليا ويكتب لنا العمر كله سوا في خير ورضا."
    );
  });

  // -------- 1. كارت الخربشة --------
  const scratchCanvas = document.getElementById("scratchCanvas");
  const sCtx = scratchCanvas.getContext("2d");
  let scratching = false;

  function initScratch() {
    const rect = scratchCanvas.parentElement.getBoundingClientRect();
    scratchCanvas.width = rect.width;
    scratchCanvas.height = rect.height;
    const grad = sCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
    grad.addColorStop(0, "#f5d79b");
    grad.addColorStop(0.5, "#c99746");
    grad.addColorStop(1, "#f0ca86");
    sCtx.globalCompositeOperation = "source-over";
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

    sCtx.fillStyle = "rgba(42, 26, 8, 0.85)";
    sCtx.font = "bold 22px Cairo, sans-serif";
    sCtx.textAlign = "center";
    sCtx.textBaseline = "middle";
    sCtx.fillText("امسحي هنا وشوفي رسالتك ✦", scratchCanvas.width / 2, scratchCanvas.height / 2);
  }

  function scratchAt(clientX, clientY) {
    const rect = scratchCanvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    sCtx.globalCompositeOperation = "destination-out";
    sCtx.beginPath();
    sCtx.arc(x, y, 28, 0, Math.PI * 2);
    sCtx.fill();
  }

  scratchCanvas.addEventListener("pointerdown", (e) => {
    scratching = true;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointermove", (e) => {
    if (scratching) scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", () => {
    scratching = false;
  });

  document.getElementById("resetScratchBtn").addEventListener("click", initScratch);

  // -------- 2. 3 صناديق هدايا --------
  const giftsData = [
    {
      title: "المفاجأة الأولى",
      locked: "دوسي عشان تفتحيها",
      opened: "مهما الدنيا تكبر وتتعقد، وجودك بيهون عليا كل حاجة وبيطمني إن في حد دايماً جنبي."
    },
    {
      title: "المفاجأة التانية",
      locked: "دوسي عشان تفتحيها",
      opened: "إنتي مش بس أجمل بنت عيني شافتها… إنتي أكتر إنسانة قلبي اختارها وارتاحلها من غير تفكير."
    },
    {
      title: "المفاجأة التالتة",
      locked: "دوسي عشان تفتحيها",
      opened: "من يوم 30/1 لحد النهاردة، وأنا كل يوم بتأكد إن اللي أنا عايزه كله كان فيكي إنتي يا حبيبة."
    }
  ];

  const giftsGrid = document.getElementById("giftsGrid");
  giftsData.forEach((g) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gift-box";
    btn.innerHTML = `<span class="gift-icon">🎁</span><h3>${g.title}</h3><p class="gift-msg">${g.locked}</p>`;
    btn.addEventListener("click", () => {
      const open = btn.classList.toggle("opened");
      btn.querySelector(".gift-icon").textContent = open ? "♥" : "🎁";
      btn.querySelector(".gift-msg").textContent = open ? g.opened : g.locked;
      if (open) {
        const r = btn.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 22);
        playChime();
      }
    });
    giftsGrid.appendChild(btn);
  });

  // -------- 3. عجلة الحظ --------
  const prizes = [
    "رسالة طويلة من قلبي",
    "أكلتك المفضلة",
    "خروجة على ذوقك",
    "دعوة خاصة ليكي",
    "جواب بخط إيدي",
    "أمنية أنفذها ليكي"
  ];
  const wheelColors = ["#1c2749", "#4f1e38", "#27335d", "#6a2444", "#212e54", "#84304f"];
  const wheelCanvas = document.getElementById("wheelCanvas");
  const wCtx = wheelCanvas.getContext("2d");
  let currentAngle = 0;
  let spinning = false;

  function drawWheel(angle) {
    const cx = wheelCanvas.width / 2;
    const cy = wheelCanvas.height / 2;
    const r = cx - 8;
    const slice = (Math.PI * 2) / prizes.length;
    wCtx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

    prizes.forEach((label, i) => {
      const start = angle + i * slice;
      wCtx.beginPath();
      wCtx.moveTo(cx, cy);
      wCtx.arc(cx, cy, r, start, start + slice);
      wCtx.closePath();
      wCtx.fillStyle = wheelColors[i % wheelColors.length];
      wCtx.fill();
      wCtx.strokeStyle = "rgba(240,202,134,0.65)";
      wCtx.lineWidth = 2;
      wCtx.stroke();

      wCtx.save();
      wCtx.translate(cx, cy);
      wCtx.rotate(start + slice / 2);
      wCtx.textAlign = "right";
      wCtx.fillStyle = "#fdf6f0";
      wCtx.font = "bold 13px Cairo, sans-serif";
      wCtx.fillText(label, r - 14, 5);
      wCtx.restore();
    });

    wCtx.beginPath();
    wCtx.arc(cx, cy, 22, 0, Math.PI * 2);
    wCtx.fillStyle = "#f0ca86";
    wCtx.fill();
    wCtx.fillStyle = "#2b161c";
    wCtx.font = "bold 14px serif";
    wCtx.textAlign = "center";
    wCtx.textBaseline = "middle";
    wCtx.fillText("♥", cx, cy + 1);
  }

  document.getElementById("spinBtn").addEventListener("click", () => {
    if (spinning) return;
    spinning = true;
    const extraSpins = 5 + Math.random() * 3;
    const target = currentAngle + extraSpins * Math.PI * 2;
    const startAngle = currentAngle;
    const duration = 3600;
    const startTime = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      currentAngle = startAngle + (target - startAngle) * eased;
      drawWheel(currentAngle);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        spinning = false;
        const slice = (Math.PI * 2) / prizes.length;
        const pointer = (Math.PI * 1.5 - (currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const index = Math.floor(pointer / slice) % prizes.length;
        const won = prizes[index];
        document.getElementById("wheelResult").textContent = `هديتك اللي وقفت عليها العجلة: ${won} ♥`;
        burst(window.innerWidth / 2, window.innerHeight * 0.45, 34);
        playChime();
        showModal("🎁", "مبروك هديتك!", `العجلة اختارتلك: "${won}". ابعتيلي سكرين شوت وليكي عندي تنفيذها ♥`);
      }
    }
    requestAnimationFrame(frame);
  });

  // -------- 4. كوبونات الحب --------
  const couponsData = [
    { id: "c1", code: "VIP-01", title: "دلع من غير سبب", desc: "اطلبي أي حاجة صغيرة تفرحك في ساعتها." },
    { id: "c2", code: "VIP-02", title: "أسمعك وبس", desc: "فضفضة طويلة من غير أي مقاطعة وبكل اهتمام." },
    { id: "c3", code: "VIP-03", title: "مفيش زعل النهاردة", desc: "كارت أمان يصالح أي خلاف فوراً بالحب." },
    { id: "c4", code: "VIP-04", title: "مفاجأة جديدة", desc: "وعد إني أجهزلك حاجة جديدة تفرح قلبك قريب." }
  ];
  const savedRedeemed = JSON.parse(localStorage.getItem("habiba_coupons_2027") || "{}");
  const couponsGrid = document.getElementById("couponsGrid");

  couponsData.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = savedRedeemed[c.id] ? "coupon redeemed" : "coupon";
    btn.innerHTML = `
      <div class="coupon-top"><span>${c.code}</span><span>صالح للأبد</span></div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <span class="stamp">اتختم ليكي بالحب ✓</span>
    `;
    btn.addEventListener("click", () => {
      savedRedeemed[c.id] = !savedRedeemed[c.id];
      localStorage.setItem("habiba_coupons_2027", JSON.stringify(savedRedeemed));
      btn.classList.toggle("redeemed", savedRedeemed[c.id]);
      if (savedRedeemed[c.id]) {
        const r = btn.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 18);
      }
    });
    couponsGrid.appendChild(btn);
  });

  // -------- 5. فانوس الأمنيات --------
  const lanternLayer = document.getElementById("lanternLayer");
  const wishInput = document.getElementById("wishInput");
  const savedWishesEl = document.getElementById("savedWishes");
  const wishesList = JSON.parse(localStorage.getItem("habiba_wishes_2027") || "[]");

  function renderWishes() {
    savedWishesEl.innerHTML = "";
    wishesList.slice(-5).reverse().forEach((w) => {
      const li = document.createElement("li");
      li.textContent = `🏮 ${w}`;
      savedWishesEl.appendChild(li);
    });
  }

  function launchLantern(text) {
    const el = document.createElement("div");
    el.className = "floating-lantern";
    el.textContent = text;
    el.style.left = `${12 + Math.random() * 68}%`;
    lanternLayer.appendChild(el);
    setTimeout(() => el.remove(), 11200);
  }

  function submitWish(text) {
    const clean = text.trim();
    if (!clean) return;
    wishesList.push(clean);
    localStorage.setItem("habiba_wishes_2027", JSON.stringify(wishesList));
    renderWishes();
    launchLantern(clean);
    wishInput.value = "";
    burst(window.innerWidth / 2, window.innerHeight * 0.72, 16);
    playChime();
  }

  document.getElementById("releaseLanternBtn").addEventListener("click", () => submitWish(wishInput.value));
  wishInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitWish(wishInput.value);
  });
  document.querySelectorAll(".wish-chip").forEach((chip) => {
    chip.addEventListener("click", () => submitWish(chip.getAttribute("data-wish")));
  });
  renderWishes();

  // -------- Reveal on scroll --------
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) en.target.classList.add("visible");
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  // -------- سماء النجوم + الشهب --------
  const sky = document.getElementById("skyCanvas");
  const skyCtx = sky.getContext("2d");
  const fx = document.getElementById("fxCanvas");
  const fxCtx = fx.getContext("2d");
  let stars = [];
  let shooters = [];
  let particles = [];

  function resize() {
    sky.width = fx.width = window.innerWidth;
    sky.height = fx.height = window.innerHeight;
    stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * sky.width,
      y: Math.random() * sky.height,
      r: 0.6 + Math.random() * 1.7,
      a: 0.25 + Math.random() * 0.65,
      da: (Math.random() - 0.5) * 0.015
    }));
    initScratch();
  }

  function animateSky() {
    skyCtx.clearRect(0, 0, sky.width, sky.height);
    stars.forEach((s) => {
      s.a += s.da;
      if (s.a > 0.9 || s.a < 0.15) s.da *= -1;
      skyCtx.fillStyle = `rgba(250, 230, 188, ${s.a})`;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    });

    if (Math.random() < 0.008 && shooters.length < 2) {
      shooters.push({
        x: Math.random() * sky.width * 0.8 + sky.width * 0.1,
        y: Math.random() * sky.height * 0.35,
        vx: -7 - Math.random() * 4,
        vy: 3.5 + Math.random() * 2,
        life: 1
      });
    }

    for (let i = shooters.length - 1; i >= 0; i--) {
      const sh = shooters[i];
      const grad = skyCtx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 8, sh.y - sh.vy * 8);
      grad.addColorStop(0, `rgba(255,244,214,${sh.life})`);
      grad.addColorStop(1, "rgba(255,244,214,0)");
      skyCtx.strokeStyle = grad;
      skyCtx.lineWidth = 2;
      skyCtx.beginPath();
      skyCtx.moveTo(sh.x, sh.y);
      skyCtx.lineTo(sh.x - sh.vx * 8, sh.y - sh.vy * 8);
      skyCtx.stroke();
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.life -= 0.025;
      if (sh.life <= 0) shooters.splice(i, 1);
    }

    requestAnimationFrame(animateSky);
  }

  function drawHeart(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y - s * 0.3, x - s, y - s * 0.3, x - s, y + s * 0.25);
    ctx.bezierCurveTo(x - s, y + s * 0.85, x, y + s * 1.15, x, y + s * 1.45);
    ctx.bezierCurveTo(x, y + s * 1.15, x + s, y + s * 0.85, x + s, y + s * 0.25);
    ctx.bezierCurveTo(x + s, y - s * 0.3, x, y - s * 0.3, x, y + s * 0.3);
    ctx.fill();
  }

  const pColors = ["#f0ca86", "#e96b8f", "#fae6bc", "#ff9db8", "#ffffff"];
  function burst(x, y, count = 24) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const spd = 2.4 + Math.random() * 6;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 2.1,
        g: 0.13,
        size: 5 + Math.random() * 5,
        alpha: 1,
        color: pColors[i % pColors.length],
        heart: i % 2 === 0
      });
    }
  }

  function animateFx() {
    fxCtx.clearRect(0, 0, fx.width, fx.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.alpha -= 0.015;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = p.alpha;
      fxCtx.fillStyle = p.color;
      if (p.heart) drawHeart(fxCtx, p.x, p.y, p.size * 0.85);
      else {
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }
    requestAnimationFrame(animateFx);
  }

  // -------- نغمة هادية --------
  let audioCtx = null;
  let musicTimer = null;
  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = document.getElementById("soundLabel");

  function playNote(freq, dur = 0.75, vol = 0.04) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(vol, audioCtx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur + 0.05);
  }

  function playChime() {
    if (!musicTimer) return;
    [523.25, 659.25, 783.99, 987.77].forEach((f, idx) => {
      setTimeout(() => playNote(f, 0.7, 0.035), idx * 95);
    });
  }

  soundToggle.addEventListener("click", () => {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
      soundToggle.classList.remove("playing");
      soundLabel.textContent = "نغمة هادية";
    } else {
      const notes = [293.66, 369.99, 440, 587.33, 440, 369.99, 329.63, 440];
      let s = 0;
      playNote(notes[s], 1.3, 0.032);
      musicTimer = setInterval(() => {
        s = (s + 1) % notes.length;
        playNote(notes[s], 1.3, 0.03);
      }, 920);
      soundToggle.classList.add("playing");
      soundLabel.textContent = "إيقاف النغمة";
    }
  });

  window.addEventListener("resize", resize);
  resize();
  drawWheel(currentAngle);
  animateSky();
  animateFx();
})();
