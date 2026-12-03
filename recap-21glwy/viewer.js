/* Finalist videos: index list + hover preview + full-screen lightbox.
   Usage: mountVideoViewer(listElement, presentations)  — presentations: [{ place, team, project, yt, len }]
   Shared by v7.html and videos.html; styles in viewer.css. */
(() => {
  const th = (p, q = "maxresdefault") => `https://i.ytimg.com/vi/${p.yt}/${q}.jpg`;
  const img = p => p.thumb ? `<img src="${p.thumb}" alt="" draggable="false">` : `<img src="${th(p)}" onerror="this.onerror=null;this.src='${th(p, "hqdefault")}'" alt="" draggable="false">`;
  const url = p => `https://www.youtube.com/watch?v=${p.yt}`;
  const tag = p => `<span class="tag${p.place === "Winner" ? " w" : ""}">${p.place}</span>`;
  const ICON = {
    Winner: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 2.5h6v3.5a3 3 0 0 1-6 0zM5 4H2.8c0 1.8 1 2.8 2.4 3M11 4h2.2c0 1.8-1 2.8-2.4 3M8 9v3M5.5 13.5h5"/></svg>',
    "Runner-up": '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="10" r="3.6"/><path d="M5.6 7.3 3.8 2h2.6L8 5.5 9.6 2h2.6l-1.8 5.3"/></svg>' };
  const place = p => `<span class="vx-pc${ICON[p.place] ? " top" : ""}">${ICON[p.place] || ""}${p.place}</span>`;
  const embed = p => `<iframe src="https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;

  window.mountVideoViewer = (el, P) => {
    // builds the hover preview + lightbox once, next to the list
    const fl = document.createElement("div"); fl.className = "vx-float"; document.body.appendChild(fl);
    const lb = document.createElement("div"); lb.className = "lb"; lb.setAttribute("aria-hidden", "true");
    lb.innerHTML = `<div class="lb-bg"></div><button class="lb-back" aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4l10 10M14 4 4 14"/></svg></button><div class="lb-track"></div><div class="lb-foot"><div class="lb-cap"></div><div class="lb-dots"></div></div>`;
    document.body.appendChild(lb);
    const track = lb.querySelector(".lb-track"), bg = lb.querySelector(".lb-bg"), back = lb.querySelector(".lb-back"), foot = lb.querySelector(".lb-foot"), cap = lb.querySelector(".lb-cap"), dots = lb.querySelector(".lb-dots");
    el.innerHTML = P.map((p, i) => `<a href="${url(p)}" data-i="${i}">${place(p)}<span>${p.project}<small>${p.team}</small></span><span class="vx-pill"><i></i>${p.len || ""}</span></a>`).join("");
    fl.innerHTML = P.map(img).join(""); // thumbnails for the hover preview
    track.innerHTML = P.map((p, i) => `<div class="lb-slide" data-i="${i}">${img(p)}<span class="lb-play"></span></div>`).join("");
    dots.innerHTML = P.map((_, i) => `<button data-i="${i}" aria-label="Video ${i + 1}"></button>`).join("");
    const slides = [...track.children]; let cur = 0, from = null, isOpen = false, dragX = 0;
    // real spring curves (simulated, then handed to CSS/WAAPI as a linear() easing)
    const spring = (k, c) => { const pts = [0]; let x = 0, v = 0, t = 0; const dt = 1 / 120;
      while (t < 2.5) { v += (-k * (x - 1) - c * v) * dt; x += v * dt; t += dt; pts.push(x); if (Math.abs(x - 1) < .001 && Math.abs(v) < .01) break; }
      const step = Math.ceil(pts.length / 90), out = pts.filter((_, i) => i % step === 0).concat(1);
      return { easing: `linear(${out.map(p => +p.toFixed(4)).join(", ")})`, duration: Math.round(t * 1000) }; };
    // tunable motion settings (panel at bottom-right)
    const T = { openK: 350, openC: 37, closeK: 760, closeC: 54, arc: .05, slideDist: 14, slideK: 190, slideC: 31, slideDelay: 250, snapK: 190, snapC: 44, bgIn: 320, bgOut: 260 };
    // close / swipe-out settings (tuned)
    const S = { tapLen: 420, tapBg: 260, tapSize: [.071, .684, .044, 1.014], tapPath: [0, .705, .94, .97], len: 470, bgOut: 210, fadeAt: .06, fadeEnd: .32, dip: 61, dipAt: .42,
      size: [.2, .8, .3, 1], up: [.28, 0, .94, .97], down: [.3, .55, .45, 1] };
    const bz = a => `cubic-bezier(${a.map(v => +(+v).toFixed(3)).join(",")})`;
    let OPEN, CLOSE, SNAP, PEEK;
    const applyT = () => { OPEN = spring(T.openK, T.openC); CLOSE = spring(T.closeK, T.closeC); SNAP = spring(T.snapK, T.snapC); PEEK = spring(T.slideK, T.slideC);
      lb.style.setProperty("--snap-ease", SNAP.easing); lb.style.setProperty("--snap-dur", SNAP.duration + "ms"); };
    applyT();
    const geo = () => { const W = Math.min(1040, innerWidth * .72, (innerHeight - 200) * 16 / 9), H = W * 9 / 16; return { W, H, x: (innerWidth - W) / 2, y: (innerHeight - H) / 2 - 24, gap: 28 }; };
    const layout = () => { const g = geo();
      slides.forEach((s, i) => { s.style.width = g.W + "px"; s.style.height = g.H + "px"; s.style.left = g.x + "px"; s.style.top = g.y + "px"; s.style.translate = `${(i - cur) * (g.W + g.gap) + dragX}px 0`; s.classList.toggle("cur", i === cur); });
      foot.style.top = g.y + g.H + 22 + "px";
      const p = P[cur]; cap.innerHTML = `<div class="capl">${place(p)}</div>${p.project}<small>${p.team}</small>`;
      [...dots.children].forEach((d, i) => d.classList.toggle("on", i === cur)); };
    const stop = () => slides.forEach((s, i) => { const f = s.querySelector("iframe"); if (f) { f.remove(); } });
    const go = i => { if (state !== "open" || i < 0 || i >= P.length || i === cur) return; stop(); cur = i; layout(); };
    // FLIP: animate the current slide from a source rect into its place (or back)
    // open/close morph. x + size ride the spring; y runs on its own curve, so the path bows into a slight arc instead of a straight line
    const fadeOut = (s, L) => { const f0 = Math.min(S.fadeAt, .99), f1 = Math.max(f0 + .01, Math.min(S.fadeEnd, 1));
      return s.animate([{ opacity: 1 }, { opacity: 1, offset: f0 }, { opacity: 0, offset: f1 }, { opacity: 0 }], { duration: L, fill: "both" }); };
    const morph = (s, r, reverse, start = "none", dir = 0) => { const g = geo(), sx = r.width / g.W, sy = r.height / g.H, dy = r.top - g.y;
      const a = { transform: `translate(${r.left - g.x}px, 0) scale(${sx}, ${sy})`, borderRadius: `${14 / sx}px / ${14 / sy}px` }, b = { transform: start, borderRadius: "18px" };
      const base = s.style.translate || "0px 0px", bx = base.split(" ")[0];
      if (reverse && dir) { // swipe-out: its own curves for size, path and fade
        const L = S.len;
        if (dir > 0) s.animate([{ translate: base }, { translate: `${bx} ${Math.max(dy, 0) * .5 + S.dip}px`, offset: S.dipAt }, { translate: `${bx} ${dy}px` }], { duration: L, easing: bz(S.down), fill: "both" });
        else s.animate([{ translate: base }, { translate: `${bx} ${dy}px` }], { duration: L, easing: bz(S.up), fill: "both" });
        fadeOut(s, L);
        return s.animate([b, a], { duration: L, easing: bz(S.size), fill: "both" }); }
      if (reverse) {
        const a1 = .25 + T.arc * .5, a2 = .95 - T.arc * .3, a3 = 1 - T.arc * .7;
        // y lags behind x (the arc you liked for up-swipes and the close button)
        if (dir > 0) // down-swipe: keeps sinking deeper into the page, then rises up into its row
          s.animate([{ translate: base }, { translate: `${bx} ${Math.max(dy, 0) * .5 + 50 + T.arc * 220}px`, offset: .42 }, { translate: `${bx} ${dy}px` }], { duration: CLOSE.duration, easing: "cubic-bezier(.3,.55,.45,1)", fill: "both" });
        else s.animate([{ translate: base }, { translate: `${bx} ${dy}px` }], { duration: S.tapLen, easing: bz(S.tapPath), fill: "both" });
        fadeOut(s, S.tapLen); // same fade as a swipe-out (panel: Fade starts / Fully gone)
        return s.animate([b, a], { duration: S.tapLen, easing: bz(S.tapSize), fill: "both" }); }
      s.animate([{ translate: `${bx} ${dy}px` }, { translate: base }], { duration: OPEN.duration, easing: `cubic-bezier(${T.arc}, 0, .15, 1)`, fill: "backwards" }); // y lags a beat behind x (more arc = more lag)
      return s.animate([a, b], { ...OPEN, fill: "backwards" }); };
    const fade = (els, on, delay = 0, dur = 420) => els.forEach(e => { const f = getComputedStyle(e).opacity; e.style.opacity = on ? 1 : 0; e.animate([{ opacity: on && delay ? 0 : f }, { opacity: on ? 1 : 0 }], { duration: dur, delay, easing: "ease", fill: "backwards" }); });
    // one state at a time: closed → open → closing → closed. Every open starts from a clean slate, and a stale close can never touch a newer open.
    let state = "closed", gen = 0, closeTimer = 0;
    const reset = () => { lb.getAnimations({ subtree: true }).forEach(a => a.cancel());
      [bg, back, foot, ...slides].forEach(e => { e.style.opacity = ""; e.style.transform = ""; });
      track.classList.remove("drag", "pull", "still"); track.style.scale = ""; dragX = 0; raw = 0; wv = 0; clearTimeout(wt); d = null; stop(); };
    const finishClose = () => { clearTimeout(closeTimer); state = "closed"; isOpen = false; lb.classList.remove("open", "closing"); lb.setAttribute("aria-hidden", "true"); document.documentElement.style.overflow = ""; reset(); };
    const open = (i, r) => { if (state === "closing") finishClose(); if (state !== "closed") return; gen++; reset();
      cur = i; from = r; state = "open"; isOpen = true; track.classList.add("still"); layout(); void track.offsetWidth; track.classList.remove("still"); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); fl.classList.remove("on");
      document.documentElement.style.overflow = "hidden";
      const s = slides[i], others = slides.filter(x => x !== s);
      morph(s, r, false);
      fade([bg], true, 0, T.bgIn); fade([back, foot], true, 140, 300);
      // neighbours slide in from beside it, like the next project gliding in on the reference site
      const off = innerWidth * T.slideDist / 100;
      others.forEach(o => o.animate([{ opacity: 0, transform: `translateX(${Math.sign(+o.dataset.i - i) * off}px)` }, { opacity: .45, transform: "none" }], { ...PEEK, delay: T.slideDelay, fill: "backwards" }));
    };
    const close = (start = "none", dir = 0) => { if (state !== "open") return; state = "closing"; isOpen = false; const g = ++gen; stop();
      track.classList.remove("drag", "pull"); lb.classList.add("closing");
      const row = el.querySelector(`a[data-i="${cur}"]`), rr = row.getBoundingClientRect();
      const cw = 240, ch = cw * 9 / 16; // every close shrinks into the middle of the video's row
      const r = new DOMRect(rr.left + rr.width / 2 - cw / 2, rr.top + rr.height / 2 - ch / 2, cw, ch);
      const s = slides[cur];
      // capture where everything is right now (it may still be mid-open), then stop those animations so the close takes over smoothly
      if (start === "none") { const t = getComputedStyle(s).transform; start = t && t !== "none" ? t : "none"; }
      const tr = getComputedStyle(s).translate; if (tr && tr !== "none") s.style.translate = tr;
      const others = slides.filter(x => x !== s).map(o => ({ o, opacity: getComputedStyle(o).opacity, transform: getComputedStyle(o).transform }));
      const bgOp = getComputedStyle(bg).opacity;
      lb.getAnimations({ subtree: true }).forEach(a => a.cancel()); bg.style.opacity = bgOp;
      const anim = morph(s, r, true, start, dir); s.style.transform = "";
      fade([bg], false, 0, dir ? S.bgOut : S.tapBg); fade([back, foot], false, 0, 150);
      // neighbours leave sideways from wherever they are (a pull may already have moved/faded them); a tap-out flicks them off fast
      others.forEach(({ o, opacity, transform }) => { const side = Math.sign(+o.dataset.i - cur); o.style.transform = "";
        o.animate([{ opacity, transform: transform === "none" ? "none" : transform }, { opacity: 0, transform: `translateX(${side * innerWidth * (dir ? .32 : .26)}px)` }], dir ? { duration: 300, easing: "cubic-bezier(.3,0,.6,1)", fill: "both" } : { duration: 200, easing: "cubic-bezier(.55,0,.85,.35)", fill: "both" }); });
      const done = () => { if (g === gen && state === "closing") finishClose(); };
      anim.onfinish = done; closeTimer = setTimeout(done, anim.effect.getTiming().duration + 200); // backup in case the browser drops onfinish
    };
    el.addEventListener("click", e => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); const i = +a.dataset.i;
      // phones and tablets: hand the video straight to YouTube (its app or player) instead of embedding it in the viewer
      if (matchMedia("(hover: none) and (pointer: coarse)").matches) { window.open(a.href, "_blank", "noopener"); return; }
      // start from the floating hover preview when it's showing, otherwise from the row
      let r; if (fl.classList.contains("on")) r = fl.getBoundingClientRect(); else { const rr = a.getBoundingClientRect(); r = new DOMRect(rr.left + rr.width * .45, rr.top + rr.height / 2 - 79, 280, 157.5); }
      r.i = i; open(i, r); });
    // hover preview for this list too
    { let x = 0, y = 0, fx = 0, fy = 0, raf = 0; const show = i => [...fl.children].forEach((m, k) => m.style.opacity = k === i ? 1 : 0);
      const pos = () => fl.style.translate = `${fx - fl.offsetWidth / 2}px ${fy - fl.offsetHeight / 2}px` /* centred on the cursor */;
      const loop = () => { fx += (x - fx) * .18; fy += (y - fy) * .18; pos(); raf = requestAnimationFrame(loop); };
      el.addEventListener("pointerover", e => { const a = e.target.closest("a"); if (!a || isOpen) return; show(+a.dataset.i); if (!fl.classList.contains("on")) { x = fx = e.clientX; y = fy = e.clientY; pos(); fl.classList.add("on"); } if (!raf) loop(); });
      el.addEventListener("pointerleave", () => { fl.classList.remove("on"); cancelAnimationFrame(raf); raf = 0; });
      el.addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; }); }
    track.addEventListener("click", e => { if (state !== "open") return; if (swiped) { swiped = false; return; } const s = e.target.closest(".lb-slide"); if (!s) { close(); return; } const i = +s.dataset.i;
      if (i !== cur) return go(i);
      if (!s.querySelector("iframe")) s.insertAdjacentHTML("beforeend", embed(P[i])); });
    bg.addEventListener("click", () => close()); back.addEventListener("click", () => close());
    dots.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); });
    foot.addEventListener("click", e => { if (!e.target.closest(".lb-dots button")) close(); }); // the caption area counts as "outside" too
    addEventListener("keydown", e => { if (!isOpen) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });
    addEventListener("resize", () => isOpen && layout());
    // drag: slides follow the pointer, then snap to the nearest video on release
    const GAIN = 1.6, THROW = 520; // drag/scroll moves 1.6× your finger; flicks carry about twice as far as before
    let d = null, swiped = false, lastK = 0;
    // rubber-band past the first and last video
    const band = dx => { const step = geo().W + geo().gap, lo = -(P.length - 1 - cur) * step, hi = cur * step;
      const rub = x => .38 * x / (1 + Math.abs(x) / 420); // tapering resistance: gives ~60–80px of stretch, never more than ~160
      return dx > hi ? hi + rub(dx - hi) : dx < lo ? lo + rub(dx - lo) : dx; };
    const shift = () => { const g = geo(), step = g.W + g.gap; slides.forEach((s, i) => s.style.translate = `${(i - cur) * step + dragX}px 0`);
      // pushing past the first/last video also shrinks everything a touch (rubber-band feel)
      const over = dragX > cur * step ? dragX - cur * step : dragX < -(P.length - 1 - cur) * step ? -(P.length - 1 - cur) * step - dragX : 0;
      track.style.scale = over ? String(1 - Math.min(.05, over / 110 * .05)) : ""; };
    track.addEventListener("pointerdown", e => { if (e.button || !isOpen) return; const now = performance.now(); d = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, lt: now, v: 0, vy: 0, axis: null }; swiped = false; });
    track.addEventListener("pointermove", e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.axis && Math.hypot(dx, dy) > 6) { d.axis = Math.abs(dy) > Math.abs(dx) ? "y" : "x"; track.setPointerCapture(e.pointerId); track.classList.add("drag"); track.classList.toggle("pull", d.axis === "y"); }
      if (!d.axis) return; const now = performance.now(), dt = Math.max(1, now - d.lt);
      d.v = (e.clientX - d.lx) / dt; d.vy = (e.clientY - d.ly) / dt; d.lx = e.clientX; d.ly = e.clientY; d.lt = now;
      if (d.axis === "x") { dragX = band(dx * GAIN); shift(); return; }
      // pull up or down: the video follows, shrinks a little, and the backdrop thins out
      const k = lastK = dy, sc = 1 - Math.min(.3, Math.abs(k) / 1100); // pull either way: up or down
      const g = geo(); // scale around the middle (slides use a top-left origin for the open/close morph)
      slides[cur].style.transform = `translate(${dx * .5 + (1 - sc) * g.W / 2}px, ${k + (1 - sc) * g.H / 2}px) scale(${sc})`;
      const f = Math.min(1, Math.abs(k) / 420); bg.style.opacity = 1 - f * .85; back.style.opacity = foot.style.opacity = 1 - Math.min(1, f * 2.5);
      slides.forEach(o => { if (o === slides[cur]) return; o.style.opacity = .45 * (1 - Math.min(1, f * 2.5)); // neighbours drift outward as they fade
        o.style.transform = `translateX(${Math.sign(+o.dataset.i - cur) * Math.min(1, f * 1.6) * innerWidth * .18}px)`; }); });
    const release = () => { if (!d) return; const { axis, v, vy } = d, dx = dragX, s = slides[cur]; d = null; if (!axis) return; swiped = true;
      if (axis === "x") return snap(dx, v * GAIN);
      track.classList.remove("drag", "pull"); const t = s.style.transform;
      if (Math.abs(lastK) > 110 || Math.abs(vy) > .6) { return close(t, Math.sign(lastK) || Math.sign(vy)); }
      // not far enough: spring back
      s.style.transform = ""; s.animate([{ transform: t }, { transform: "none" }], SNAP);
      [bg, back, foot].forEach(e => { const f = e.style.opacity; e.style.opacity = 1; e.animate([{ opacity: f }, { opacity: 1 }], { duration: 250 }); });
      slides.forEach(o => { if (o === s) return; const t0 = o.style.transform; o.style.opacity = ""; o.style.transform = ""; if (t0) o.animate([{ transform: t0 }, { transform: "none" }], SNAP); }); };
    const snap = (dx, v) => { track.classList.remove("drag"); const W = geo().W;
      const step = W + geo().gap, proj = dx + v * THROW; // carry momentum, so a long drag or flick can pass several videos
      let n = Math.round(cur - proj / step); if (n === cur && Math.abs(dx) > W * .12) n = cur - Math.sign(dx); n = Math.max(0, Math.min(P.length - 1, n));
      dragX = 0; track.style.scale = ""; if (n !== cur) { stop(); cur = n; } layout(); };
    // trackpad / wheel scrolling
    let wt = 0, raw = 0, wv = 0, wlt = 0, edgeLock = 0, decay = 0, lastAd = 0;
    lb.addEventListener("wheel", e => { if (!isOpen) return; e.preventDefault();
      // sideways or up/down both glide through the videos continuously; snap to the nearest once scrolling stops
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 40 : 1);
      const now = performance.now(), gap = now - wlt, dt = Math.min(80, Math.max(8, gap)); wlt = now;
      // after bouncing off an end, swallow the rest of that swipe's trackpad momentum (until scrolling pauses or turns around)
      if (edgeLock) { if (gap > 180 || Math.sign(delta) !== edgeLock) edgeLock = 0; else return; }
      wv = wv * .6 + (-delta * GAIN / dt) * .4; // smoothed scroll speed, so momentum survives if the cursor leaves the window mid-swipe
      raw -= delta * GAIN; dragX = band(raw); track.classList.add("drag"); shift();
      clearTimeout(wt);
      const step = geo().W + geo().gap, past = raw > cur * step ? raw - cur * step : raw < -(P.length - 1 - cur) * step ? raw + (P.length - 1 - cur) * step : 0;
      // past the first/last video: hold the stretch while your fingers are still scrolling, but once the trackpad's
      // coasting takes over (deltas steadily shrinking) spring back right away instead of hanging at the overshoot
      const ad = Math.abs(delta); decay = past && ad < lastAd * .97 ? decay + 1 : 0; lastAd = ad;
      if (past && decay >= 4) { edgeLock = Math.sign(delta); decay = 0; raw = 0; wv = 0; snap(dragX, 0); return; }
      wt = setTimeout(() => { raw = 0; const v = wv; wv = 0; snap(dragX, v); }, 140);
    }, { passive: false });
    track.addEventListener("pointerup", release); track.addEventListener("pointercancel", release);
    // leaving the window mid-drag shouldn't kill the throw: finish with the last known speed
    track.addEventListener("lostpointercapture", release); addEventListener("pointerup", release); addEventListener("blur", release);
    };
})();
