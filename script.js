/* =========================================================
   Surprise Website — minimal edition · script.js
   👉 For each new client, only edit the CONFIG below.
   ========================================================= */
const CONFIG = {
  name: "Amaya",                       // who the surprise is for
  from: "Kavin",                       // who it's from

  introKicker: "a little something for you",
  titleTop: "Happy",
  titleBottom: "Birthday",             // Birthday, Anniversary, Graduation…
  introSub: "made with love, just for you",

  beginTitle: "where it all began",

  // Photos in images/ (square photos look best)
  // 0–2: chapter one · 3: record sleeve · 4: finale · all: memories deck
  photos: [
    { src: "images/photo-1.jpg", caption: "the day we met" },
    { src: "images/photo-2.jpg", caption: "our first trip" },
    { src: "images/photo-3.jpg", caption: "silly us" },
    { src: "images/photo-4.jpg", caption: "sunset walks" },
    { src: "images/photo-5.jpg", caption: "my favourite person" }
  ],

  song: "music/our-song.mp3",          // put your mp3 in the music folder
  songTitle: "our song",

  giftWish: "make a wish, Amaya",

  letter:
    "Happy birthday to the person who makes every day brighter, easier and so much more fun. Thank you for always being my safe place, my biggest supporter and my best friend. I hope this year gives you everything you've been wishing for. I love you more than words can say.",

  reasonsTitle: "reasons I love you",
  reasons: [
    "your smile",
    "the way you make me laugh",
    "your kindness",
    "your warm hugs",
    "the way you care about me",
    "your silly side",
    "how you always listen",
    "simply… because you're you"
  ],

  coupons: [
    { title: "one free hug", note: "valid forever" },
    { title: "movie night", note: "you pick the film" },
    { title: "breakfast in bed", note: "with pancakes" },
    { title: "dinner date", note: "anywhere you want" }
  ],

  finaleKicker: "that's all for now",
  finaleTitle: "Happy birthday,"
};

/* =========================================================
   You don't need to change anything below this line
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ACCENT = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#E5484D";
const INK = "#1D1B1F";

/* ---------- text, photos & split letters ---------- */
$$("[data-bind]").forEach((el) => (el.textContent = CONFIG[el.dataset.bind] ?? ""));
document.title = `${CONFIG.titleTop} ${CONFIG.titleBottom.toLowerCase()}, ${CONFIG.name} ♡`;
$$("[data-photo]").forEach((img) => {
  const p = CONFIG.photos[+img.dataset.photo] || CONFIG.photos[0];
  img.src = p.src; img.alt = p.caption;
});
$$("[data-cap]").forEach((c) => (c.textContent = CONFIG.photos[+c.dataset.cap]?.caption || ""));

function split(el) {
  let i = 0;
  el.innerHTML = el.textContent.split(" ").map((word) =>
    `<span class="word">${[...word].map((c) => `<span class="ch" style="--i:${i++}">${c}</span>`).join("")}</span>`
  ).join(" ");
}
$$(".split").forEach(split);

/* prepare line drawings */
$$(".draw").forEach((p, i, all) => {
  const len = Math.ceil(p.getTotalLength ? p.getTotalLength() : 1000);
  p.style.setProperty("--len", len);
  const siblings = $$(".draw", p.closest("svg"));
  p.style.setProperty("--d", siblings.indexOf(p));
});

/* ---------- navigation ---------- */
const ORDER = ["intro", "begin", "hub", "gift", "letter", "memories", "finale"];
let current = "intro";
let busy = false;
$("#dots").innerHTML = ORDER.map(() => "<i></i>").join("");

function updateChrome() {
  const idx = ORDER.indexOf(current);
  $$("#dots i").forEach((d, i) => { d.classList.toggle("on", i === idx); d.classList.toggle("done", i < idx); });
  const label = $("#" + current).dataset.label;
  $("#chapter").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(ORDER.length).padStart(2, "0")} — ${label}`;
}

function go(id, x = innerWidth / 2, y = innerHeight / 2) {
  if (busy || id === current) return;
  busy = true;
  const from = $("#" + current), to = $("#" + id);
  onEnter[id]?.();
  to.style.setProperty("--x", x + "px");
  to.style.setProperty("--y", y + "px");
  to.classList.add("entering");
  current = id;
  updateChrome();
  setTimeout(() => {
    from.classList.remove("active");
    to.classList.add("active");
    to.classList.remove("entering");
    busy = false;
  }, 1000);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-go]");
  if (b) go(b.dataset.go, e.clientX, e.clientY);
});
updateChrome();

const onEnter = {
  begin: layoutPolaroids,
  gift: resetGift,
  letter: resetLetter,
  memories: () => { selectTab("photos"); buildDeck(); },
  finale: () => [0, 500, 1000, 1600].forEach((t) =>
    setTimeout(() => burst(innerWidth * (.2 + Math.random() * .6), innerHeight * (.25 + Math.random() * .3), 60), t + 700))
};

/* ---------- 1. hold to open ---------- */
const hold = $("#holdBtn"), ring = $("#holdRing");
const RING = 339.3, HOLD_MS = 1300;
let progress = 0, pressing = false, last = 0;
function holdLoop(t) {
  const dt = t - (last || t); last = t;
  progress += (pressing ? dt / HOLD_MS : -dt / 500);
  progress = Math.max(0, Math.min(1, progress));
  ring.style.strokeDashoffset = RING * (1 - progress);
  if (progress >= 1) {
    pressing = false; hold.classList.remove("pressing");
    const r = hold.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 80);
    go("begin", r.left + r.width / 2, r.top + r.height / 2);
    setTimeout(() => { progress = 0; ring.style.strokeDashoffset = RING; }, 1200);
    last = 0; return;
  }
  if (pressing || progress > 0) requestAnimationFrame(holdLoop); else last = 0;
}
function startHold(e) { e.preventDefault(); if (current !== "intro") return; pressing = true; hold.classList.add("pressing"); $("#holdLabel").textContent = "keep holding…"; if (!last) requestAnimationFrame(holdLoop); }
function endHold() { pressing = false; hold.classList.remove("pressing"); $("#holdLabel").textContent = "hold to open"; }
hold.addEventListener("pointerdown", startHold);
["pointerup", "pointerleave", "pointercancel"].forEach((ev) => hold.addEventListener(ev, endHold));
hold.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !pressing) startHold(e); });
hold.addEventListener("keyup", endHold);

/* floating photos follow the mouse a little */
addEventListener("pointermove", (e) => {
  const dx = (e.clientX / innerWidth - .5), dy = (e.clientY / innerHeight - .5);
  $$(".float-photo").forEach((f, i) => {
    const k = i % 2 ? -26 : 26;
    f.style.marginLeft = dx * k + "px"; f.style.marginTop = dy * k + "px";
  });
});

/* ---------- 2. draggable polaroids ---------- */
const board = $("#board");
let zTop = 10, placed = false;
function layoutPolaroids() {
  if (placed) return;
  placed = true;
  requestAnimationFrame(() => {
    const W = board.clientWidth, H = board.clientHeight, pols = $$(".pola", board);
    const pw = pols[0].offsetWidth, ph = pols[0].offsetHeight;
    const spots = innerWidth < 760
      ? [[.02, .02], [.48, .22], [.12, .46]]
      : [[.1, .12], [.4, .02], [.66, .2]];
    pols.forEach((p, i) => {
      const [fx, fy] = spots[i];
      p.dataset.x = Math.min(fx * W, W - pw); p.dataset.y = Math.min(fy * H, Math.max(0, H - ph));
      p.dataset.r = [-7, 4, -3][i];
      place(p);
    });
  });
}
function place(p) { p.style.transform = `translate(${p.dataset.x}px, ${p.dataset.y}px) rotate(${p.dataset.r}deg)`; }
$$(".pola").forEach((p) => {
  let sx, sy, ox, oy, lastX;
  p.addEventListener("pointerdown", (e) => {
    p.setPointerCapture(e.pointerId); p.classList.add("dragging"); p.style.zIndex = ++zTop;
    sx = e.clientX; sy = e.clientY; ox = +p.dataset.x; oy = +p.dataset.y; lastX = e.clientX;
  });
  p.addEventListener("pointermove", (e) => {
    if (!p.classList.contains("dragging")) return;
    p.dataset.x = ox + e.clientX - sx; p.dataset.y = oy + e.clientY - sy;
    p.dataset.r = Math.max(-18, Math.min(18, (e.clientX - lastX) * 1.2)); lastX = e.clientX;
    place(p);
  });
  const up = () => {
    if (!p.classList.contains("dragging")) return;
    p.classList.remove("dragging"); p.dataset.r = (Math.random() * 10 - 5).toFixed(1);
    p.style.transition = "transform .6s var(--spring)"; place(p);
    setTimeout(() => (p.style.transition = ""), 600);
  };
  p.addEventListener("pointerup", up); p.addEventListener("pointercancel", up);
});

/* ---------- 3. record player & sound ---------- */
const song = $("#song"); song.src = CONFIG.song;
const player = $(".player"), soundBtn = $("#soundBtn");
function setSound(on) {
  soundBtn.classList.toggle("on", on);
  $("#soundLabel").textContent = on ? "sound on" : "sound off";
  player.classList.toggle("paused", !on);
  if (on) song.play().catch(() => {}); else song.pause();
}
$(".player").addEventListener("click", () => {
  if (!player.classList.contains("out")) {
    player.classList.add("out"); setSound(true);
    $("#playHint").textContent = `now playing · ${CONFIG.songTitle}`;
  } else setSound(!soundBtn.classList.contains("on"));
});
soundBtn.addEventListener("click", () => {
  const on = !soundBtn.classList.contains("on");
  if (on && !player.classList.contains("out")) player.classList.add("out");
  setSound(on);
});

/* ---------- 4. gift ---------- */
const scene = $(".gift-scene");
function resetGift() {
  scene.classList.remove("open", "blown");
  $("#wish").classList.remove("go");
  $("#giftHint").textContent = "tap the box";
}
$("#giftBox").addEventListener("click", (e) => {
  scene.classList.add("open");
  $("#giftHint").textContent = "now blow out the candle";
  burst(e.clientX, e.clientY, 70);
});
$("#cake").addEventListener("click", (e) => {
  if (!scene.classList.contains("open") || scene.classList.contains("blown")) return;
  scene.classList.add("blown");
  $("#giftHint").textContent = "♡";
  $("#wish").classList.add("go");
  burst(e.clientX, e.clientY - 60, 90);
});

/* ---------- 5. letter ---------- */
const letter = $("#letter"), paperText = $("#paperText");
paperText.innerHTML = CONFIG.letter.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
let letterTimers = [];
function resetLetter() {
  letterTimers.forEach(clearTimeout); letterTimers = [];
  letter.classList.remove("opened", "reading");
  $$(".w", paperText).forEach((w) => w.classList.remove("in"));
  $(".sign").classList.remove("in");
  $("#letterHint").textContent = "tap the envelope";
}
$("#env").addEventListener("click", () => {
  if (letter.classList.contains("opened")) return;
  letter.classList.add("opened");
  $("#letterHint").textContent = "";
  letterTimers.push(setTimeout(() => {
    letter.classList.add("reading");
    const words = $$(".w", paperText);
    words.forEach((w, i) => letterTimers.push(setTimeout(() => w.classList.add("in"), 900 + i * 75)));
    letterTimers.push(setTimeout(() => $(".sign").classList.add("in"), 1100 + words.length * 75));
  }, 700));
});

/* ---------- 6. memories ---------- */
function selectTab(name) {
  $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  $$(".pane").forEach((p) => p.classList.toggle("active", p.id === "pane-" + name));
  const t = $(`.tab[data-tab="${name}"]`), pill = $("#tabPill");
  pill.style.width = t.offsetWidth + "px";
  pill.style.transform = `translateX(${t.offsetLeft - 4}px)`;
  if (name === "reasons") showReason(0);
  if (name === "coupons") buildCoupons();
}
$$(".tab").forEach((t) => t.addEventListener("click", () => selectTab(t.dataset.tab)));

/* swipe deck */
const deck = $("#deck");
let order = [];
function buildDeck() {
  order = CONFIG.photos.map((_, i) => i);
  deck.innerHTML = order.map((i) =>
    `<div class="card" data-i="${i}"><img src="${CONFIG.photos[i].src}" alt=""><p>${CONFIG.photos[i].caption}</p></div>`).join("");
  stack();
}
function stack() {
  order.forEach((i, pos) => {
    const c = $(`.card[data-i="${i}"]`, deck);
    c.style.zIndex = 100 - pos;
    c.style.opacity = pos > 3 ? 0 : 1;
    c.style.transform = `translateY(${pos * 10}px) scale(${1 - pos * .05}) rotate(${pos ? (pos % 2 ? 3 : -3) : 0}deg)`;
  });
}
deck.addEventListener("pointerdown", (e) => {
  const card = e.target.closest(".card");
  if (!card || +card.dataset.i !== order[0]) return;
  card.setPointerCapture(e.pointerId); card.classList.add("dragging");
  const sx = e.clientX, sy = e.clientY; let dx = 0, dy = 0;
  const move = (ev) => { dx = ev.clientX - sx; dy = ev.clientY - sy; card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 14}deg)`; };
  const up = () => {
    card.removeEventListener("pointermove", move);
    card.removeEventListener("pointerup", up);
    card.removeEventListener("pointercancel", up);
    card.classList.remove("dragging");
    if (Math.abs(dx) > 90) {
      card.style.transform = `translate(${dx * 4}px, ${dy * 2}px) rotate(${dx / 6}deg)`;
      card.style.opacity = 0;
      setTimeout(() => { order.push(order.shift()); stack(); }, 350);
    } else if (Math.abs(dx) < 5 && Math.abs(dy) < 5) {
      // a tap also flips to the next photo
      card.style.transform = "translateX(-120%) rotate(-14deg)"; card.style.opacity = 0;
      setTimeout(() => { order.push(order.shift()); stack(); }, 350);
    } else stack();
  };
  card.addEventListener("pointermove", move);
  card.addEventListener("pointerup", up);
  card.addEventListener("pointercancel", up);
});

/* reasons */
let reasonIdx = 0;
function showReason(i) {
  reasonIdx = (i + CONFIG.reasons.length) % CONFIG.reasons.length;
  $("#reasonNum").textContent = `no. ${String(reasonIdx + 1).padStart(2, "0")} / ${String(CONFIG.reasons.length).padStart(2, "0")}`;
  const el = $("#reasonText");
  el.textContent = CONFIG.reasons[reasonIdx];
  split(el);
}
$("#nextReason").addEventListener("click", (e) => { showReason(reasonIdx + 1); burst(e.clientX, e.clientY, 18); });

/* scratch coupons */
let couponsBuilt = false;
function buildCoupons() {
  if (couponsBuilt) return;
  couponsBuilt = true;
  const box = $("#coupons");
  box.innerHTML = CONFIG.coupons.map((c) =>
    `<div class="coupon"><strong>${c.title}</strong><small>${c.note}</small><canvas></canvas></div>`).join("");
  requestAnimationFrame(() => $$(".coupon", box).forEach(setupScratch));
}
function setupScratch(card) {
  const cv = $("canvas", card), ctx = cv.getContext("2d"), dpr = devicePixelRatio || 1;
  const w = card.clientWidth, h = card.clientHeight;
  cv.width = w * dpr; cv.height = h * dpr; ctx.scale(dpr, dpr);
  ctx.fillStyle = INK; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(246,242,236,.08)";
  for (let x = -h; x < w; x += 14) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + h, 0); ctx.lineTo(x + h + 6, 0); ctx.lineTo(x + 6, h); ctx.fill(); }
  ctx.fillStyle = "#F6F2EC"; ctx.font = "500 12px 'DM Mono', monospace"; ctx.textAlign = "center";
  ctx.fillText("♥  LOVE COUPON  ♥", w / 2, h / 2 - 4);
  ctx.fillStyle = "rgba(246,242,236,.6)"; ctx.font = "11px 'DM Mono', monospace";
  ctx.fillText("scratch me", w / 2, h / 2 + 16);
  let down = false, moves = 0;
  const scratch = (e) => {
    if (!down) return;
    const r = cv.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000";
    ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, 20, 0, Math.PI * 2); ctx.fill();
    if (++moves % 12 === 0) check();
  };
  const check = () => {
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] === 0) clear++;
    if (clear / (d.length / 64) > .45 && !card.classList.contains("done")) {
      card.classList.add("done");
      const r = card.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 40);
    }
  };
  cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); scratch(e); });
  cv.addEventListener("pointermove", scratch);
  cv.addEventListener("pointerup", () => { down = false; check(); });
}

/* ---------- 7. finale ---------- */
$("#replay").addEventListener("click", (e) => {
  placed = false;
  go("intro", e.clientX, e.clientY);
});

/* ---------- custom cursor ---------- */
const cursor = $("#cursor");
let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
addEventListener("pointermove", (e) => {
  tx = e.clientX; ty = e.clientY;
  cursor.classList.toggle("big", !!e.target.closest("button, [data-go], .pola, .card, .env, canvas, svg[role=button]"));
});
(function follow() {
  cx += (tx - cx) * .22; cy += (ty - cy) * .22;
  cursor.style.transform = `translate(${cx}px, ${cy}px)`;
  requestAnimationFrame(follow);
})();

/* ---------- particles (hearts & sparkles) ---------- */
const fx = $("#fx"), fctx = fx.getContext("2d");
let parts = [], running = false;
function size() { fx.width = innerWidth * devicePixelRatio; fx.height = innerHeight * devicePixelRatio; }
addEventListener("resize", size); size();
function burst(x, y, n = 30) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = Math.random() * 7 + 2;
    parts.push({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, life: 0, max: 70 + Math.random() * 40,
      size: Math.random() * 10 + 6, rot: Math.random() * 6, vr: (Math.random() - .5) * .2,
      kind: Math.random() < .45 ? "heart" : Math.random() < .5 ? "line" : "dot",
      color: Math.random() < .6 ? ACCENT : INK
    });
  }
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  const d = devicePixelRatio;
  fctx.clearRect(0, 0, fx.width, fx.height);
  parts.forEach((p) => {
    p.vy += .14; p.vx *= .98; p.vy *= .98; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
    const alpha = 1 - p.life / p.max;
    fctx.save(); fctx.globalAlpha = Math.max(0, alpha); fctx.translate(p.x * d, p.y * d); fctx.rotate(p.rot);
    fctx.fillStyle = fctx.strokeStyle = p.color; fctx.lineWidth = 1.5 * d;
    if (p.kind === "heart") { fctx.font = `${p.size * d}px serif`; fctx.textAlign = "center"; fctx.fillText("♥", 0, 0); }
    else if (p.kind === "line") { fctx.beginPath(); fctx.moveTo(-p.size * d / 2, 0); fctx.lineTo(p.size * d / 2, 0); fctx.stroke(); }
    else { fctx.beginPath(); fctx.arc(0, 0, 2.2 * d, 0, 7); fctx.fill(); }
    fctx.restore();
  });
  parts = parts.filter((p) => p.life < p.max);
  if (parts.length) requestAnimationFrame(tick);
  else { running = false; fctx.clearRect(0, 0, fx.width, fx.height); }
}
/* tiny hearts on every click */
addEventListener("pointerdown", (e) => {
  if (e.target.closest("canvas, .pola, .card, #holdBtn")) return;
  burst(e.clientX, e.clientY, 6);
});
