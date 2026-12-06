/* Home page: the neighborhood map. */
(function () {
  const S = Scene, C = S.C, el = S.el;
  const svg = document.getElementById("map");
  const wrap = document.getElementById("mapWrap");
  const tip = document.getElementById("tip");
  const legend = document.getElementById("legend");
  const W = 1600, H = 1000;
  const rand = S.rng(11);
  const P = window.SITE.places;

  S.defs(svg);
  S.ground(svg, W, H, C.butter);

  // lawns (painterly edges)
  const lawns = el("g", { filter: "url(#paint)" }, svg);
  S.lawn(lawns, 20, 20, 720, 440, C.lawn);
  S.lawn(lawns, 900, 30, 680, 360, C.lawn);
  S.lawn(lawns, 40, 620, 640, 360, C.lawnDeep);
  S.lawn(lawns, 880, 600, 700, 380, C.lawn);
  S.lawn(lawns, 300, 120, 240, 120, C.lawnDeep, 60);
  S.lawn(lawns, 1250, 760, 220, 140, C.lawnDeep, 60);
  // sun-dapple patches
  for (let i = 0; i < 14; i++) {
    el("ellipse", { cx: rand() * W, cy: rand() * H, rx: 40 + rand() * 90, ry: 20 + rand() * 40, fill: C.butterLight, opacity: .35 }, lawns);
  }

  // roads
  const roadH = "M -60 540 C 260 500, 520 600, 790 540 S 1300 420, 1660 470";
  const roadV = "M 820 -60 C 780 180, 880 360, 790 540 S 690 820, 760 1060";
  const roads = el("g", { filter: "url(#paint)" }, svg);
  S.road(roads, roadV, 86);
  S.road(roads, roadH, 92);
  el("circle", { cx: 790, cy: 540, r: 58, fill: C.sand }, roads);

  S.pond(svg, 1440, 225, 110, 62);

  // flowers & bushes
  const deco = el("g", null, svg);
  [[60, 60, 280, 100], [940, 60, 200, 80], [80, 880, 300, 80], [1300, 600, 260, 100], [960, 900, 280, 70]]
    .forEach(([x, y, w, h]) => S.flowers(deco, x, y, w, h, 26, rand));
  [[580, 430, 20], [620, 455, 16], [960, 420, 18], [140, 610, 18], [180, 600, 14], [870, 640, 20], [1500, 560, 20], [1080, 560, 16]]
    .forEach(([x, y, r]) => S.bush(deco, x, y, r));

  // trees (behind houses)
  const trees = el("g", null, svg);
  [[90, 140, 46], [205, 70, 36], [650, 110, 52], [690, 300, 38], [640, 400, 26], [985, 120, 44], [1010, 330, 32],
   [1330, 380, 34], [1580, 560, 26], [1460, 900, 46], [1010, 880, 46], [900, 660, 28], [70, 870, 50],
   [370, 920, 36], [130, 420, 34], [880, 960, 38], [1560, 60, 30], [1240, 70, 26]]
    .forEach(([x, y, r]) => S.tree(trees, x, y, r, rand));

  // houses
  const houses = el("g", null, svg);
  const defsH = [
    { id: "bookshop", x: 420, y: 250, w: 280, d: 120, h: 64, roof: C.brown, roofLight: C.cocoa, extra: S.extras.awning },
    { id: "studio", x: 1130, y: 240, w: 220, d: 110, h: 56, roof: "#5FBDB3", roofLight: C.tiffany, wall: C.butterLight, extra: S.extras.studio },
    { id: "records", x: 1455, y: 690, w: 170, d: 92, h: 50, roof: C.brownDark, roofLight: C.brown, wall: C.butterLight, extra: S.extras.records, chimney: false },
    { id: "market", x: 1110, y: 700, w: 230, d: 110, h: 58, roof: C.greenMid, roofLight: C.greenLight, extra: S.extras.market },
    { id: "darkroom", x: 250, y: 700, w: 200, d: 104, h: 54, roof: C.green, roofLight: C.greenMid, extra: S.extras.lens, chimney: false },
    { id: "post", x: 510, y: 760, w: 170, d: 96, h: 50, roof: C.cocoa, roofLight: C.tan, extra: S.extras.post }
  ];
  const nodes = {};
  defsH.forEach((o) => {
    const p = P[o.id];
    const g = S.house(houses, Object.assign({ n: p.n, label: p.label }, o));
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "link");
    g.setAttribute("aria-label", `${p.n} ${p.name} — ${p.label}`);
    nodes[o.id] = g;
  });
  S.cat(houses, 470, 207);

  S.cyclist(svg, roadH, 46);
  S.wires(svg, [[-40, 60], [150, 180], [700, 470], [1380, 870], [1720, 1070]],
    [[3, .34, 1.4], [4, .44, 1.3, true], [5, .62, 1.4], [6, .22, 1.4], [7, .3, 1.3], [6, .72, 1.4, true], [10, .4, 1.3]]);
  S.overlays(svg, W, H);

  /* ---------- Interaction ---------- */
  function showTip(id, x, y) {
    const p = P[id];
    tip.innerHTML = `<b>${p.name}</b><span>${p.n} · ${p.label} · enter →</span>`;
    tip.style.left = x + "px"; tip.style.top = y + "px";
    tip.classList.add("on");
  }
  function hideTip() { tip.classList.remove("on"); }

  function setHot(id, on) {
    nodes[id] && nodes[id].classList.toggle("hot", on);
    const b = legend.querySelector(`[data-id="${id}"]`); b && b.classList.toggle("hot", on);
  }

  let leaving = false;
  function enter(id) {
    if (leaving) return;
    leaving = true;
    const g = nodes[id], r = g.getBoundingClientRect(), sr = svg.getBoundingClientRect();
    svg.style.transformOrigin = `${r.left + r.width / 2 - sr.left}px ${r.top + r.height / 2 - sr.top}px`;
    svg.style.transform = "scale(2.6)";
    hideTip();
    goTo(P[id].href, 650);
  }

  Object.entries(nodes).forEach(([id, g]) => {
    g.addEventListener("mouseenter", () => setHot(id, true));
    g.addEventListener("mousemove", (e) => showTip(id, e.clientX, e.clientY));
    g.addEventListener("mouseleave", () => { setHot(id, false); hideTip(); });
    g.addEventListener("focus", () => { const r = g.getBoundingClientRect(); setHot(id, true); showTip(id, r.left + r.width / 2, r.top + 10); });
    g.addEventListener("blur", () => { setHot(id, false); hideTip(); });
    g.addEventListener("click", () => enter(id));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enter(id); } });
  });

  // Legend
  Object.entries(P).forEach(([id, p]) => {
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" data-id="${id}"><span class="n">${p.n}</span><span class="nm">${p.name}</span><span class="lb">${p.label}</span></button>`;
    const b = li.firstChild;
    b.addEventListener("mouseenter", () => setHot(id, true));
    b.addEventListener("mouseleave", () => setHot(id, false));
    b.addEventListener("focus", () => setHot(id, true));
    b.addEventListener("blur", () => setHot(id, false));
    b.addEventListener("click", () => enter(id));
    legend.appendChild(li);
  });

  // Center the map on narrow screens
  const center = () => { wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2; };
  center();
  addEventListener("resize", center);

  addEventListener("page-restored", () => {
    leaving = false;
    svg.style.transform = "";
  });
})();
