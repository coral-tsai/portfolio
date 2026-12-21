(function () {
  const { say, react } = window.Site;

  /* ---------- Chapter nav: Dango follows along ---------- */
  const links = [...document.querySelectorAll(".toc a")];
  const chapters = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const tocCat = document.querySelector(".toc-cat");

  function setActive(id) {
    links.forEach((a) => {
      const on = a.getAttribute("href") === `#${id}`;
      if (on) {
        a.setAttribute("aria-current", "true");
        if (tocCat) {
          const y = a.offsetTop + a.offsetHeight / 2 - tocCat.offsetHeight * 0.62;
          tocCat.style.transform = `translateY(${y}px)`;
        }
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  if (chapters.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    chapters.forEach((c) => io.observe(c));
    setActive(chapters[0].id);
    window.addEventListener("resize", () => {
      const current = links.find((a) => a.hasAttribute("aria-current"));
      if (current) setActive(current.getAttribute("href").slice(1));
    });
  }

  /* ---------- Next stop: Neko spots the next snack ---------- */
  const next = document.querySelector(".p-next");
  if (next) {
    const bubble = next.querySelector(".bubble");
    const line = bubble.dataset.line;
    const neko = next.querySelector(".cat");
    new IntersectionObserver(
      ([e], obs) => {
        if (!e.isIntersecting) return;
        say(bubble, line);
        react(neko, "nom", 1000);
        obs.disconnect();
      },
      { threshold: 0.5 }
    ).observe(next);
  }
})();
