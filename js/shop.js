/* About page: a walk down a bookshop aisle.
   Vertical scroll moves the camera sideways along the shelves.
   The back shelf (sharp, sunlit) moves at 1x, the front shelf (dark, blurred)
   at ~1.9x, the glowing wall at 0.35x — that difference is what makes it feel deep.
   The camera pauses at each featured book; the book comes off the shelf and opens. */
(function () {
  const S = window.SITE, chapters = S.chapters;
  const $ = (s) => document.querySelector(s);
  const stage = $("#stage"), wall = $("#wall"), back = $("#back"), front = $("#front");
  const track = $("#track"), tome = $("#tome"), intro = $("#intro"), index = $("#index"), counter = $("#counter");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SPEED = { wall: .35, back: 1, front: 1.9 };
  const DWELL = .5;                      // share of each scroll segment the camera rests at a book
  const BACK_COLORS = ["#2E3B1E", "#254327", "#1E2A17", "#3B2A1C", "#2A1D14", "#4A3A24", "#5E6B2E", "#6E7A35", "#4B2E36", "#6B4A52", "#1F3326", "#3A4A2A", "#56442C", "#202818"];
  const FRONT_COLORS = ["#1a1410", "#14110c", "#1e1a12", "#151c12", "#221a14", "#18140f", "#121810"];
  const COVER = { butter: "#3E4A1E", green: "#254327", tiffany: "#2E3B1E", brown: "#3B2A1C", cream: "#4B2E36" };
  const INK = { butter: "#DFED9D", green: "#C6D966", tiffany: "#FFE2EE", brown: "#DFED9D", cream: "#FFE2EE" };

  let vw, vh, spacing, segLen, stops = [], feats = [];

  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  function div(cls, css, parent) {
    const d = document.createElement("div");
    d.className = cls; d.style.cssText = css; parent.appendChild(d); return d;
  }

  function book(parent, x, base, w, h, color, rand, opts) {
    opts = opts || {};
    const b = div("bk b" + (1 + ((rand() * 4) | 0)), `left:${x}px;top:${base - h}px;width:${w}px;height:${h}px;background-color:${color};`, parent);
    if (opts.lean) b.style.transform = `rotate(${opts.lean}deg)`;
    return b;
  }

  function decor(parent, x, base, rand, colors, rowH) {
    if (rand() < .5) { // stack of books lying flat
      let y = base;
      for (let i = 0; i < 3 + ((rand() * 3) | 0); i++) {
        const h = rowH * (.06 + rand() * .03), w = 60 + rand() * 30;
        div("bk flat b4", `left:${x + rand() * 8}px;top:${y - h}px;width:${w}px;height:${h}px;background-color:${colors[(rand() * colors.length) | 0]};`, parent);
        y -= h;
      }
      return 100;
    }
    // little potted plant
    const s = rowH * .55;
    const p = div("plant", `left:${x}px;top:${base - s}px;width:${s * .7}px;height:${s}px;`, parent);
    for (let i = 0; i < 4; i++) {
      const i2 = document.createElement("i");
      const r = s * (.28 + rand() * .12);
      i2.style.cssText = `width:${r}px;height:${r * 1.3}px;left:${s * .35 - r / 2 + (rand() - .5) * s * .3}px;top:${rand() * s * .3}px;background:${i % 2 ? "#4E7B50" : "#2F5D43"}`;
      p.appendChild(i2);
    }
    p.appendChild(document.createElement("b"));
    return s * .7 + 20;
  }

  function fillRow(parent, from, to, base, minH, maxH, colors, rand, avoid, rowH, decorRate) {
    let x = from;
    while (x < to) {
      const hit = avoid && avoid.find((a) => x + 48 > a[0] && x < a[1]);
      if (hit) { x = hit[1]; continue; }
      const r = rand();
      if (r < .03) { x += 30 + rand() * 50; continue; }
      if (r < .03 + (decorRate || 0)) { x += decor(parent, x, base, rand, colors, rowH); continue; }
      const w = (rowH * (.1 + rand() * .08)) | 0;
      const h = minH + rand() * (maxH - minH);
      const lean = rand() < .05 ? (rand() < .5 ? -1 : 1) * (7 + rand() * 9) : 0;
      book(parent, x, base, w, h, colors[(rand() * colors.length) | 0], rand, { lean });
      x += w + (lean ? 16 : 3 + rand() * 6) + (rand() < .14 ? 40 + rand() * 60 : 0);
    }
  }

  function build() {
    vw = innerWidth; vh = innerHeight;
    spacing = Math.max(820, vw * 1.05);
    stops = [0];
    chapters.forEach((c, i) => stops.push(spacing * (i + 1)));
    const travel = stops[stops.length - 1];
    segLen = Math.max(760, vh * 1.05);
    track.style.height = (segLen * (stops.length - 1) + segLen * .7 + vh) + "px";

    wall.innerHTML = ""; back.innerHTML = ""; front.innerHTML = "";
    wall.style.width = (travel * SPEED.wall + vw + 200) + "px";
    back.style.width = (travel + vw + 400) + "px";
    front.style.width = (travel * SPEED.front + vw + 600) + "px";

    // --- wall: light rays & glowing orbs
    const rw = rng(3);
    for (let x = -200; x < travel * SPEED.wall + vw; x += vw * .45) {
      div("ray", `left:${x + rw() * 200}px;opacity:${.5 + rw() * .5}`, wall);
    }
    for (let x = 0; x < travel * SPEED.wall + vw; x += vw * .6) {
      const s = vh * (.5 + rw() * .4);
      div("orb", `left:${x + rw() * 300}px;top:${-s * .3}px;width:${s}px;height:${s}px`, wall);
    }

    // --- back shelf
    const rb = rng(21);
    const rowH = vh * .34;
    const rows = [.42, .8].map((p) => p * vh);
    const bw = travel + vw + 400;
    feats = [];
    const featW = Math.max(60, vh * .085), featH = rowH * .9;
    const avoid = chapters.map((c, i) => {
      const fx = stops[i + 1] + vw / 2 - featW / 2;
      return [fx - 14, fx + featW + 14, fx];
    });
    // uprights between chapters (so the aisle reads as separate bookcases)
    for (let i = 0; i < stops.length; i++) {
      div("upright", `left:${stops[i] + vw / 2 + spacing / 2 - 14}px`, back);
    }
    div("upright", `left:${vw * .02}px`, back);
    rows.forEach((base, ri) => {
      div("plank", `top:${base}px`, back);
      fillRow(back, -40, bw, base, rowH * .62, rowH * .9, BACK_COLORS, rb, ri === 0 ? avoid : null, rowH, .03);
    });
    chapters.forEach((c, i) => {
      const fx = avoid[i][2];
      const f = div("feat c-" + c.color, `left:${fx}px;top:${rows[0] - featH}px;width:${featW}px;height:${featH}px;background:${COVER[c.color]};color:${INK[c.color]}`, back);
      const sp = document.createElement("span"); sp.textContent = c.spine; f.appendChild(sp);
      feats.push(f);
    });

    // --- front shelf (top & bottom framing + big uprights that sweep past between books)
    const rf = rng(99);
    const fw = travel * SPEED.front + vw + 600;
    div("plank", `top:${vh * .2}px`, front);
    fillRow(front, -60, fw, vh * .2, vh * .14, vh * .3, FRONT_COLORS, rf, null, vh * .3, 0);
    div("plank", `top:${vh * .9}px;height:12vh`, front);
    fillRow(front, -60, fw, vh * .9, vh * .1, vh * .2, FRONT_COLORS, rf, null, vh * .22, 0);
    for (let i = 0; i < stops.length; i++) {
      const mid = (stops[i] + spacing / 2) * SPEED.front + vw / 2;
      div("upright", `left:${mid}px`, front);
    }
  }

  /* ---------- camera ---------- */
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function cameraAt(y) {
    const t = Math.max(0, y) / segLen;
    const i = Math.floor(t), f = t - i;
    if (i >= stops.length - 1) return { cam: stops[stops.length - 1], stop: stops.length - 1 };
    if (f < DWELL) return { cam: stops[i], stop: i };
    const m = ease((f - DWELL) / (1 - DWELL));
    return { cam: stops[i] + (stops[i + 1] - stops[i]) * m, stop: -1 };
  }
  const scrollFor = (stop) => stop * segLen + segLen * DWELL * .4;

  /* ---------- the book ---------- */
  const coverEl = tome.querySelector("[data-cover]"), leftEl = tome.querySelector("[data-left]"), rightEl = tome.querySelector("[data-right]");
  const folioL = tome.querySelector("[data-folio-l]"), folioR = tome.querySelector("[data-folio-r]");

  function fillBook(k) {
    const c = chapters[k];
    coverEl.innerHTML = `
      <div class="c-n">Vol. ${String(k + 1).padStart(2, "0")} · ${c.spine}</div>
      <h2 class="c-t">${c.cover}</h2>
      <div class="c-m"><span>${S.name}<br>${S.alias} press</span><span class="seal">TL</span></div>`;
    const snap = c.photo
      ? `<figure class="snap"><img src="${c.photo}" alt="${S.name}"></figure>`
      : `<figure class="snap empty"><span>photo<br>coming soon</span></figure>`;
    leftEl.innerHTML = snap + c.left;
    rightEl.innerHTML = `<div class="mobile-left">${c.left}</div>${c.right}`;
    folioL.textContent = String(k * 2 + 1).padStart(3, "0");
    folioR.textContent = String(k * 2 + 2).padStart(3, "0");
    hydrate(tome);
  }

  function hydrate(root) {
    root.querySelectorAll("[data-tools]").forEach((t) => {
      t.innerHTML = (S.tools || []).map((x) => `<span>${x}</span>`).join("");
      if (S.tools && S.tools.length) t.insertAdjacentHTML("beforebegin", "<h3>Tools</h3>");
    });
    root.querySelectorAll("[data-tiktok]").forEach((t) => {
      const tk = S.socials.find((s) => s.label === "TikTok");
      if (!tk || root !== tome) return;
      const u = tk.handle.replace("@", "");
      t.innerHTML = `<blockquote class="tiktok-embed" cite="${tk.url}" data-unique-id="${u}" data-embed-type="creator" style="max-width:780px;min-width:288px;margin:0"><section><a target="_blank" rel="noopener" href="${tk.url}">${tk.handle} on TikTok</a></section></blockquote>`;
      const old = document.getElementById("tiktok-js"); if (old) old.remove();
      const s = document.createElement("script"); s.id = "tiktok-js"; s.async = true; s.src = "https://www.tiktok.com/embed.js";
      document.body.appendChild(s);
    });
    root.querySelectorAll("[data-contact]").forEach((t) => {
      t.innerHTML = `<a href="mailto:${S.email}"><small>Email</small><span>${S.email}</span></a>` +
        S.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener"><small>${s.label}</small><span>${s.handle}</span></a>`).join("");
    });
  }

  let openK = -1, token = 0;
  const T_OPEN = reduce ? 0 : 280, T_CLOSE = reduce ? 0 : 520, T_HIDE = reduce ? 0 : 260;
  // Only the first book opens by itself; the others wait for a click.
  const pick = $("#pick"), pickName = $("#pickName");
  let wanted = -1, atBook = -1;
  function openBook(k) { wanted = k; update(); }
  pick.addEventListener("click", () => { if (atBook !== -1) openBook(atBook); });
  stage.addEventListener("click", () => { if (atBook !== -1 && openK === -1) openBook(atBook); });

  function setBook(k) {
    if (k === openK) return;
    const t = ++token;
    const wasOpen = openK !== -1;
    openK = k;
    feats.forEach((f, i) => f.classList.toggle("out", i === k));
    stage.classList.toggle("reading", k !== -1);
    [...index.querySelectorAll("button")].forEach((b, i) => b.setAttribute("aria-current", i === k ? "true" : "false"));
    counter.textContent = k === -1 ? "The Bookshop · About" : `Vol. ${String(k + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")} · ${chapters[k].spine}`;

    const show = () => {
      if (t !== token || k === -1) return;
      fillBook(k);
      tome.className = "tome c-" + chapters[k].color;
      void tome.offsetWidth;
      tome.classList.add("show");
      setTimeout(() => { if (t === token) tome.classList.add("open"); }, T_OPEN);
    };
    if (wasOpen) {
      tome.classList.remove("open");
      setTimeout(() => {
        if (t !== token) return;
        tome.classList.remove("show");
        setTimeout(show, T_HIDE);
      }, T_CLOSE);
    } else show();
  }

  /* ---------- scroll loop ---------- */
  let jumpTarget = null, jumpTimer = 0, ticking = false, cam = 0, lastT = 0, resizing = false;

  function update() {
    ticking = false;
    const y = scrollY;
    if (!resizing) lastT = y / segLen;
    if (jumpTarget !== null && Math.abs(y - jumpTarget) < 4) { jumpTarget = null; clearTimeout(jumpTimer); }
    const r = cameraAt(y);
    cam = r.cam;
    wall.style.transform = `translate3d(${-cam * SPEED.wall}px,0,0)`;
    back.style.transform = `translate3d(${-cam}px,0,0)`;
    front.style.transform = `translate3d(${-cam * SPEED.front}px,0,0)`;
    intro.style.opacity = Math.max(0, 1 - y / (segLen * .35));
    intro.style.transform = `translate(-50%, calc(-50% - ${Math.min(y, segLen) * .08}px))`;

    // glow the book you're approaching
    const near = Math.round(cam / spacing) - 1;
    feats.forEach((f, i) => f.classList.toggle("near", i === near && r.stop === -1));

    atBook = jumpTarget !== null ? -1 : (r.stop >= 1 ? r.stop - 1 : -1);
    if (atBook !== wanted && atBook !== -1 && wanted !== -1 && wanted !== atBook) wanted = -1;
    if (atBook === -1 && jumpTarget === null) wanted = -1;
    const k = atBook !== -1 && (atBook === 0 || wanted === atBook) ? atBook : -1;
    feats.forEach((f, i) => f.classList.toggle("ready", i === atBook && k === -1));
    stage.classList.toggle("picking", atBook !== -1 && k === -1);
    pick.hidden = !(atBook !== -1 && k === -1);
    if (!pick.hidden) pickName.textContent = chapters[atBook].spine;
    setBook(k);
  }
  const onScroll = () => update();

  function jumpTo(stop) {
    const top = scrollFor(stop);
    jumpTarget = top;
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(() => { jumpTarget = null; onScroll(); }, 2200);
    scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    onScroll();
  }

  /* ---------- dust in the light ---------- */
  const cv = $("#dust"), ctx = cv.getContext("2d");
  let motes = [];
  function sizeDust() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = rng(5);
    motes = Array.from({ length: Math.round(innerWidth / 18) }, () => ({
      x: r() * innerWidth * 1.4, y: r() * innerHeight, s: .6 + r() * 2, v: .05 + r() * .18, p: r() * 6.28, z: .4 + r() * 1.2
    }));
  }
  function drawDust(time) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const W = innerWidth * 1.4;
    for (const m of motes) {
      m.y -= m.v; if (m.y < -10) m.y = innerHeight + 10;
      const x = ((m.x - cam * m.z * .9 + Math.sin(time / 2400 + m.p) * 12) % W + W) % W - innerWidth * .2;
      const a = .35 + .35 * Math.sin(time / 900 + m.p);
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 240, 196, ${a})`;
      ctx.arc(x, m.y, m.s, 0, 6.28);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(drawDust);
  }

  /* ---------- index + plain text ---------- */
  chapters.forEach((c, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" aria-current="false">${String(i + 1).padStart(2, "0")} ${c.spine}</button>`;
    li.firstChild.addEventListener("click", () => { wanted = i; jumpTo(i + 1); });
    index.appendChild(li);
  });
  const plain = $("#plain");
  plain.innerHTML = chapters.map((c) => `<article><h2>${c.cover}</h2>${c.left}${c.right}</article>`).join("");
  hydrate(plain);

  /* ---------- init ---------- */
  // Rebuild on real size changes only (not the mobile address bar sliding),
  // and keep the reader on the same book.
  let resizeT, lastW = innerWidth, lastH = innerHeight;
  function init() {
    resizing = false;
    if (Math.abs(innerWidth - lastW) < 2 && Math.abs(innerHeight - lastH) < 140) { onScroll(); return; }
    lastW = innerWidth; lastH = innerHeight;
    build();
    sizeDust();
    scrollTo(0, lastT * segLen);
    onScroll();
  }
  build(); sizeDust();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { resizing = true; clearTimeout(resizeT); resizeT = setTimeout(init, 200); });

  // Arrow keys hop book to book
  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input,textarea")) return;
    const cur = Math.round(scrollY / segLen);
    if (e.key === "Enter" && atBook !== -1 && openK === -1) { e.preventDefault(); openBook(atBook); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); jumpTo(Math.min(stops.length - 1, cur + 1)); }
    if (e.key === "ArrowLeft") { e.preventDefault(); jumpTo(Math.max(0, cur - 1)); }
  });

  const hash = location.hash.slice(1);
  const hk = chapters.findIndex((c) => c.id === hash);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const place = () => { scrollTo(0, hk >= 0 ? scrollFor(hk + 1) : 0); update(); };
  place();
  // Browsers may restore/adjust scroll after load; re-assert the starting book once.
  let userMoved = false;
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((ev) => addEventListener(ev, () => { userMoved = true; }, { once: true, passive: true }));
  addEventListener("load", () => setTimeout(() => { if (!userMoved) place(); }, 60));
  requestAnimationFrame(drawDust);
})();
