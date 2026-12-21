(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const NAMES = { neko: "Neko", dango: "Dango" };

  /* ---------- Draw the cats ---------- */
  const cats = [...document.querySelectorAll(".cat")];
  cats.forEach((el) => {
    el.innerHTML = window.Cats.catSVG(el.dataset.cat, el.dataset.pose || "sit");
  });

  /* ---------- Speech bubbles ---------- */
  const typing = new WeakMap();
  function say(bubble, text) {
    if (!bubble) return;
    clearInterval(typing.get(bubble));
    if (reduceMotion || !text) {
      bubble.textContent = text || "";
      return;
    }
    let i = 0;
    bubble.textContent = "";
    const id = setInterval(() => {
      i += 1;
      bubble.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(id);
    }, 22);
    typing.set(bubble, id);
  }

  function react(cat, cls, ms = 900) {
    if (!cat || reduceMotion) return;
    cat.classList.remove(cls);
    void cat.offsetWidth; // restart the animation
    cat.classList.add(cls);
    setTimeout(() => cat.classList.remove(cls), ms);
  }

  /* ---------- Blinking ---------- */
  cats.forEach((cat) => {
    if (cat.dataset.pose === "curl") return;
    const blink = () => {
      cat.classList.add("blink");
      setTimeout(() => cat.classList.remove("blink"), 140);
      setTimeout(blink, 2500 + Math.random() * 4000);
    };
    setTimeout(blink, 1000 + Math.random() * 3000);
  });

  /* ---------- Eyes follow the pointer ---------- */
  let pointer = null;
  let eyesQueued = false;
  function updateEyes() {
    eyesQueued = false;
    if (!pointer) return;
    cats.forEach((cat) => {
      if (cat.dataset.pose === "curl") return;
      const r = cat.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.42;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const len = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, len / 300);
      const tx = (dx / len) * 3 * k;
      const ty = (dy / len) * 2.2 * k;
      cat.querySelectorAll(".pupil").forEach((p) => {
        p.setAttribute("transform", `translate(${tx.toFixed(2)} ${ty.toFixed(2)})`);
      });
    });
  }
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      if (!eyesQueued) {
        eyesQueued = true;
        requestAnimationFrame(updateEyes);
      }
    },
    { passive: true }
  );

  /* ---------- Purring ---------- */
  const status = document.getElementById("purr-status");
  const PURRS = ["purr", "prrr~", "purr purr", "rrrr", "♡"];

  function spawnPurrWord(cat) {
    if (reduceMotion) return;
    const r = cat.getBoundingClientRect();
    const w = document.createElement("span");
    w.className = "purr-word";
    w.setAttribute("aria-hidden", "true");
    w.textContent = PURRS[Math.floor(Math.random() * PURRS.length)];
    w.style.left = `${r.left + scrollX + r.width * (0.25 + Math.random() * 0.5)}px`;
    w.style.top = `${r.top + scrollY + r.height * 0.15}px`;
    document.body.appendChild(w);
    setTimeout(() => w.remove(), 1500);
  }

  const purrTimers = new WeakMap();
  function startPurr(cat) {
    if (cat.classList.contains("purring")) return;
    cat.classList.add("purring");
    spawnPurrWord(cat);
    purrTimers.set(
      cat,
      setInterval(() => spawnPurrWord(cat), 650)
    );
  }
  function stopPurr(cat) {
    cat.classList.remove("purring");
    clearInterval(purrTimers.get(cat));
  }
  function petOnce(cat) {
    startPurr(cat);
    status.textContent = "";
    setTimeout(() => {
      status.textContent = `${NAMES[cat.dataset.cat]} is purring.`;
    }, 50);
    clearTimeout(cat._petTimeout);
    cat._petTimeout = setTimeout(() => stopPurr(cat), 2400);
  }

  cats.forEach((cat) => {
    if (finePointer) {
      cat.addEventListener("pointerenter", () => startPurr(cat));
      cat.addEventListener("pointerleave", () => {
        clearTimeout(cat._petTimeout);
        stopPurr(cat);
      });
    }
    cat.addEventListener("click", () => petOnce(cat));
  });

  /* ---------- Hero conversation ---------- */
  const heroBubbles = {
    neko: document.querySelector('[data-bubble="neko"]'),
    dango: document.querySelector('[data-bubble="dango"]'),
  };
  const heroScript = [
    ["dango", "Oh! A visitor! Hiii~"],
    ["neko", "…did you bring snacks?"],
    ["dango", "Ignore him. We'll show you Coral's work!"],
    ["neko", "Follow me. I smell treats down there."],
  ];
  heroScript.forEach(([who, line], i) => {
    setTimeout(() => {
      say(heroBubbles[who], line);
      const cat = document.querySelector(`.hero [data-cat="${who}"]`);
      react(cat, who === "dango" ? "pounce" : "nom", 900);
    }, 600 + i * 2200);
  });

  /* ---------- Guided tour ---------- */
  const stops = [...document.querySelectorAll(".stop")];
  const guide = document.querySelector(".tour-guide");
  const guideBubbles = {
    neko: document.querySelector('[data-guide-bubble="neko"]'),
    dango: document.querySelector('[data-guide-bubble="dango"]'),
  };
  const guideCats = {
    neko: guide.querySelector('[data-cat="neko"]'),
    dango: guide.querySelector('[data-cat="dango"]'),
  };
  const dots = guide.querySelector(".treat-dots");
  stops.forEach(() => dots.appendChild(document.createElement("i")));

  say(guideBubbles.dango, "Scroll! The first stop is right here.");

  let active = -1;
  function activate(i) {
    if (i === active) return;
    active = i;
    const stop = stops[i];
    const lines = [...stop.querySelectorAll(".cat-lines li")];
    const order = lines.map((li) => li.dataset.cat);
    say(guideBubbles.neko, "");
    say(guideBubbles.dango, "");
    lines.forEach((li, n) => {
      setTimeout(() => {
        if (active !== i) return;
        say(guideBubbles[li.dataset.cat], li.textContent.trim());
      }, n * 900);
    });
    // Dango pounces first, Neko gets distracted by the snack.
    react(guideCats[order[0]], order[0] === "dango" ? "pounce" : "nom");
    if (!stop.classList.contains("eaten")) {
      setTimeout(() => {
        stop.classList.add("eaten");
        react(guideCats.neko, "nom", 1000);
        const eaten = stops.filter((s) => s.classList.contains("eaten")).length;
        [...dots.children].forEach((d, n) => d.classList.toggle("full", n < eaten));
      }, 700);
    }
  }

  const stopObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) activate(stops.indexOf(e.target));
      });
    },
    { rootMargin: "-40% 0px -45% 0px" }
  );
  stops.forEach((s) => stopObserver.observe(s));

  // On small screens the guides slide in only while the tour is on screen.
  const tour = document.getElementById("tour");
  new IntersectionObserver(
    ([e]) => guide.classList.toggle("on-screen", e.isIntersecting),
    { rootMargin: "-30% 0px -30% 0px" }
  ).observe(tour);

  /* ---------- Nap time secrets ---------- */
  const secretBubble = document.querySelector('[data-bubble="secret"]');
  const secrets = [
    "Psst… Coral is an AIDA freediver. She holds her breath longer than I sit still.",
    "Coral makes candles. Neko tried to eat one.",
    "Coral is an INFJ. She always knows when we want snacks.",
    "Coral's favourite design rule: make it work for everyone. Even cats.",
    "Zzz… purr… hire her… zzz",
  ];
  let secretIdx = 0;
  const dangoNap = document.querySelector("[data-secrets]");
  dangoNap.addEventListener("click", () => {
    say(secretBubble, secrets[secretIdx % secrets.length]);
    secretIdx += 1;
  });

  /* ---------- Neko's ball: scroll progress ---------- */
  const ball = document.querySelector(".ball");
  const track = document.querySelector(".ball-track");
  let ballQueued = false;
  function rollBall() {
    ballQueued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    const dist = p * (track.clientWidth - 16);
    const deg = (dist / (Math.PI * 16)) * 360;
    ball.style.transform = `translateX(${dist}px) rotate(${deg}deg)`;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ballQueued) {
        ballQueued = true;
        requestAnimationFrame(rollBall);
      }
    },
    { passive: true }
  );
  rollBall();

  /* ---------- Dango's ribbon (follows the cursor) ---------- */
  if (finePointer && !reduceMotion) {
    const canvas = document.createElement("canvas");
    canvas.className = "ribbon-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    function resize() {
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const N = 22;
    const pts = Array.from({ length: N }, () => ({ x: -100, y: -100 }));
    let target = null;
    let lastMove = 0;
    let speed = 0;
    const dangos = cats.filter((c) => c.dataset.cat === "dango" && c.dataset.pose !== "curl");

    window.addEventListener("pointermove", (e) => {
      if (target) speed = Math.hypot(e.clientX - target.x, e.clientY - target.y);
      target = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
      if (pts[0].x < 0) pts.forEach((p) => Object.assign(p, target));
    });
    document.addEventListener("pointerleave", () => (target = null));

    let excitedUntil = 0;
    function frame(t) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      if (target) {
        pts[0].x += (target.x - pts[0].x) * 0.5;
        pts[0].y += (target.y - pts[0].y) * 0.5;
        for (let i = 1; i < N; i++) {
          pts[i].x += (pts[i - 1].x - pts[i].x) * 0.38;
          pts[i].y += (pts[i - 1].y - pts[i].y) * 0.38 + 0.6; // a little gravity
        }
        const idle = t - lastMove > 1800;
        ctx.globalAlpha = idle ? Math.max(0, 1 - (t - lastMove - 1800) / 600) : 1;
        ctx.lineCap = "round";
        for (let i = 1; i < N; i++) {
          ctx.beginPath();
          ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
          ctx.lineTo(pts[i].x, pts[i].y);
          ctx.lineWidth = 7 * (1 - i / N) + 1.5;
          ctx.strokeStyle = i % 4 < 2 ? "#f0532b" : "#f6c1c6";
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      // Fast ribbon movement makes Dango's pupils go big.
      if (speed > 28) excitedUntil = t + 700;
      speed *= 0.85;
      const excited = t < excitedUntil;
      dangos.forEach((d) => d.classList.toggle("excited", excited));
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
