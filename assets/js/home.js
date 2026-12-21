(function () {
  const { say, react, reduceMotion } = window.Site;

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

})();
