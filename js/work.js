/* Work districts: a small map per area of work; each building opens a project card. */
(function () {
  const S = Scene, C = S.C, el = S.el;
  const SITE = window.SITE;
  const keys = Object.keys(SITE.districts);
  const key = new URLSearchParams(location.search).get("d");
  const dk = keys.includes(key) ? key : keys[0];
  const D = SITE.districts[dk];

  const svg = document.getElementById("map");
  const wrap = document.getElementById("mapWrap");
  const panel = document.getElementById("panel");
  const tip = document.getElementById("tip");
  const W = 1600, H = 1000;
  const rand = S.rng(dk.length * 97 + 13);

  document.title = `${D.name} — ${D.sub} · Thái Thảo Linh`;
  document.getElementById("dSheet").textContent = `Sheet ${D.n} · House ${D.n}`;
  document.getElementById("dName").textContent = D.name;
  document.getElementById("dSub").textContent = D.sub;

  /* ---------- scene ---------- */
  S.defs(svg);
  S.ground(svg, W, H, D.ground);
  const lawns = el("g", { filter: "url(#paint)" }, svg);
  S.lawn(lawns, 30, 40, 1120, 400, C.lawn);
  S.lawn(lawns, 40, 600, 1120, 370, C.lawnDeep);
  S.lawn(lawns, 1220, 40, 360, 920, C.lawn);
  for (let i = 0; i < 12; i++) el("ellipse", { cx: rand() * W, cy: rand() * H, rx: 40 + rand() * 90, ry: 20 + rand() * 40, fill: C.butterLight, opacity: .35 }, lawns);

  const roadMain = "M -60 530 C 300 480, 620 590, 900 520 S 1300 470, 1660 540";
  const roadSide = "M 1180 -60 C 1150 200, 1230 380, 1180 510 S 1120 820, 1190 1060";
  const roads = el("g", { filter: "url(#paint)" }, svg);
  S.road(roads, roadSide, 70);
  S.road(roads, roadMain, 86);

  if (dk === "lens") S.pond(svg, 1420, 260, 120, 70);
  else S.pond(svg, 1420, 800, 100, 58);

  const slots = [[270, 290], [660, 250], [300, 720], [680, 760], [1000, 310], [1000, 730]];
  const spots = D.spots.slice(0, slots.length);

  // trees, kept clear of buildings and roads
  const trees = el("g", null, svg);
  const deco = el("g", null, svg);
  let placed = 0, tries = 0;
  while (placed < 26 && tries < 600) {
    tries++;
    const x = rand() * W, y = rand() * H, r = 24 + rand() * 26;
    if (Math.abs(y - 525) < 95) continue;
    if (Math.abs(x - 1180) < 90) continue;
    if (spots.some((_, i) => Math.abs(x - slots[i][0]) < 190 && Math.abs(y - slots[i][1] - 20) < 150)) continue;
    if (dk === "lens" ? Math.hypot(x - 1420, y - 260) < 170 : Math.hypot(x - 1420, y - 800) < 150) continue;
    S.tree(trees, x, y, r, rand); placed++;
  }
  for (let i = 0; i < 6; i++) S.flowers(deco, rand() * 1400, rand() * 900, 200, 80, 18, rand);

  const style = {
    projects: { roof: "#5FBDB3", roofLight: C.tiffany, wall: C.butterLight, extra: S.extras.studio },
    branding: { roof: C.greenMid, roofLight: C.greenLight, extra: S.extras.market },
    lens: { roof: C.green, roofLight: C.greenMid, extra: S.extras.lens, chimney: false }
  }[dk];
  const altRoofs = [[C.brown, C.cocoa], [style.roof, style.roofLight], [C.cocoa, C.tan]];

  const houses = el("g", null, svg);
  const nodes = spots.map((sp, i) => {
    const [x, y] = slots[i];
    const [roof, roofLight] = i % 2 ? altRoofs[(i >> 1) % 3] : [style.roof, style.roofLight];
    const g = S.house(houses, Object.assign({}, style, {
      id: sp.id, x, y, w: 190, d: 100, h: 52, roof, roofLight,
      extra: dk === "branding" && i > 0 ? null : style.extra,
      n: String(i + 1).padStart(2, "0"), label: sp.title.split(" — ")[0]
    }));
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${sp.title} — ${sp.role}`);
    return g;
  });

  S.cyclist(svg, roadMain, 40);
  S.wires(svg, [[-40, 900], [420, 600], [1180, 380], [1700, 150]], [[3, .3, 1.3], [4, .55, 1.3, true], [5, .4, 1.3]]);
  S.overlays(svg, W, H);

  /* ---------- panel ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function listView() {
    nodes.forEach((n) => n.classList.remove("active"));
    const others = keys.filter((k) => k !== dk).map((k) => `<a href="work.html?d=${k}" data-go>${SITE.districts[k].n} ${SITE.districts[k].sub}</a>`).join("");
    panel.innerHTML = `
      <p class="mono">${D.n} · ${esc(D.sub)}</p>
      <h2>${esc(D.name)}</h2>
      <p>${esc(D.intro)}</p>
      <ol class="spots">${spots.map((s, i) => `
        <li><button type="button" data-i="${i}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(s.title)}</span><span class="r">${esc(s.role)}${s.year ? " · " + esc(s.year) : ""}</span></button></li>`).join("")}
      </ol>
      <div class="others"><span class="mono">Next door →</span>${others}<a href="about.html" data-go>01 About me</a></div>`;
    panel.querySelectorAll(".spots button").forEach((b) => {
      const i = +b.dataset.i;
      b.addEventListener("click", () => detail(i));
      b.addEventListener("mouseenter", () => nodes[i].classList.add("hot"));
      b.addEventListener("mouseleave", () => nodes[i].classList.remove("hot"));
    });
    panel.scrollTop = 0;
  }

  function detail(i) {
    const s = spots[i];
    nodes.forEach((n, j) => n.classList.toggle("active", j === i));
    panel.innerHTML = `
      <div class="bar">
        <button type="button" data-act="list">← All of ${esc(D.name)}</button>
        <span class="pn"><button type="button" data-act="prev" aria-label="Previous project">←</button><button type="button" data-act="next" aria-label="Next project">→</button></span>
      </div>
      <p class="mono">${String(i + 1).padStart(2, "0")} / ${String(spots.length).padStart(2, "0")} · ${esc(D.sub)}</p>
      <h2>${esc(s.title)}</h2>
      <p class="role">${esc(s.role)}${s.year ? " · " + esc(s.year) : ""}</p>
      ${s.image ? `<figure class="shot"><img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy"></figure>` : ""}
      <p>${esc(s.blurb)}</p>
      ${s.facts && s.facts.length ? `<ul class="facts">${s.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${s.tags && s.tags.length ? `<div class="tags">${s.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}`;
    const img = panel.querySelector(".shot img");
    if (img) img.addEventListener("error", () => img.parentElement.classList.add("empty"));
    panel.querySelector('[data-act="list"]').addEventListener("click", listView);
    panel.querySelector('[data-act="prev"]').addEventListener("click", () => detail((i - 1 + spots.length) % spots.length));
    panel.querySelector('[data-act="next"]').addEventListener("click", () => detail((i + 1) % spots.length));
    panel.scrollTop = 0;
    history.replaceState(null, "", `?d=${dk}#${s.id}`);
  }

  nodes.forEach((g, i) => {
    const s = spots[i];
    g.addEventListener("mousemove", (e) => {
      tip.innerHTML = `<b>${esc(s.title)}</b><span>${esc(s.role)} · open →</span>`;
      tip.style.left = e.clientX + "px"; tip.style.top = e.clientY + "px"; tip.classList.add("on");
    });
    g.addEventListener("mouseleave", () => tip.classList.remove("on"));
    g.addEventListener("click", () => { tip.classList.remove("on"); detail(i); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); detail(i); } });
  });

  const start = spots.findIndex((s) => s.id === location.hash.slice(1));
  start >= 0 ? detail(start) : listView();

  // On narrow screens, start scrolled to where the buildings are.
  const center = () => { wrap.scrollLeft = Math.max(0, (wrap.scrollWidth * (620 / W)) - wrap.clientWidth / 2); };
  center();
  addEventListener("resize", center);
})();
