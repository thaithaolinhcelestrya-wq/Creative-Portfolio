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
    // fill the screen almost to the edges; on wide screens the panel stretches sideways
    const m = 14;
    K = Math.min((innerWidth - 2 * m) / 1200, (innerHeight - 2 * m) / 740);
    const fw = Math.max(1200, Math.min(1500, (innerWidth - 2 * m) / K));
    document.documentElement.style.setProperty("--fw", fw + "px");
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

  /* every record gets its own disc style, in the Figma palette */
  const DISC = {
    "du-huy": "v-glass bloom", "ngo": "v-swirl", "ngan-ban": "v-lime", "aluisio": "v-pink bloom",
    "ceibonk": "v-marble bloom", "personal": "v-split", "tiktok": "v-tiktok"
  };
  const VARIANTS = ["v-glass", "v-swirl", "v-lime", "v-split", "v-forest", "v-marble", "v-rings", "v-pink"];
  const variantOf = (i) => DISC[all[i].id] || VARIANTS[i % VARIANTS.length];
  const nameOf = (r) => (r.tiktok ? "TikTok" : short(r.title));
  // inside of a disc: tiny embossed flowers, or the TikTok avatar as the centre label
  const discInner = (v, r) => (v.includes("bloom") ? `<i class="flowers"></i>` : "") +
    (v.includes("v-tiktok") && r && r.image ? `<i class="label" style="background-image:url('${r.image}')"></i>` : "");

  /* free jazz — Kevin MacLeod (incompetech.com), CC BY 4.0 */
  const MUSIC = {
    "du-huy": ["Bossa Antigua"], "ngo": ["Night on the Docks – Sax"], "ngan-ban": ["Cool Vibes"], "aluisio": ["Smooth Lovin"],
    "ceibonk": ["Backbay Lounge"], "personal": ["Vibing Over Venus"], "tiktok": ["Airport Lounge"]
  };
  const audio = new Audio();
  audio.loop = true; audio.preload = "none"; audio.volume = .55;
  let rate = 1;
  function playMusic(r) {
    const m = MUSIC[r.id];
    const credit = $("#credit");
    if (!m) { audio.pause(); credit.textContent = ""; return; }
    audio.src = `assets/music/${r.id}.mp3`;
    audio.playbackRate = rate;
    audio.play().catch(() => {});
    credit.innerHTML = `♪ “${esc(m[0])}” — Kevin MacLeod · incompetech.com · CC BY 4.0`;
  }

  /* loose records lying around the turntable (some behind the glass, some in front) */
  const STRAYS = [
    // [layer, left, top, size, tiltX, rotZ, variant, float-delay]
    ["back", -150, -70, 260, 58, -18, "v-pink bloom", 0],
    ["back", 1010, -110, 300, 62, 24, "v-lime", 1.2],
    ["back", 1120, 420, 280, 50, -30, "v-lime bloom", 2.1],
    ["back", -120, 520, 240, 64, 12, "v-rings", .6],
    ["back", 560, 650, 220, 66, 40, "v-forest", 1.7],
    ["front", 1150, -50, 150, 48, -14, "v-split", .9],
    ["front", 1160, 610, 170, 58, 22, "v-marble bloom", 2.6],
    ["front", 380, -60, 120, 52, 30, "v-glass", 1.4]
  ];
  STRAYS.forEach(([layer, x, y, s, tx, rz, v, d]) => {
    const w = document.createElement("span");
    w.className = "stray";
    // right-hand records stay pinned to the right edge when the panel widens
    w.style.cssText = `${x > 600 ? `right:${1200 - x - s}px` : `left:${x}px`};top:${y}px;width:${s}px;height:${s}px;--tx:${tx}deg;--rz:${rz}deg;animation-delay:-${d}s`;
    w.innerHTML = `<span class="vinyl ${v}">${discInner(v)}</span>`;
    $(layer === "back" ? "#straysBack" : "#straysFront").appendChild(w);
  });

  const albums = all.map((r, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "album";
    b.setAttribute("aria-label", `${r.title}. Play this record`);
    b.innerHTML = `
      <span class="peek vinyl ${variantOf(i)}">${discInner(variantOf(i), r)}</span>
      <span class="cover${r.image ? "" : " blank"}">
        ${r.image ? `<img src="${esc(r.image)}" alt="" loading="lazy">` : ""}
        <span class="glass"></span>
        <span class="name script">${esc(nameOf(r))}</span>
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
      const y = d * 100 + sg * Math.min(ad, 1) * 56;
      const s = 1 - Math.min(ad, 3) * .17;
      const x = (k % 2 ? 18 : -14) * Math.min(ad, 1);
      const rot = (k % 3 - 1) * 4 * Math.min(ad, 1);
      el.style.transform = `translate(${x}px, ${y}px) scale(${s}) rotate(${rot}deg)`;
      el.style.zIndex = String(100 - Math.round(ad * 10));
      el.style.opacity = ad > 2.6 ? "0" : String(1 - Math.max(0, ad - 1.6) * .9);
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
    deck.classList.remove("playing", "armed", "ready");
    audio.pause(); spinning = false; $("#startstop").setAttribute("aria-pressed", "false");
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
    $("#discTitle").textContent = nameOf(r);
    $("#discLine").textContent = r.blurb;
    $("#spin").className = "spin vinyl " + variantOf(i);
    $("#spin").innerHTML = discInner(variantOf(i), r);
    deck.dataset.v = variantOf(i);
    // 1. the record slides all the way out of its sleeve (still behind nothing but air)
    al.classList.add("open");
    await wait(950);
    // 2. the record flies to the platter (FLIP; the panel is scaled by K)
    const src = al.querySelector(".peek").getBoundingClientRect();
    flight.style.transition = "none";
    flight.style.transform = "none";
    const dst = flight.getBoundingClientRect();
    const dx = (src.left + src.width / 2 - (dst.left + dst.width / 2)) / K;
    const dy = (src.top + src.height / 2 - (dst.top + dst.height / 2)) / K;
    flight.style.transform = `translate(${dx}px, ${dy}px) scale(${src.width / dst.width})`;
    flight.style.opacity = "1";
    al.classList.add("taken");
    void flight.offsetWidth;
    // 2. …and travels straight onto the platter
    flight.style.transition = reduce ? "none" : "transform 1.1s cubic-bezier(.45, 0, .2, 1)";
    flight.style.transform = "none";
    await wait(1100);
    deck.classList.add("loaded");
    // 3. needle drop, spin
    deck.classList.add("armed");
    await wait(800);
    deck.classList.add("playing", "ready");
    playMusic(r);
    spinning = true; ss.setAttribute("aria-pressed", "true");
    busy = false;
  }

  flight.addEventListener("click", () => { if (current !== null && !busy) openPop(current); });
  $("#openCta").addEventListener("click", () => { if (current !== null && !busy) openPop(current); });

  // start · stop: starts or stops the music (and the spin). With no record on, it plays the one in front.
  const ss = $("#startstop");
  function setSpin(on) {
    spinning = on;
    if (on) { audio.playbackRate = rate; audio.play().catch(() => {}); } else audio.pause();
    deck.classList.toggle("playing", on);
    deck.classList.toggle("armed", on);
    ss.setAttribute("aria-pressed", on ? "true" : "false");
  }
  ss.addEventListener("click", () => {
    if (busy) return;
    if (current === null) { const k = Math.max(0, Math.min(list.length - 1, Math.round(target))); play(list[k]); return; }
    setSpin(audio.paused);
  });

  /* pitch slider: drag the knob to change the speed */
  const knob = $("#knob"), pitch = knob.parentElement;
  let dragging = false;
  function setPitch(clientY) {
    const r = pitch.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    knob.style.top = t * 100 + "%";
    deck.style.setProperty("--spin", (1.2 + t * 3.2).toFixed(2) + "s");
    rate = 1.12 - t * .24; audio.playbackRate = rate;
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
        <h2 id="popTitle" class="script">${esc(r.tiktok ? r.title : short(r.title))}</h2>
        <p class="line">${esc(r.blurb)}</p>
        ${r.facts && r.facts.length ? `<ul class="points">${r.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      </header>
      <div class="collage" id="collage"></div>`;
    pop.hidden = false;
    const host = $("#collage");
    if (r.tiktok) { refit = null; host.innerHTML = tiktokPage(r); }
    else if (pages && window.renderLayout) refit = window.renderLayout(pages, host, (window.TEXTS || {})[r.id]);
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
  /* TikTok record: profile card + most-viewed videos, each linking to TikTok */
  function tiktokPage(r) {
    const t = r.tiktok;
    return `
      <a class="tt-card" href="${esc(t.url)}" target="_blank" rel="noopener">
        <img class="tt-av" src="${esc(r.image)}" alt="">
        <span class="tt-who"><b>${esc(t.handle)}</b><span>${esc(r.title)}</span></span>
        <span class="tt-stats">${t.stats.map(([n, l]) => `<span><b>${esc(n)}</b>${esc(l)}</span>`).join("")}</span>
        <span class="tt-bio">${esc(t.bio)}</span>
        <span class="tt-go mono">Open on TikTok ↗</span>
      </a>
      <div class="tt-grid">${t.posts.map(([path, img, views]) => `
        <a class="tt-post" href="${esc(t.url)}/${esc(path)}" target="_blank" rel="noopener" aria-label="Watch on TikTok">
          ${img ? `<img src="assets/tiktok/${esc(img)}" alt="" loading="lazy">` : `<span class="tt-blank"></span>`}
          <span class="tt-views mono">▶ ${esc(views)}</span>
        </a>`).join("")}</div>`;
  }

  /* zoom an image from the sheet */
  let zoomEl = null;
  function openZoom(src) {
    zoomEl = document.createElement("div");
    zoomEl.className = "zoom";
    zoomEl.setAttribute("role", "dialog");
    zoomEl.setAttribute("aria-label", "Zoomed image");
    zoomEl.innerHTML = `<figure><img src="${esc(src)}" alt=""><button type="button" class="zx" aria-label="Close zoom">×</button></figure>`;
    document.body.appendChild(zoomEl);
    void zoomEl.offsetWidth; zoomEl.classList.add("in");
    zoomEl.addEventListener("click", (e) => { if (e.target === zoomEl || e.target.closest(".zx") || e.target.tagName === "IMG") closeZoom(); });
    zoomEl.querySelector(".zx").focus({ preventScroll: true });
  }
  function closeZoom() {
    if (!zoomEl) return;
    const z = zoomEl; zoomEl = null;
    z.classList.remove("in");
    setTimeout(() => z.remove(), 300);
  }
  popBody.addEventListener("click", (e) => {
    const it = e.target.closest(".collage-item, .collage.simple img");
    if (!it) return;
    const img = it.tagName === "IMG" ? it : it.querySelector("img");
    if (img) openZoom(img.getAttribute("src"));
  });

  $("#popClose").addEventListener("click", closePop);
  pop.addEventListener("click", (e) => { if (e.target === pop) closePop(); });

  /* ---------- keys & resize ---------- */
  addEventListener("keydown", (e) => {
    if (zoomEl) { if (e.key === "Escape") closeZoom(); return; }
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
