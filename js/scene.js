/* Scene kit: draws the sunny top-down neighborhood pieces as SVG.
   Shared by the home map (map.js) and the work districts (work.js). */
(function () {
  const NS = "http://www.w3.org/2000/svg";

  const C = {
    butter: "#DFED9D", butterLight: "#F1F8D2", butterDeep: "#C6D966",
    sand: "#E8F2BE", sandEdge: "#B8CC5A", cream: "#F7FBE6",
    brown: "#4A5A2A", brownDark: "#254327", cocoa: "#6E7A35", tan: "#E8B4C8", brick: "#F0A8C4",
    green: "#2E3B1E", greenMid: "#3C5A2E", greenLight: "#6E8F3C", sage: "#A9C45A",
    lawn: "#D3E58A", lawnDeep: "#BDD46A",
    tiffany: "#A3F0FF", aqua: "#7FD9EA", glass: "#C7EBF8"
  };

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function defs(svg) {
    const d = el("defs", null, svg);
    d.innerHTML = `
      <filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="softer" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="paint" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix values="0 0 0 0 0.24  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 0.9 -0.25"/>
      </filter>
      <radialGradient id="sun" cx="0.16" cy="0.05" r="0.95">
        <stop offset="0" stop-color="#FFF9E2" stop-opacity=".8"/>
        <stop offset=".4" stop-color="#FFF1C4" stop-opacity=".22"/>
        <stop offset="1" stop-color="#FFF1C4" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="vignette" cx=".5" cy=".5" r=".72">
        <stop offset=".62" stop-color="#254327" stop-opacity="0"/>
        <stop offset="1" stop-color="#254327" stop-opacity=".32"/>
      </radialGradient>
      <radialGradient id="pondG" cx=".4" cy=".35" r=".7">
        <stop offset="0" stop-color="#BDEDE6"/><stop offset=".6" stop-color="#A3F0FF"/><stop offset="1" stop-color="#7FD9EA"/>
      </radialGradient>
      <pattern id="awning" width="22" height="10" patternUnits="userSpaceOnUse">
        <rect width="11" height="10" fill="${C.cream}"/><rect x="11" width="11" height="10" fill="${C.cocoa}"/>
      </pattern>
      <pattern id="awningG" width="22" height="10" patternUnits="userSpaceOnUse">
        <rect width="11" height="10" fill="${C.butterLight}"/><rect x="11" width="11" height="10" fill="${C.greenMid}"/>
      </pattern>`;
    return d;
  }

  /* ---------- Ground & atmosphere ---------- */
  function ground(svg, W, H, color) {
    el("rect", { x: -50, y: -50, width: W + 100, height: H + 100, fill: color || C.butter }, svg);
  }

  function lawn(parent, x, y, w, h, fill, rx) {
    return el("rect", { x, y, width: w, height: h, rx: rx ?? 46, fill: fill || C.lawn }, parent);
  }

  function road(parent, d, width) {
    const g = el("g", { class: "road" }, parent);
    el("path", { d, fill: "none", stroke: C.sandEdge, "stroke-width": width + 14, "stroke-linecap": "round" }, g);
    el("path", { d, fill: "none", stroke: C.sand, "stroke-width": width, "stroke-linecap": "round" }, g);
    el("path", { d, fill: "none", stroke: C.cream, "stroke-width": 3, "stroke-dasharray": "20 18", "stroke-linecap": "round", opacity: .9 }, g);
    return g;
  }

  function pond(parent, cx, cy, rx, ry) {
    const g = el("g", { class: "pond" }, parent);
    el("ellipse", { cx: cx + 10, cy: cy + 12, rx: rx + 8, ry: ry + 6, fill: C.brownDark, opacity: .15, filter: "url(#soft)" }, g);
    el("ellipse", { cx, cy, rx: rx + 8, ry: ry + 7, fill: C.sandEdge }, g);
    el("ellipse", { cx, cy, rx, ry, fill: "url(#pondG)" }, g);
    for (let i = 0; i < 3; i++) {
      el("path", { class: "ripple", d: `M${cx - rx * .4 + i * 30} ${cy - ry * .2 + i * 18} q14 -6 28 0`, stroke: "#E9FBF7", "stroke-width": 2.2, fill: "none", "stroke-linecap": "round", opacity: .8 }, g);
    }
    // lily pads
    [[.45, .3], [-.35, .38], [.1, -.45]].forEach(([a, b]) => {
      el("circle", { cx: cx + rx * a, cy: cy + ry * b, r: 9, fill: C.greenLight }, g);
      el("circle", { cx: cx + rx * a + 3, cy: cy + ry * b - 2, r: 3, fill: C.cream }, g);
    });
    return g;
  }

  function tree(parent, x, y, r, rand) {
    rand = rand || Math.random;
    const g = el("g", { class: "tree" }, parent);
    el("ellipse", { cx: x + r * .55, cy: y + r * .45, rx: r * 1.05, ry: r * .8, fill: C.brownDark, opacity: .22, filter: "url(#soft)" }, g);
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand();
      el("circle", { cx: x + Math.cos(a) * r * .42, cy: y + Math.sin(a) * r * .38, r: r * (.5 + rand() * .15), fill: C.green }, g);
    }
    el("circle", { cx: x, cy: y, r: r * .62, fill: C.greenMid }, g);
    for (let i = 0; i < 3; i++) {
      el("circle", { cx: x - r * .25 + rand() * r * .2, cy: y - r * .3 + rand() * r * .2, r: r * (.22 + rand() * .12), fill: C.greenLight }, g);
    }
    el("circle", { cx: x - r * .32, cy: y - r * .38, r: r * .12, fill: C.sage, opacity: .9 }, g);
    return g;
  }

  function bush(parent, x, y, r, color) {
    const g = el("g", { class: "bush" }, parent);
    el("ellipse", { cx: x + r * .5, cy: y + r * .4, rx: r * 1.1, ry: r * .7, fill: C.brownDark, opacity: .18, filter: "url(#soft)" }, g);
    el("circle", { cx: x - r * .45, cy: y + r * .1, r: r * .7, fill: color || C.greenMid }, g);
    el("circle", { cx: x + r * .45, cy: y + r * .12, r: r * .68, fill: color || C.greenMid }, g);
    el("circle", { cx: x, cy: y - r * .15, r: r * .8, fill: color || C.greenMid }, g);
    el("circle", { cx: x - r * .2, cy: y - r * .4, r: r * .3, fill: C.greenLight }, g);
    return g;
  }

  function flowers(parent, x, y, w, h, n, rand) {
    const cols = [C.cream, C.butterDeep, C.tiffany, "#F7C9A8"];
    const g = el("g", { class: "flowers" }, parent);
    for (let i = 0; i < n; i++) {
      el("circle", { cx: x + rand() * w, cy: y + rand() * h, r: 2 + rand() * 2.4, fill: cols[(rand() * cols.length) | 0], opacity: .95 }, g);
    }
    return g;
  }

  function bird(parent, x, y, s, flip) {
    const g = el("g", { class: "bird", transform: `translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})` }, parent);
    const inner = el("g", { class: "bird-body" }, g);
    el("path", { d: "M-9 -3 C-6 -10 4 -11 8 -5 L14 -6 L9 -2 C7 2 -2 3 -9 -3 Z", fill: "#3B4A44" }, inner);
    el("path", { d: "M-9 -3 L-17 1 L-8 0 Z", fill: "#2E3A35" }, inner);
    el("circle", { cx: 5, cy: -6, r: 1, fill: C.cream }, inner);
    el("line", { x1: -1, y1: 1, x2: -1, y2: 5, stroke: C.brownDark, "stroke-width": 1 }, inner);
    return g;
  }

  /* ---------- Houses ---------- */
  function house(parent, o) {
    const g = el("g", { class: "house", "data-id": o.id || "" }, parent);
    const { x, y, w, d, h } = o;
    const x0 = x - w / 2, y0 = y - d / 2, fy = y0 + d - 3;

    el("rect", { class: "shadow", x: x0 + h * .55, y: y0 + h * .4, width: w, height: d + h, rx: 8, fill: C.brownDark, opacity: .24, filter: "url(#soft)" }, g);

    const lift = el("g", { class: "lift" }, g);
    // facade
    el("rect", { x: x0 + 8, y: fy, width: w - 16, height: h, fill: o.wall || C.cream }, lift);
    el("rect", { x: x0 + w - 30, y: fy, width: 22, height: h, fill: C.brownDark, opacity: .08 }, lift);
    el("rect", { x: x0 + 8, y: fy + h - 6, width: w - 16, height: 6, fill: C.brown, opacity: .35 }, lift);

    // door
    const dw = Math.min(26, w * .14), dh = h * .66;
    el("rect", { x: x - dw / 2, y: fy + h - dh - 5, width: dw, height: dh, rx: 3, fill: o.door || C.brown }, lift);
    el("circle", { cx: x + dw / 2 - 6, cy: fy + h - dh / 2 - 5, r: 1.8, fill: C.butterDeep }, lift);

    // windows
    const per = w > 210 ? 2 : 1;
    [-1, 1].forEach((side) => {
      for (let k = 0; k < per; k++) {
        const wx = x + side * (dw / 2 + 24 + k * 42) - 14;
        el("rect", { x: wx, y: fy + h * .2, width: 28, height: h * .42, rx: 2, fill: C.glass, stroke: C.cream, "stroke-width": 3 }, lift);
        el("line", { x1: wx + 14, y1: fy + h * .2, x2: wx + 14, y2: fy + h * .62, stroke: C.cream, "stroke-width": 2 }, lift);
        el("rect", { x: wx - 2, y: fy + h * .62, width: 32, height: 4, fill: C.brown, opacity: .5 }, lift);
      }
    });

    // roof — far slope catches the sun, near slope darker
    const roof = o.roof || C.brown, roofLight = o.roofLight || C.cocoa;
    el("path", { d: `M${x0 + 16} ${y0} H${x0 + w - 16} L${x0 + w} ${y0 + d * .5} H${x0} Z`, fill: roofLight }, lift);
    el("path", { d: `M${x0} ${y0 + d * .5} H${x0 + w} V${y0 + d} H${x0} Z`, fill: roof }, lift);
    el("path", { d: `M${x0} ${y0 + d * .5} L${x0 + 16} ${y0} L${x0 + 16} ${y0 + d * .5} Z`, fill: C.brownDark, opacity: .12 }, lift);
    for (let i = 1; i < 4; i++) {
      const yy = y0 + d * .5 + i * (d * .5 / 4);
      el("line", { x1: x0 + 4, x2: x0 + w - 4, y1: yy, y2: yy, stroke: C.brownDark, "stroke-opacity": .14, "stroke-width": 1.5 }, lift);
    }
    el("line", { x1: x0 + 4, y1: y0 + d * .5, x2: x0 + w - 4, y2: y0 + d * .5, stroke: C.brownDark, "stroke-opacity": .4, "stroke-width": 2.5 }, lift);
    el("rect", { x: x0 - 3, y: y0 + d - 5, width: w + 6, height: 6, rx: 2, fill: C.brownDark, opacity: .38 }, lift);

    if (o.chimney !== false) {
      const cx = x0 + w * .72;
      el("rect", { x: cx, y: y0 + d * .08, width: 20, height: 30, fill: C.brick }, lift);
      el("rect", { x: cx - 2, y: y0 + d * .08, width: 24, height: 7, fill: C.brownDark, opacity: .7 }, lift);
      el("line", { x1: cx, x2: cx + 20, y1: y0 + d * .08 + 17, y2: y0 + d * .08 + 17, stroke: C.brownDark, "stroke-opacity": .3 }, lift);
    }

    if (o.extra) o.extra(lift, { x, y, w, d, h, x0, y0, fy });

    // label pill
    if (o.label) {
      const ly = fy + h + 30;
      const lg = el("g", { class: "label" }, g);
      const tw = o.label.length * 9.2 + 64;
      el("rect", { class: "label-bg", x: x - tw / 2, y: ly - 17, width: tw, height: 32, rx: 16, fill: C.cream, stroke: C.brownDark, "stroke-width": 1.6 }, lg);
      const t = el("text", { x: x - tw / 2 + 16, y: ly + 5, class: "label-text" }, lg);
      const n = el("tspan", { class: "label-n" }, t); n.textContent = o.n + "  ";
      const s = el("tspan", { class: "label-s" }, t); s.textContent = o.label;
    }
    return g;
  }

  /* House decorations */
  const extras = {
    awning(g, b) {
      el("path", { d: `M${b.x0 + 4} ${b.fy - 2} H${b.x0 + b.w - 4} V${b.fy + 14} q-6 7 -12 0 ` + Array.from({ length: Math.floor((b.w - 20) / 12) }, () => "q-6 7 -12 0").join(" ") + ` Z`, fill: "url(#awning)", stroke: C.brownDark, "stroke-opacity": .35 }, g);
      // books stacked in the window
      [-1, 1].forEach((s) => {
        const bx = b.x + s * 62 - 10;
        ["#4A5A2A", "#2E3B1E", "#C6D966", "#A3F0FF"].forEach((c, i) => el("rect", { x: bx + i * 5, y: b.fy + b.h * .44 - (i % 2) * 3, width: 4, height: 10 + (i % 2) * 3, fill: c }, g));
      });
      // hanging sign
      el("rect", { x: b.x - 34, y: b.y0 + b.d * .58, width: 68, height: 18, rx: 3, fill: C.cream, stroke: C.brownDark, "stroke-width": 1.2 }, g);
      const t = el("text", { x: b.x, y: b.y0 + b.d * .58 + 13, "text-anchor": "middle", class: "roof-sign" }, g);
      t.textContent = "BOOKS";
    },
    studio(g, b) {
      el("rect", { x: b.x0 + b.w * .16, y: b.y0 + b.d * .58, width: b.w * .3, height: b.d * .26, rx: 2, fill: C.glass, stroke: C.cream, "stroke-width": 3, opacity: .95 }, g);
      el("line", { x1: b.x0 + b.w * .31, x2: b.x0 + b.w * .31, y1: b.y0 + b.d * .58, y2: b.y0 + b.d * .84, stroke: C.cream, "stroke-width": 2 }, g);
      // easel by the door
      el("path", { d: `M${b.x + 46} ${b.fy + b.h} l10 -34 l10 34 M${b.x + 56} ${b.fy + b.h - 34} v34`, stroke: C.brown, "stroke-width": 2.5, fill: "none" }, g);
      el("rect", { x: b.x + 45, y: b.fy + b.h - 36, width: 22, height: 16, fill: C.butterDeep, stroke: C.brownDark, "stroke-width": 1 }, g);
    },
    market(g, b) {
      [[-1, C.butterDeep], [1, C.tiffany]].forEach(([s, c]) => {
        const ux = b.x + s * (b.w * .5 + 44), uy = b.fy + b.h * .55;
        el("ellipse", { cx: ux + 12, cy: uy + 14, rx: 36, ry: 22, fill: C.brownDark, opacity: .2, filter: "url(#soft)" }, g);
        el("circle", { cx: ux, cy: uy, r: 32, fill: c, stroke: C.brownDark, "stroke-opacity": .4 }, g);
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          el("line", { x1: ux, y1: uy, x2: ux + Math.cos(a) * 32, y2: uy + Math.sin(a) * 32, stroke: C.cream, "stroke-width": 2, opacity: .8 }, g);
        }
        el("circle", { cx: ux, cy: uy, r: 4, fill: C.brown }, g);
      });
      // crates
      for (let i = 0; i < 3; i++) el("rect", { x: b.x - 60 + i * 18, y: b.fy + b.h + 4, width: 15, height: 11, fill: [C.tan, C.cocoa, C.tan][i], stroke: C.brownDark, "stroke-opacity": .4 }, g);
      el("path", { d: `M${b.x0 + 4} ${b.fy - 2} H${b.x0 + b.w - 4} V${b.fy + 12} H${b.x0 + 4} Z`, fill: "url(#awningG)", stroke: C.brownDark, "stroke-opacity": .35 }, g);
    },
    lens(g, b) {
      const cx = b.x0 + b.w * .3, cy = b.y0 + b.d * .3;
      el("circle", { cx, cy, r: 17, fill: C.brownDark }, g);
      el("circle", { cx, cy, r: 12, fill: C.aqua }, g);
      el("circle", { cx: cx - 4, cy: cy - 4, r: 4, fill: "#E9FBF7" }, g);
      // red-ish darkroom bulb as warm amber
      el("circle", { cx: b.x + 30, cy: b.fy + 10, r: 5, fill: C.butterDeep, class: "bulb" }, g);
    },
    records(g, b) {
      // a big vinyl laid on the roof + a music-note sign
      const cx = b.x - b.w * .18, cy = b.y0 + b.d * .42, r = b.d * .34;
      el("circle", { cx: cx + 4, cy: cy + 5, r, fill: C.brownDark, opacity: .3 }, g);
      el("circle", { cx, cy, r, fill: "#1b1714" }, g);
      for (let i = 1; i < 4; i++) el("circle", { cx, cy, r: r * (.45 + i * .15), fill: "none", stroke: "#3a332d", "stroke-width": 1 }, g);
      el("circle", { cx, cy, r: r * .34, fill: C.butterDeep }, g);
      el("circle", { cx, cy, r: 2.5, fill: C.brownDark }, g);
      el("path", { d: `M${cx - r * .7} ${cy - r * .5} a${r * .9} ${r * .9} 0 0 1 ${r * .6} -${r * .35}`, stroke: "#fff", "stroke-opacity": .35, "stroke-width": 2, fill: "none" }, g);
      const nx = b.x + b.w * .24, ny = b.y0 + b.d * .3;
      el("rect", { x: nx - 18, y: ny - 14, width: 36, height: 30, rx: 4, fill: C.tiffany, stroke: C.brownDark, "stroke-width": 1.2 }, g);
      el("path", { d: `M${nx - 4} ${ny + 8} v-14 l10 -3 v14`, stroke: C.brownDark, "stroke-width": 2, fill: "none" }, g);
      el("circle", { cx: nx - 6, cy: ny + 8, r: 3, fill: C.brownDark }, g);
      el("circle", { cx: nx + 4, cy: ny + 5, r: 3, fill: C.brownDark }, g);
    },
    post(g, b) {
      const mx = b.x + b.w * .5 + 26, my = b.fy + b.h - 4;
      el("line", { x1: mx, y1: my, x2: mx, y2: my - 26, stroke: C.brownDark, "stroke-width": 3 }, g);
      el("rect", { x: mx - 11, y: my - 40, width: 22, height: 16, rx: 7, fill: C.cocoa, stroke: C.brownDark, "stroke-width": 1.2 }, g);
      el("rect", { x: mx + 9, y: my - 46, width: 3, height: 14, fill: C.tiffany }, g);
      el("path", { d: `M${mx + 12} ${my - 46} h12 l-4 4 l4 4 h-12z`, fill: C.tiffany }, g);
      // envelope on roof
      el("rect", { x: b.x - 20, y: b.y0 + b.d * .6, width: 40, height: 24, fill: C.cream, stroke: C.brownDark, "stroke-width": 1.2 }, g);
      el("path", { d: `M${b.x - 20} ${b.y0 + b.d * .6} l20 13 l20 -13`, fill: "none", stroke: C.brownDark, "stroke-width": 1.2 }, g);
    }
  };

  function cat(parent, x, y) {
    const g = el("g", { class: "cat", transform: `translate(${x} ${y})` }, parent);
    el("ellipse", { cx: 0, cy: 0, rx: 9, ry: 5, fill: "#7B7F8A" }, g);
    el("circle", { cx: 9, cy: -4, r: 4.5, fill: "#7B7F8A" }, g);
    el("path", { d: "M6 -7 l1 -5 l3 4 M11 -7 l2 -5 l1 5", fill: "#7B7F8A", stroke: "#7B7F8A" }, g);
    el("path", { class: "cat-tail", d: "M-9 0 q-8 -2 -8 -10", stroke: "#7B7F8A", "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, g);
    return g;
  }

  function cyclist(parent, pathD, dur) {
    const g = el("g", { class: "cyclist" }, parent);
    const b = el("g", null, g);
    el("circle", { cx: -8, cy: 0, r: 5, fill: "none", stroke: C.brownDark, "stroke-width": 1.6 }, b);
    el("circle", { cx: 8, cy: 0, r: 5, fill: "none", stroke: C.brownDark, "stroke-width": 1.6 }, b);
    el("path", { d: "M-8 0 L0 -2 L8 0 M0 -2 L2 -9", stroke: C.brown, "stroke-width": 1.6, fill: "none" }, b);
    el("ellipse", { cx: 1, cy: -6, rx: 5, ry: 4, fill: C.tiffany }, b);
    el("circle", { cx: 3, cy: -8, r: 3, fill: "#E7B98F" }, b);
    const am = el("animateMotion", { dur: dur + "s", repeatCount: "indefinite", rotate: "auto", path: pathD }, g);
    return g;
  }

  /* Overhead power lines (a nod to the inspiration painting) */
  function wires(parent, poles, birdsAt) {
    const g = el("g", { class: "wires" }, parent);
    const offs = [[0, 0], [9, -9], [18, -18]];
    const curves = [];
    for (let i = 0; i < poles.length - 1; i++) {
      const [ax, ay] = poles[i], [bx, by] = poles[i + 1];
      offs.forEach(([ox, oy], k) => {
        const p0 = [ax + ox, ay + oy], p2 = [bx + ox, by + oy];
        const p1 = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2 + 46];
        el("path", { d: `M${p0} Q${p1} ${p2}`, fill: "none", stroke: C.brownDark, "stroke-width": 1.5, opacity: .55 }, g);
        curves.push([p0, p1, p2]);
      });
    }
    el("g", null, g);
    poles.forEach(([x, y]) => {
      el("ellipse", { cx: x + 18, cy: y + 14, rx: 10, ry: 6, fill: C.brownDark, opacity: .2 }, g);
      el("rect", { x: x - 4, y: y - 26, width: 34, height: 6, rx: 2, fill: C.brown, transform: `rotate(-45 ${x} ${y})` }, g);
      el("circle", { cx: x, cy: y, r: 7, fill: C.cocoa, stroke: C.brownDark, "stroke-width": 1.5 }, g);
    });
    const q = (c, t) => {
      const [p0, p1, p2] = c, u = 1 - t;
      return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
    };
    (birdsAt || []).forEach(([ci, t, s, flip], i) => {
      const c = curves[ci]; if (!c) return;
      const [bx, by] = q(c, t);
      const b = bird(g, bx, by - 4, s || 1.3, flip);
      b.style.setProperty("--d", (i * .37) + "s");
    });
    return g;
  }

  function overlays(svg, W, H) {
    el("rect", { class: "sunlight", x: 0, y: 0, width: W, height: H, fill: "url(#sun)", "pointer-events": "none" }, svg);
    const clouds = el("g", { class: "clouds", "pointer-events": "none" }, svg);
    [[200, 260, 260, 120], [900, 760, 320, 140], [1300, 120, 240, 100]].forEach(([x, y, rx, ry], i) => {
      el("ellipse", { class: "cloud c" + i, cx: x, cy: y, rx, ry, fill: C.green, opacity: .07, filter: "url(#softer)" }, clouds);
    });
    el("rect", { x: 0, y: 0, width: W, height: H, filter: "url(#grain)", opacity: .16, "pointer-events": "none", style: "mix-blend-mode:multiply" }, svg);
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#vignette)", "pointer-events": "none" }, svg);
  }

  window.Scene = { C, el, rng, defs, ground, lawn, road, pond, tree, bush, flowers, bird, house, extras, cat, cyclist, wires, overlays };
})();
