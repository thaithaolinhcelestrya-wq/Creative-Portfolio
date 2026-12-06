/* The Record Room.
   Left: albums stacked vertically — scroll / arrow keys to browse.
   Click an album → the glass record slides out of its sleeve, flies onto the turntable,
   the tonearm drops and it spins. Click the spinning record → a full-page sheet with the work. */
(function () {
  const S = window.SITE, L = window.LAYOUTS || {};
  const $ = (s) => document.querySelector(s);
  const crate = $("#crate"), deck = $("#deck"), flight = $("#flight"), pills = $("#pills");
  const pop = $("#pop"), popBody = $("#popBody"), panel = $("#panel");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
  const short = (t) => t.split(" — ")[0];
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- fit the fixed design canvas to the window ---------- */
  let K = 1;
  function fit() {
    K = Math.min(innerWidth / 1320, (innerHeight - 40) / 860);
    document.documentElement.style.setProperty("--k", K);
  }
  fit();

  /* ---------- records = every project ---------- */
  const GROUPS = [
    { key: "projects", label: "Projects & Design" },
    { key: "branding", label: "Branding" },
    { key: "lens", label: "Personal" }
  ];
  const all = [];
  Object.entries(S.districts).forEach(([dk, d]) => d.spots.forEach((sp) => all.push(Object.assign({ dk, dsub: d.sub }, sp))));

  const albums = all.map((r, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "album";
    b.setAttribute("aria-label", `${r.title}. Play this record`);
    b.innerHTML = `
      <img class="peek" src="assets/figma/disc.svg" alt="">
      <span class="cover${r.image ? "" : " blank"}">
        ${r.image ? `<img src="${esc(r.image)}" alt="" loading="lazy">` : ""}
        <span class="glass"></span>
        <span class="name script">${esc(short(r.title))}</span>
      </span>`;
    const ci = b.querySelector(".cover img");
    if (ci) ci.addEventListener("error", () => { ci.remove(); b.querySelector(".cover").classList.add("blank"); });
    b.addEventListener("click", () => choose(i));
    crate.appendChild(b);
    return b;
  });

  /* ---------- filter pills ---------- */
  let filter = null;
  let list = all.map((_, i) => i); // indices currently in the crate
  GROUPS.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pill";
    b.textContent = g.label;
    b.addEventListener("click", () => {
      filter = filter === g.key ? null : g.key;
      pills.querySelectorAll(".pill").forEach((x) => x.classList.toggle("on", x === b && filter));
      list = all.map((_, i) => i).filter((i) => !filter || all[i].dk === filter);
      target = pos = 0;
      layout();
    });
    pills.appendChild(b);
  });

  /* ---------- vertical stack ---------- */
  let pos = 0, target = 0, raf = 0;
  function layout() {
    albums.forEach((el, i) => {
      const k = list.indexOf(i);
      if (k < 0) { el.classList.add("gone"); el.tabIndex = -1; return; }
      el.classList.remove("gone");
      const d = k - pos, ad = Math.abs(d), sg = Math.sign(d);
      const y = d * 118 + sg * Math.min(ad, 1) * 64;
      const s = 1 - Math.min(ad, 3) * .17;
      const x = (k % 2 ? 18 : -14) * Math.min(ad, 1);
      const rot = (k % 3 - 1) * 4 * Math.min(ad, 1);
      el.style.transform = `translate(${x}px, ${y}px) scale(${s}) rotate(${rot}deg)`;
      el.style.zIndex = String(100 - Math.round(ad * 10));
      el.style.opacity = ad > 3.2 ? "0" : String(1 - Math.max(0, ad - 2) * .6);
      el.classList.toggle("center", ad < .5);
      el.tabIndex = ad < .5 ? 0 : -1;
    });
  }
  function tick() {
    pos += (target - pos) * (reduce ? 1 : .12);
    if (Math.abs(target - pos) < .002) pos = target;
    layout();
    raf = pos !== target ? requestAnimationFrame(tick) : 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const go = (k) => { target = Math.max(0, Math.min(list.length - 1, k)); kick(); };

  let acc = 0, snapT;
  addEventListener("wheel", (e) => {
    if (!pop.hidden) return;
    e.preventDefault();
    acc += e.deltaY;
    target = Math.max(0, Math.min(list.length - 1, target + e.deltaY / 420));
    kick();
    clearTimeout(snapT);
    snapT = setTimeout(() => { go(Math.round(target)); acc = 0; }, 140);
  }, { passive: false });

  /* ---------- choosing & playing ---------- */
  let current = null, busy = false, spinning = false;

  function choose(i) {
    if (busy) return;
    const k = list.indexOf(i);
    if (Math.round(target) !== k) { go(k); return; } // first click brings it to the front
    if (i === current) { openPop(i); return; }
    play(i);
  }

  async function eject() {
    if (current === null) return;
    deck.classList.remove("playing", "armed");
    await wait(520);
    flight.classList.add("lift");
    await wait(380);
    flight.classList.remove("lift");
    flight.style.opacity = "0";
    deck.classList.remove("loaded");
    albums[current].classList.remove("taken", "open");
    current = null;
  }

  async function play(i) {
    busy = true;
    await eject();
    const r = all[i], al = albums[i];
    current = i;
    $("#discTitle").textContent = short(r.title);
    $("#discLine").textContent = r.blurb;
    // 1. the sleeve opens, the record slides out
    al.classList.add("open");
    await wait(700);
    // 2. the record flies to the platter (FLIP; the panel is scaled by K)
    const src = al.querySelector(".peek").getBoundingClientRect();
    flight.style.transition = "none";
    flight.style.transform = "none";
    const dst = flight.getBoundingClientRect();
    const dx = (src.left + src.width / 2 - (dst.left + dst.width / 2)) / K;
    const dy = (src.top + src.height / 2 - (dst.top + dst.height / 2)) / K;
    flight.style.transform = `translate(${dx}px, ${dy}px) scale(${src.width / dst.width}) rotate(-140deg)`;
    flight.style.opacity = "1";
    al.classList.add("taken");
    void flight.offsetWidth;
    flight.style.transition = reduce ? "none" : "transform 1.05s cubic-bezier(.55, 0, .2, 1)";
    flight.style.transform = "none";
    await wait(1050);
    deck.classList.add("loaded");
    // 3. needle drop, spin
    deck.classList.add("armed");
    await wait(800);
    deck.classList.add("playing");
    spinning = true;
    busy = false;
  }

  flight.addEventListener("click", () => { if (current !== null && !busy) openPop(current); });

  $("#startstop").addEventListener("click", () => {
    if (current === null) { choose(list[Math.round(pos)]); return; }
    spinning = !spinning;
    deck.classList.toggle("playing", spinning);
    deck.classList.toggle("armed", spinning);
  });

  /* pitch slider: drag the knob to change the speed */
  const knob = $("#knob"), pitch = knob.parentElement;
  let dragging = false;
  function setPitch(clientY) {
    const r = pitch.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    knob.style.top = t * 100 + "%";
    deck.style.setProperty("--spin", (1.2 + t * 3.2).toFixed(2) + "s");
  }
  pitch.addEventListener("pointerdown", (e) => { dragging = true; pitch.setPointerCapture(e.pointerId); setPitch(e.clientY); });
  pitch.addEventListener("pointermove", (e) => { if (dragging) setPitch(e.clientY); });
  pitch.addEventListener("pointerup", () => { dragging = false; });

  /* ---------- the pop-up sheet ---------- */
  let refit = null;
  function openPop(i) {
    const r = all[i];
    const pages = L[r.id];
    popBody.innerHTML = `
      <header class="sheet-head">
        <p class="mono kick">${esc(r.dsub)} · ${esc(r.role)}${r.year ? " · " + esc(r.year) : ""}</p>
        <h2 id="popTitle" class="script">${esc(short(r.title))}</h2>
        <p class="line">${esc(r.blurb)}</p>
        ${r.facts && r.facts.length ? `<ul class="points">${r.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      </header>
      <div class="collage" id="collage"></div>`;
    pop.hidden = false;
    const host = $("#collage");
    if (pages && window.renderLayout) refit = window.renderLayout(pages, host);
    else {
      refit = null;
      host.classList.add("simple");
      host.innerHTML = (r.gallery || (r.image ? [r.image] : [])).map((g) => `<img src="${esc(g)}" alt="" loading="lazy">`).join("");
    }
    pop.scrollTop = 0;
    document.body.classList.add("popped");
    void pop.offsetWidth; pop.classList.add("in");
    $("#popClose").focus({ preventScroll: true });
  }
  async function closePop() {
    pop.classList.remove("in");
    document.body.classList.remove("popped");
    await wait(450);
    pop.hidden = true;
    popBody.innerHTML = "";
    refit = null;
    flight.focus({ preventScroll: true });
  }
  $("#popClose").addEventListener("click", closePop);
  pop.addEventListener("click", (e) => { if (e.target === pop) closePop(); });

  /* ---------- keys & resize ---------- */
  addEventListener("keydown", (e) => {
    if (!pop.hidden) { if (e.key === "Escape") closePop(); return; }
    const c = Math.round(target);
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(c + 1); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(c - 1); }
    if (e.key === "Enter" && document.activeElement === document.body) choose(list[c]);
    if (e.key === "Escape" && !busy && current !== null) { busy = true; eject().then(() => { busy = false; }); }
  });
  addEventListener("resize", () => { fit(); if (refit) refit(); });

  /* ---------- init ---------- */
  layout();
  const start = all.findIndex((r) => r.id === location.hash.slice(1));
  if (start >= 0) { target = pos = list.indexOf(start); layout(); setTimeout(() => play(start), 600); }
})();
