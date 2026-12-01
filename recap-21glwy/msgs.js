/* Testimonials: hover-scrub frame + swipeable message viewer.
   Usage: mountMessages(frameElement, [imageSrc, ...])  — styles in msgs.css. Built from idea 5 in quotes.html. */
(() => {
  // real spring curves, simulated and handed to CSS / WAAPI as linear() easings
  const spring = (k, c) => { const pts = [0]; let x = 0, v = 0, t = 0; const dt = 1 / 120;
    while (t < 2.5) { v += (-k * (x - 1) - c * v) * dt; x += v * dt; t += dt; pts.push(x); if (Math.abs(x - 1) < .001 && Math.abs(v) < .01) break; }
    const st = Math.ceil(pts.length / 90); return { easing: `linear(${pts.filter((_, i) => i % st === 0).concat(1).map(p => +p.toFixed(4)).join(", ")})`, duration: Math.round(t * 1000) }; };
  const OPEN = spring(350, 37), SNAP = spring(190, 44), PEEK = spring(230, 28);
  const GRID = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="2.5" width="5" height="5" rx="1.4"/><rect x="10.5" y="2.5" width="5" height="5" rx="1.4"/><rect x="2.5" y="10.5" width="5" height="5" rx="1.4"/><rect x="10.5" y="10.5" width="5" height="5" rx="1.4"/></svg>';

  window.mountMessages = (el, Q) => {
    // ── the frame ──
    el.classList.add("mx");
    el.innerHTML = Q.map((s, i) => `<img src="${s}" alt="Message ${i + 1}"${i ? "" : ' class="on"'} draggable="false">`).join("")
      + `<div class="mx-ticks">${Q.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div><button class="mx-g" aria-label="See all messages" title="See all messages">${GRID}</button>`;
    const ims = [...el.querySelectorAll(":scope > img")], tk = [...el.querySelectorAll(".mx-ticks i")]; let fc = 0, hov = false, lx = 0, lt = 0;
    const show = (i, fast) => { if (i === fc) return; el.style.setProperty("--d", fast ? "0s" : ".4s"); ims[fc].classList.remove("on"); tk[fc].classList.remove("on"); ims[i].classList.add("on"); tk[i].classList.add("on"); fc = i; };
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(), now = performance.now(), v = Math.abs(e.clientX - lx) / Math.max(1, now - lt); lx = e.clientX; lt = now;
      show(Math.max(0, Math.min(Q.length - 1, Math.floor((e.clientX - r.left) / r.width * Q.length))), v > .35); });
    el.addEventListener("pointerenter", () => hov = true); el.addEventListener("pointerleave", () => hov = false);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!hov && state === "closed" && !document.hidden) show((fc + 1) % Q.length, false); }, 2600);

    // ── the viewer ──
    const lb = document.createElement("div"); lb.className = "mxv";
    lb.innerHTML = `<div class="mxv-bg"></div><button class="mxv-x" aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4l10 10M14 4 4 14"/></svg></button>
      <div class="mxv-track">${Q.map((s, i) => `<div class="mxv-s" data-i="${i}"><img src="${s}" alt="" draggable="false"></div>`).join("")}</div>
      <div class="mxv-foot"><div class="mxv-dots">${Q.map((_, i) => `<button data-i="${i}" aria-label="Message ${i + 1}"></button>`).join("")}</div></div>`;
    document.body.appendChild(lb); lb.style.setProperty("--se", SNAP.easing); lb.style.setProperty("--sd", SNAP.duration + "ms");
    const track = lb.querySelector(".mxv-track"), bg = lb.querySelector(".mxv-bg"), xb = lb.querySelector(".mxv-x"), foot = lb.querySelector(".mxv-foot"), dots = [...lb.querySelectorAll(".mxv-dots button")], slides = [...track.children];
    let state = "closed", cur = 0, dragX = 0, gen = 0;
    const W = () => Math.min(740, innerWidth * .78), GAP = 36;
    const hOf = i => { const im = slides[i].querySelector("img"); return W() * (im.naturalWidth ? im.naturalHeight / im.naturalWidth : .7); };
    const geo = i => { const w = W(), h = Math.min(hOf(i), innerHeight - 220); return { w, h, x: (innerWidth - w) / 2, y: (innerHeight - 100 - h) / 2 }; };
    const layout = () => { slides.forEach((s, i) => { const g = geo(i); s.style.width = g.w + "px"; s.style.left = g.x + "px"; s.style.top = g.y + "px"; s.style.maxHeight = g.h + "px"; s.style.translate = `${(i - cur) * (g.w + GAP) + dragX}px 0`; s.classList.toggle("cur", i === cur); });
      dots.forEach((d, i) => d.classList.toggle("on", i === cur)); };
    const fade = (els, on, dur) => els.forEach(e => { const f = getComputedStyle(e).opacity; e.style.opacity = on ? 1 : 0; e.animate([{ opacity: f }, { opacity: on ? 1 : 0 }], { duration: dur, easing: "ease" }); });
    const frameRect = i => { if (i !== fc) show(i, true); return ims[i].getBoundingClientRect(); };
    const morph = (s, r, back, start = "none") => { const L = parseFloat(s.style.left), T = parseFloat(s.style.top), sc = r.width / parseFloat(s.style.width);
      const a = { transform: `translate(${r.left - L}px, ${r.top - T}px) scale(${sc})`, opacity: back ? 0 : 1 }, b = { transform: start, opacity: 1 };
      return back ? s.animate([b, { opacity: 1, offset: .25 }, a], { duration: 420, easing: "cubic-bezier(.2,.8,.3,1)", fill: "both" }) : s.animate([a, b], OPEN); };
    const reset = () => { lb.getAnimations({ subtree: true }).forEach(a => a.cancel()); [bg, xb, foot, ...slides].forEach(e => { e.style.opacity = ""; e.style.transform = ""; }); track.classList.remove("drag", "pull"); dragX = 0; raw = 0; clearTimeout(wt); d = null; };
    const done = () => { state = "closed"; lb.classList.remove("open", "closing"); document.documentElement.style.overflow = ""; reset(); };
    const open = i => { if (state === "closing") done(); if (state !== "closed") return; gen++; reset(); cur = i; state = "open"; layout(); lb.classList.add("open"); document.documentElement.style.overflow = "hidden";
      morph(slides[i], frameRect(i), false); fade([bg], true, 300); fade([xb, foot], true, 400);
      // neighbours glide in from off each edge while the tapped one scales up
      slides.forEach(o => { if (o !== slides[i]) o.animate([{ opacity: 0, transform: `translateX(${Math.sign(+o.dataset.i - i) * innerWidth * .55}px)` }, { opacity: .4, transform: "none" }], { ...PEEK, delay: 200, fill: "backwards" } /* wait until the main one has mostly grown, then slide in beside it (main stays on top) */); }); };
    const close = (start = "none") => { if (state !== "open") return; state = "closing"; const g = ++gen; lb.classList.add("closing"); track.classList.remove("drag", "pull");
      const s = slides[cur]; if (start === "none") { const t = getComputedStyle(s).transform; start = t && t !== "none" ? t : "none"; }
      const others = slides.filter(x => x !== s).map(o => ({ o, op: getComputedStyle(o).opacity, tf: getComputedStyle(o).transform }));
      const bo = getComputedStyle(bg).opacity; lb.getAnimations({ subtree: true }).forEach(a => a.cancel()); bg.style.opacity = bo;
      const an = morph(s, frameRect(cur), true, start); s.style.transform = ""; fade([bg], false, 260); fade([xb, foot], false, 150);
      others.forEach(({ o, op, tf }) => { o.style.transform = ""; o.style.opacity = ""; o.animate([{ opacity: op, transform: tf === "none" ? "none" : tf }, { opacity: 0, transform: `translateX(${Math.sign(+o.dataset.i - cur) * innerWidth * .26}px)` }], { duration: 200, easing: "cubic-bezier(.55,0,.85,.35)", fill: "both" }); });
      const fin = () => { if (g === gen && state === "closing") done(); }; an.onfinish = fin; setTimeout(fin, 640); };
    const go = i => { if (state !== "open" || i < 0 || i >= Q.length || i === cur) return; cur = i; layout(); };
    el.addEventListener("click", () => open(fc)); // the frame and the gallery button both open it
    xb.onclick = () => close(); bg.onclick = () => close(); foot.addEventListener("click", e => { const b = e.target.closest(".mxv-dots button"); b ? go(+b.dataset.i) : close(); });
    addEventListener("keydown", e => { if (state !== "open") return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });
    addEventListener("resize", () => state === "open" && layout());
    // drag sideways to move between, pull up/down to dismiss; trackpad / wheel glides and snaps
    const step = () => W() + GAP, band = dx => { const hi = cur * step(), lo = -(Q.length - 1 - cur) * step(), rub = x => .38 * x / (1 + Math.abs(x) / 420); return dx > hi ? hi + rub(dx - hi) : dx < lo ? lo + rub(dx - lo) : dx; };
    const shift = () => slides.forEach((s, i) => s.style.translate = `${(i - cur) * step() + dragX}px 0`);
    const snap = (dx, v) => { track.classList.remove("drag"); let n = Math.round(cur - (dx + v * 520) / step()); if (n === cur && Math.abs(dx) > W() * .12) n = cur - Math.sign(dx); n = Math.max(0, Math.min(Q.length - 1, n)); dragX = 0; cur = n; layout(); };
    let d = null, swiped = false, lastK = 0, wt = 0, raw = 0;
    track.addEventListener("pointerdown", e => { if (e.button || state !== "open") return; d = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, lt: performance.now(), v: 0, vy: 0, axis: null, touch: e.pointerType !== "mouse", hist: [[performance.now(), e.clientX, e.clientY]] }; swiped = false; });
    track.addEventListener("pointermove", e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.axis && Math.hypot(dx, dy) > 6) { d.axis = Math.abs(dy) > Math.abs(dx) * .75 ? "y" : "x"; /* slightly diagonal swipes count as up/down */ track.setPointerCapture(e.pointerId); track.classList.add("drag"); track.classList.toggle("pull", d.axis === "y"); }
      const now = performance.now(); d.hist.push([now, e.clientX, e.clientY]); while (d.hist.length > 2 && now - d.hist[0][0] > 90) d.hist.shift();
      if (!d.axis) return; const h0 = d.hist[0], dt = Math.max(16, now - h0[0]); d.v = (e.clientX - h0[1]) / dt; d.vy = (e.clientY - h0[2]) / dt; d.lx = e.clientX; d.ly = e.clientY; d.lt = now;
      if (d.axis === "x") { dragX = band(dx * 1.6); shift(); return; }
      lastK = dy; const sc = 1 - Math.min(.3, Math.abs(dy) / 1100), g = geo(cur), f = Math.min(1, Math.abs(dy) / 420);
      slides[cur].style.transform = `translate(${dx * .5 + (1 - sc) * g.w / 2}px, ${dy + (1 - sc) * g.h / 2}px) scale(${sc})`; bg.style.opacity = 1 - f * .85; xb.style.opacity = foot.style.opacity = 1 - Math.min(1, f * 2.5);
      slides.forEach(o => { if (o === slides[cur]) return; o.style.opacity = .4 * (1 - Math.min(1, f * 2.5)); o.style.transform = `translateX(${Math.sign(+o.dataset.i - cur) * Math.min(1, f * 1.6) * innerWidth * .18}px)`; }); });
    const release = () => { if (!d) return; const { axis, v, touch } = d; let { vy } = d; if (performance.now() - d.lt > 120) vy = 0; /* finger held still before lifting: no flick */ d = null; if (!axis) return; swiped = true;
      if (axis === "x") return snap(dragX, v * 1.6);
      const s = slides[cur], t = s.style.transform; track.classList.remove("drag", "pull");
      if (Math.abs(lastK) > (touch ? 70 : 110) || Math.abs(vy) > (touch ? .35 : .6)) return close(t); // fingers: a shorter pull or a gentler flick closes
      s.style.transform = ""; s.animate([{ transform: t }, { transform: "none" }], SNAP); [bg, xb, foot].forEach(e => e.style.opacity = 1);
      slides.forEach(o => { if (o === s) return; const t0 = o.style.transform; o.style.opacity = ""; o.style.transform = ""; if (t0) o.animate([{ transform: t0 }, { transform: "none" }], SNAP); }); };
    track.addEventListener("pointerup", release); track.addEventListener("pointercancel", release); track.addEventListener("lostpointercapture", release);
    track.addEventListener("click", e => { if (state !== "open") return; if (swiped) { swiped = false; return; } const s = e.target.closest(".mxv-s"); if (!s) return close(); if (+s.dataset.i !== cur) go(+s.dataset.i); });
    lb.addEventListener("wheel", e => { if (state !== "open") return; e.preventDefault(); const dl = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 40 : 1);
      raw -= dl * 1.6; dragX = band(raw); track.classList.add("drag"); shift(); clearTimeout(wt); wt = setTimeout(() => { raw = 0; snap(dragX, 0); }, 140); }, { passive: false });
  };
})();
