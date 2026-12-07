// little pixel cat, bottom-right corner
(() => {
  const C = { k: "#2a2118", w: "#fffaf0", o: "#e8762c", p: "#f2a7a0" };
  const body = [
    ".k......k.",
    ".kk....kk.",
    ".kpkkkkpk.",
    "kooowwoook",
    "koowwwwook",
    "kw.wwww.wk",
    "kwwwppwwwk",
    ".kwwwwwwk.",
    ".kowwwwok.",
    "koowwwwook",
    "kowwwwwwok",
    "kowwwwwwok",
    "kwwkwwkwwk",
    ".kkkkkkkk.",
  ];
  const tail = { 8: "...kk", 9: "..kok", 10: "..kok", 11: ".kok.", 12: "ook..", 13: "kk..." };
  const rects = (rows, dx = 0) => Object.entries(rows).map(([y, row]) =>
    [...row].map((c, x) => C[c] ? `<rect x="${x + dx}" y="${y}" width="1" height="1" fill="${C[c]}"/>` : "").join("")).join("");

  const el = document.createElement("button");
  el.className = "cat";
  el.type = "button";
  el.setAttribute("aria-label", "Pet the cat");
  el.innerHTML = `<span class="cat-say" aria-live="polite"></span>
<svg viewBox="0 0 16 14" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
  <g class="cat-tail">${rects(tail, 9)}</g>
  <g class="cat-body">${rects(body)}
    <g class="cat-eyes"><rect x="2" y="5" width="1" height="1" fill="${C.k}"/><rect x="7" y="5" width="1" height="1" fill="${C.k}"/></g>
  </g>
</svg>`;
  (document.querySelector(".frame") || document.body).appendChild(el);

  const say = el.querySelector(".cat-say"), eyes = el.querySelector(".cat-eyes");
  const lines = ["meow", "mrrp?", "purr~", "mew!", "<3", "feed me", "nya"];
  let sayT, pets = 0, idleT;

  const talk = (txt, ms = 1400) => {
    say.textContent = txt; el.classList.add("talking");
    clearTimeout(sayT); sayT = setTimeout(() => el.classList.remove("talking"), ms);
  };
  const sleep = () => { el.classList.add("asleep"); say.textContent = "z z z"; el.classList.add("talking"); };
  const poke = () => {
    clearTimeout(idleT); idleT = setTimeout(sleep, 25000);
    if (el.classList.contains("asleep")) { el.classList.remove("asleep"); talk("...?!"); return true; }
  };

  el.addEventListener("click", () => {
    if (poke()) return;
    pets++;
    el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
    talk(pets % 7 === 0 ? "ok that's enough" : lines[Math.floor(Math.random() * lines.length)]);
  });

  // eyes follow the cursor
  addEventListener("pointermove", e => {
    poke();
    if (el.classList.contains("asleep")) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width * .3), dy = e.clientY - (r.top + r.height * .4);
    const d = Math.hypot(dx, dy) || 1;
    eyes.style.transform = `translate(${(dx / d * .5).toFixed(2)}px, ${(dy / d * .4).toFixed(2)}px)`;
  }, { passive: true });

  // blink now and then
  (function blink() {
    setTimeout(() => {
      if (!el.classList.contains("asleep")) { el.classList.add("blink"); setTimeout(() => el.classList.remove("blink"), 140); }
      blink();
    }, 2500 + Math.random() * 4000);
  })();

  poke();
})();
