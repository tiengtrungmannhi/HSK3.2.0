(() => {
const D = window.DATA, W = D.W;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gau = (n, cls = "gau", style = "") => `<img class="${cls}" src="../shared/gau/${n}.png" alt="" style="${style}">`;
const pic = (n) => `media/img/${n}.webp`;
const C = (i) => "c" + (i % 6);
const nl = (s) => s.replace(/\s+B：/g, "\nB：").replace(/\n/g, "<br>");

/* ---------- biểu tượng riêng ---------- */
const P = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.500 0 13"/>',
  mute: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  eye: '<path d="M2 12q10-13 20 0Q12 25 2 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  redo: '<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>', check: '<path d="M4 13l5 5L20 6"/>', cross: '<path d="M5 5l14 14M19 5L5 19"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
  tag: '<path d="M3 4h8l10 10-7 7L4 11z"/><circle cx="8" cy="9" r="1.6" fill="currentColor"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="M8 14l-2 7 6-3 6 3-2-7"/>',
  trend: '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>', route: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h8a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h8"/>',
  device: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>', one: '<circle cx="12" cy="12" r="9"/><path d="M10 9l2-2v10"/>',
  real: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5M8 11l2 2 4-4"/>',
  cold: '<path d="M12 2v20M3 7l18 10M21 7L3 17M9 3l3 3 3-3M9 21l3-3 3 3"/>',
  result: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>', think: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11l.5 2h5l.5-2a6 6 0 0 0-3-11z"/>',
  scale: '<path d="M12 4v16M6 20h12M4 8h16M4 8l-2 6h6zM20 8l-3 6h6z"/>', age: '<circle cx="12" cy="7" r="4"/><path d="M4 21q1-8 8-8t8 8"/>',
  waste: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>', star: '<path d="M12 3l2.800 5.700 6.200.9-4.500 4.4 1.1 6.2L12 17.300 6.400 20.2l1.1-6.2L3 9.600l6.2-.9z"/>',
  any: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/>',
  invite: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 7 9-7"/>',
  art: '<path d="M12 3a9 9 0 1 0 0 18c2 0 1-3 3-3h2a4 4 0 0 0 4-4c0-6-4-11-9-11z"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.500" r="1.3"/><circle cx="16" cy="10" r="1.3"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', cart: '<path d="M3 4h3l2.500 11h10L21 7H7"/><circle cx="10" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', book: '<path d="M4 5q4-2 8 1 4-3 8-1v14q-4-2-8 1-4-3-8-1zM12 6v14"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>'
};
const I = (n, s = 24) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${P[n] || P.tag}</svg>`;
/* ---------- âm thanh ---------- */
let audio = null, sfxOn = true, ctx = null;
function stopAudio() { if (audio) { audio.pause(); audio = null; } $$(".playing").forEach(x => x.classList.remove("playing")); }
function play(name, node) {
  stopAudio();
  return new Promise(res => {
    const a = audio = new Audio(`media/a/${name}.mp3`);
    node && node.classList.add("playing");
    a.onended = a.onerror = a.onpause = () => { node && node.classList.remove("playing"); res(); };
    a.play().catch(() => { node && node.classList.remove("playing"); res(); });
  });
}
function note(f, t, dur, type = "sine", vol = .12, to) {
  const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + dur);
  g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.0001, s + dur);
  o.connect(g).connect(ctx.destination); o.start(s); o.stop(s + dur);
}
function sfx(k) {
  if (!sfxOn) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (k === "ok") { note(1320, 0, .09, "square", .05); note(1760, .09, .22, "triangle"); }       /* tiếng quét mã */
    else if (k === "no") note(220, 0, .25, "sawtooth", .07, 120);
    else if (k === "coin") { note(988, 0, .08, "square", .05); note(1319, .08, .3, "square", .05); }
    else if (k === "door") { note(660, 0, .25, "sine", .1); note(880, .22, .4, "sine", .1); }
    else if (k === "page") note(420, 0, .07, "triangle", .06, 620);
    else if (k === "tick") note(900, 0, .03, "square", .03);
    else if (k === "win") [523, 659, 784, 1047].forEach((f, i) => note(f, i * .13, .35, "triangle"));
    else note(600, 0, .06, "triangle", .08);
  } catch (e) {}
}

/* ---------- xu & phản hồi ---------- */
const got = new Set();
const drawCoins = () => $("#coins").textContent = got.size * 10;
function earn(key) {
  if (got.has(key)) return;
  got.add(key); drawCoins(); setTimeout(() => sfx("coin"), 200);
  const c = el('<i class="coin">+10</i>'); $("#stage").appendChild(c); setTimeout(() => c.remove(), 1500);
}
function react(good) {
  $$(".react").forEach(x => x.remove());
  const r = gau(good ? ["thich", "votay", "mungro", "reo", "ok"][Math.random() * 5 | 0] : ["suyngam", "ngacnhien", "hoi"][Math.random() * 3 | 0], "react");
  $("#stage").appendChild(el(r)); setTimeout(() => $$(".react").forEach(x => x.remove()), 1400);
}
const right = (n) => { n && n.classList.add("good"); sfx("ok"); react(true); };
const wrong = (n) => { sfx("no"); react(false); if (n) { n.classList.remove("shake"); void n.offsetWidth; n.classList.add("shake"); } };

/* ---------- thành phần dùng chung ---------- */
function board(label = "Bảng ghi chú") {
  const w = el(`<div class="board"><div class="bbar"><b>${label}</b>${["#17362F", "#C0392B", "#25805F", "#6D4FA8"].map((c, i) => `<button class="dot${i ? "" : " on"}" data-c="${c}" style="--d:${c}" aria-label="Bút màu ${i + 1}"></button>`).join("")}<button class="bb" data-m="type">Gõ chữ</button><button class="bb" data-m="clear">Xoá</button></div><div class="sheet"><div class="btext" spellcheck="false"></div><canvas aria-label="Bảng viết tay"></canvas></div></div>`);
  const cv = $("canvas", w), text = $(".btext", w), g = cv.getContext("2d");
  let color = "#17362F", down = false;
  const size = () => { const x = cv.offsetWidth * 2, y = cv.offsetHeight * 2; if (x && y && (cv.width !== x || cv.height !== y)) { cv.width = x; cv.height = y; } };
  const xy = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = (e) => { size(); down = true; cv.setPointerCapture(e.pointerId); g.lineWidth = 8; g.lineCap = g.lineJoin = "round"; g.strokeStyle = color; const [x, y] = xy(e); g.beginPath(); g.moveTo(x, y); g.lineTo(x + .1, y); g.stroke(); };
  cv.onpointermove = (e) => { if (down) { g.lineTo(...xy(e)); g.stroke(); } };
  cv.onpointerup = cv.onpointercancel = () => down = false;
  const typing = (on) => { w.classList.toggle("typing", on); $('[data-m="type"]', w).classList.toggle("on", on); text.contentEditable = on; on ? text.focus() : text.blur(); };
  $$(".dot", w).forEach(d => d.onclick = () => { color = d.dataset.c; text.style.color = color; $$(".dot", w).forEach(x => x.classList.toggle("on", x === d)); });
  $('[data-m="type"]', w).onclick = () => typing(!w.classList.contains("typing"));
  $('[data-m="clear"]', w).onclick = () => { g.clearRect(0, 0, cv.width, cv.height); text.textContent = ""; };
  ["keydown", "keyup"].forEach(ev => w.addEventListener(ev, (e) => e.stopPropagation()));
  return w;
}
const tools = (...h) => { $("#head .tools").innerHTML = h.join(""); return $("#head .tools"); };
const tbtn = (id, label, icon, on) => `<button class="tbtn${on ? " on" : ""}" id="${id}">${icon ? I(icon, 20) : ""}<span>${label}</span></button>`;
/* Tự dịch: ẩn chữ Hán + pinyin, bấm vào câu để hiện lại */
function selfTest(target, btn, item) {
  btn.onclick = () => {
    const on = target.classList.toggle("self"); btn.classList.toggle("on", on);
    $("span", btn).textContent = on ? "Hiện chữ Hán + pinyin" : "Tự dịch";
    $$(".peek", target).forEach(x => x.classList.remove("peek"));
    if (on) target.classList.remove("hide-vi");
  };
  target.addEventListener("click", (e) => { if (!target.classList.contains("self")) return; const x = e.target.closest(item); x && x.classList.toggle("peek"); });
}
const toggle = (btn, target, cls) => btn.onclick = () => { btn.classList.toggle("on"); target.classList.toggle(cls); };

/* điền từ: chọn ô trống rồi bấm từ */
function blanks(root, answers, key) {
  const slots = $$(".slot", root), bank = $$(".bank button", root);
  let at = 0, left = slots.length;
  const focus = (i) => { at = i; slots.forEach((s, k) => s.classList.toggle("cur", k === i && !s.classList.contains("good"))); };
  slots.forEach((s, i) => s.onclick = () => focus(i));
  bank.forEach(b => b.onclick = () => {
    const s = slots[at];
    if (!s || s.classList.contains("good")) return;
    if (answers[at].split(" ").includes(b.dataset.w)) {
      s.textContent = answers[at].includes(" ") ? answers[at].replace(" ", " / ") : b.dataset.w; s.classList.remove("cur"); right(s);
      if (--left === 0) earn(key); else focus(slots.findIndex(x => !x.classList.contains("good")));
    } else wrong(s);
  });
  focus(0);
}

/* ---------- các phần của bài ---------- */
const PARTS = [
  { f: "热身", zh: "热身", vi: "Khởi động", c: "#D9692B" },
  { f: "课文1", zh: "在教室", vi: "Trong lớp học", c: "#25805F" },
  { f: "课文2", zh: "在蛋糕店", vi: "Ở cửa hàng bánh", c: "#C44E79" },
  { f: "课文3", zh: "在山上", vi: "Trên núi", c: "#2F6FAE" },
  { f: "课文4", zh: "在小明家", vi: "Ở nhà Tiểu Minh", c: "#A86C14" },
  { f: "练习", zh: "练习", vi: "Luyện tập · Chữ Hán", c: "#6D4FA8" },
  { f: "运用", zh: "运用", vi: "Vận dụng · Tổng kết", c: "#B4473A" }
];

/* chỗ trống luôn nhìn thấy được */
const U = (s) => s.replace(/\n/g, "<br>").replace(/_{2,}/g, "<u></u>");
const PU = (s) => s.replace(/\n/g, "<br>").replace(/_{2,}/g, "______");
const pyBtn = (box) => { const t = tools(tbtn("py", "Pinyin", "", true)); toggle($("#py", t), box, "hide-py"); return t; };
const nav2 = (i, n, mid = "") => `<div class="nav2"><button class="mini" id="p" ${i ? "" : "disabled"}>${I("left", 16)} Câu trước</button>${mid}<button class="mini" id="n" ${i < n - 1 ? "" : "disabled"}>Câu sau ${I("right", 16)}</button></div>`;

/* ---------- danh sách slide ---------- */
const slides = [];
const add = (type, part, title, extra = {}) => slides.push({ type, part, title, ...extra });
add("cover", 0, "");
add("goals", 0, "学习目标 · Mục tiêu bài học");
add("warm", 0, "热身 1 · Trong mỗi tranh có giống nhau không?");
add("self", 0, "热身 2 · Nói về bản thân bạn");
let wi = 0;
for (let n = 1; n <= 4; n++) {
  const t = D.TEXTS[n], count = t.words.split(" ").length, start = wi;
  add("intro", n, "", { n, start, count });
  add("cards", n, `生词 · Từ mới bài khoá ${n}`, { start, count });
  for (let k = 0; k < count; k++) add("word", n, "生词 · " + W[start + k].h, { i: start + k, no: k + 1, count });
  wi += count;
  add("listen", n, `听一听 · Nghe trước khi đọc (bài ${n})`, { n });
  add("text", n, `课文 ${n} · ${t.title}`, { n });
  add("qa", n, `回答问题 · Hiểu bài khoá ${n}`, { n });
  add("retell", n, `复述 · Kể lại bài khoá ${n}`, { n });
  if (n <= 2) {
    const g = n - 1;
    add("gram", n, "语言点 · " + D.GRAM[g].title, { g });
    add("pics", n, "看图说句子 · " + D.GRAM[g].title, { g });
    add("gramx", n, "练一练 · " + D.GRAM[g].title, { g });
  }
  if (n === 3) {
    add("compare", n, "比一比 · 越来越 — 越 A 越 B");
    add("choose", n, "做一做 · 越来越 hay 越…越…?");
  }
}
add("read", 5, "朗读 · Đọc to cụm từ và câu");
add("fill", 5, "选词填空 (1)", { k: 0 });
add("fill", 5, "选词填空 (2)", { k: 1 });
D.DIALOG.forEach((_, k) => add("dialog", 5, `看图完成对话 (${k + 1}/${D.DIALOG.length}) · Hoàn thành hội thoại`, { k }));
add("bookqa", 5, "根据课文回答问题 (1)", { k: 0 });
add("bookqa", 5, "根据课文回答问题 (2)", { k: 1 });
add("cloze", 5, "复习课文 1 · Điền vào đoạn văn");
add("tf", 5, "判断对错 · Đúng hay sai?");
add("order", 5, "组句 · Sắp xếp thành câu");
add("spin", 5, "转盘 · Vòng quay nói");
add("translate", 5, "翻译 · Luyện dịch Việt → Trung");
add("hanzi", 5, "汉字知识 · 形声字 Chữ hình thanh");
add("newword", 5, "旧字新词 · Chữ cũ ghép từ mới");
add("pair", 6, "双人活动 · Làm thế có tốt không? Vì sao?");
add("group", 6, "小组活动 · Mình có giống bạn không?");
add("saying", 6, "俗语 · 三人行，必有我师");
add("review", 6, "总复习 · Bảng từ vựng (13 từ)");
add("score", 6, "小结 · Tổng kết buổi học");
add("bye", 6, "");

let cur = 0, cleanup = null;
const body = $("#slide");
const R = {
  cover() {
    body.innerHTML = `<div class="cover">
      <div class="blackboard"><small>HSK 标准教程 3 · 第 9 课</small><h1><span>她的汉语说得</span><span>跟中国人一样好</span></h1><p class="py">Tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo</p><p>Cô ấy nói tiếng Trung hay như người Trung Quốc</p>
        <button class="big" id="go">${I("book", 30)} Vào bài học</button></div>
      <div class="coverside"><img class="wide" src="${pic("cover3")}" alt=""><img src="${pic("cover1")}" alt=""><img src="${pic("cover2")}" alt=""></div>
      ${gau("chao", "covergau")}</div>`;
    $("#go").onclick = () => { sfx("door"); go(1); };
  },
  goals() {
    const rows = [["Dùng đúng 13 từ mới của bài", "book"], ["So sánh bằng nhau: A 跟 B 一样（好）", "scale"], ["Diễn đạt “càng … càng …” với 越 A 越 B", "trend"], ["Khen, trấn an, hỏi thăm bạn bè bằng tiếng Trung", "chat"]];
    body.innerHTML = `<div class="goals"><div class="list">${rows.map(([t, ic], i) => `<button class="goal ${C(i)}">${I(ic, 36)}<span>${t}</span><i class="tick">${I("check", 30)}</i></button>`).join("")}</div>
      <div class="gside"><img src="${pic("read")}" alt=""><p>Trong lớp bạn, ai nói tiếng Trung hay nhất?<br><span class="zh">你们班谁的汉语说得最好？</span></p></div></div>`;
    $$(".goal", body).forEach(b => b.onclick = () => { b.classList.toggle("on"); sfx("tick"); if ($$(".goal.on", body).length === rows.length) earn("goals"); });
  },
  warm() {
    body.innerHTML = `<div class="warm">${D.WARM.map(([im, h, p, s, sp], i) => `<button class="wp ${C(i)}"><img src="${pic(im)}" alt=""><b><span class="zh">${h}</span><small class="py">${p}</small></b>
      <div class="ans"><span class="ask zh">一样吗？ <u></u></span><span class="sol"><span class="zh">${s}</span><small class="py">${sp}</small></span></div></button>`).join("")}</div>`;
    const t = pyBtn($(".warm", body));
    $$(".wp", body).forEach(b => b.onclick = () => { b.classList.toggle("open"); sfx("tick"); if ($$(".wp.open", body).length === D.WARM.length) earn("warm"); });
  },
  self() {
    body.innerHTML = `<div class="self2"><div class="opts">${D.SELF_OPT.map((o, i) => `<button class="zh ${C(i)}">${o}</button>`).join("")}</div>
      <div class="srows">${D.SELF.map(([h, p], i) => `<button class="srow ${C(i)}${i ? "" : " cur"}"><span class="q"><span class="zh">${h}</span><small class="py">${p}</small></span><span class="gap zh"></span><b class="zh">。</b></button>`).join("")}</div></div>`;
    const t = pyBtn($(".self2", body));
    const rows = $$(".srow", body);
    let at = 0;
    const focus = (i) => { at = i; rows.forEach((r, k) => r.classList.toggle("cur", k === i)); };
    rows.forEach((r, i) => r.onclick = () => focus(i));
    $$(".opts button", body).forEach(b => b.onclick = () => {
      $(".gap", rows[at]).textContent = b.textContent; rows[at].classList.add("done"); sfx("tick");
      const next = rows.findIndex(r => !r.classList.contains("done"));
      if (next < 0) earn("self"); else focus(next);
    });
  },
  intro(s) {
    const p = PARTS[s.part], t = D.TEXTS[s.n];
    body.innerHTML = `<div class="intro"><div class="inside"><div class="fno">课文 ${s.n}</div><div class="zh fz">${p.zh}</div><h2>${p.vi}</h2>
        <div class="chips">${W.slice(s.start, s.start + s.count).map((w, i) => `<span class="zh ${C(i)}">${w.h}</span>`).join("")}</div>
        <button class="big" id="enter">Bắt đầu ${I("right", 26)}</button></div>
      <div class="fscene"><img src="${pic(t.img)}" alt="">${gau(["vaytay", "reo", "quyettam", "cuoivay"][s.n - 1])}</div></div>`;
    $("#enter").onclick = () => go(cur + 1);
    setTimeout(() => sfx("door"), 150);
  },
  cards(s) {
    const list = W.slice(s.start, s.start + s.count);
    body.innerHTML = `<div class="shelf n${s.count}">${list.map((w, k) => `<div class="tagcard ${C(k)}" tabindex="0" role="button" data-i="${s.start + k}"><i class="hole"></i>
        <div class="front"><span class="zh">${w.h}</span><span class="py">${w.p}</span></div><div class="back"><img src="${pic(w.img)}" alt=""><b>${w.vi}</b><small>${w.pos} · Hán Việt: ${w.hv}</small></div>
        <button class="spk" aria-label="Nghe">${I("sound", 24)}</button></div>`).join("")}</div>`;
    const t = tools(tbtn("all", "Nghe cả bảng", "play"), tbtn("flip", "Lật hết", "redo"), tbtn("py", "Pinyin", "", true), tbtn("hz", "Chữ Hán", "", true));
    const seen = new Set(), shelf = $(".shelf", body);
    let run = 0;
    $$(".tagcard", body).forEach((c) => {
      const i = +c.dataset.i;
      c.onclick = (e) => { if (e.target.closest(".spk")) { play("w" + i, c); return; } c.classList.toggle("turn"); sfx("tick"); seen.add(i); if (seen.size === s.count) earn("cards" + s.part); };
    });
    $("#all", t).onclick = async () => { const me = ++run; for (const c of $$(".tagcard", body)) { if (me !== run || !c.isConnected) return; await play("w" + c.dataset.i, c); await new Promise(r => setTimeout(r, 400)); } };
    $("#flip", t).onclick = () => $$(".tagcard", body).forEach(c => c.classList.toggle("turn"));
    toggle($("#py", t), shelf, "hide-py"); toggle($("#hz", t), shelf, "hide-zh");
    cleanup = () => run++;
  },
  word(s) {
    const w = W[s.i];
    body.innerHTML = `<div class="word">
      <section class="wl">
        <div class="wcard"><div class="wthumb"><img src="${pic(w.img)}" alt=""></div><div class="wmain"><span class="zh">${w.h}</span><span class="py">${w.p}</span></div><button class="spk" id="say" aria-label="Nghe">${I("sound", 28)}</button>
          <p><b>${w.vi}</b><small>${w.pos} · Hán Việt: ${w.hv}</small></p></div>
        <div class="chartabs">${w.chars.map(([c]) => `<button class="zh">${c}</button>`).join("")}</div>
        <div class="charbox"></div>
      </section>
      <section class="wm"><div class="wmid">
        <h3>Cụm hay dùng</h3><div class="coll">${w.coll.map(([h, p, v], i) => `<div class="ex ${C(i)}"><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span></div>`).join("")}</div>
        <div class="wboard"></div>
        <h3>Câu hỏi vận dụng</h3><div class="wqs">${(w.qs || []).map(([h, p, v], i) => `<div class="wq ${C(i + 1)}"><b>${i + 1}</b><div><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span><span class="wans">回答：<u></u></span></div></div>`).join("")}</div></div><div class="wex">
        <h3>Ví dụ</h3><div class="exs">${w.ex.map(([h, p, v], i) => `<div class="ex line ${C(i + 3)}"><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span><span class="deco"><img src="${pic(`ex${s.i}_${i}`)}" alt=""></span></div>`).join("")}</div>
      </div></section></div>`;
    $(".wboard", body).appendChild(board("Bảng"));
    const t = tools(`<span class="count">Từ ${s.no}/${s.count}</span>`, tbtn("py", "Pinyin", "", true), tbtn("self", "Tự dịch", "eye"));
    const wm = $(".wm", body);
    toggle($("#py", t), wm, "hide-py"); selfTest(wm, $("#self", t), ".ex");
    $("#say").onclick = (e) => play("w" + s.i, e.currentTarget);
    const show = (k) => {
      const [c, parts, memo] = w.chars[k], g = D.GIF[c], box = $(".charbox", body);
      $$(".chartabs button", body).forEach((b, j) => b.classList.toggle("on", j === k));
      box.innerHTML = `<div class="grid">${g ? `<video src="media/gif/${g}.mp4" poster="media/gif/${g}.jpg" muted playsinline autoplay></video>` : `<span class="zh glyph">${c}</span>`}</div>
        <div class="gbtns">${g ? `<button class="mini" id="again">${I("redo", 18)} Xem nét</button>` : ""}<button class="mini" id="trace">${I("pen", 18)} Tự tô</button>${parts.length ? `<button class="mini" id="join">Ghép bộ</button>` : ""}</div>
        ${parts.length ? `<div class="puzzle">${parts.map(([p, m], j) => `<span class="pz ${C(j + k)}"><b class="zh">${p}</b><small>${m}</small></span>`).join("")}<span class="pz res"><b class="zh">${c}</b></span></div>` : `<div class="puzzle"><span class="whole">Chữ nguyên · không tách bộ</span></div>`}
        <p class="memo"><b>Cách nhớ:</b> ${memo}</p>`;
      const grid = $(".grid", box), v = $("video", box);
      if (g) $("#again", box).onclick = () => { $$("canvas,.ghost", grid).forEach(x => x.remove()); v.style.display = ""; v.currentTime = 0; v.play(); };
      $("#trace", box).onclick = () => {
        const vv = $("video", grid); if (vv) vv.style.display = "none"; $$("canvas,.ghost,.glyph", grid).forEach(x => x.remove());
        grid.append(el(`<span class="zh ghost">${c}</span>`), el(`<canvas width="360" height="360"></canvas>`));
        const cv = $("canvas", grid), gx = cv.getContext("2d"); gx.lineWidth = 18; gx.lineCap = gx.lineJoin = "round"; gx.strokeStyle = "#D9692B";
        const xy = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 360 / r.width, (e.clientY - r.top) * 360 / r.height]; };
        let down = false;
        cv.onpointerdown = (e) => { down = true; cv.setPointerCapture(e.pointerId); gx.beginPath(); gx.moveTo(...xy(e)); };
        cv.onpointermove = (e) => { if (down) { gx.lineTo(...xy(e)); gx.stroke(); } };
        cv.onpointerup = cv.onpointercancel = () => down = false;
      };
      if (parts.length) $("#join", box).onclick = () => { $(".puzzle", box).classList.toggle("joined"); sfx("door"); };
    };
    $$(".chartabs button", body).forEach((b, k) => b.onclick = () => show(k));
    show(0);
    setTimeout(() => { if (body.contains(wm)) earn("word" + s.i); }, 4000);
  },
  listen(s) {
    body.innerHTML = `<div class="listen"><div class="radio"><div class="screen"><span class="zh">听力</span><div class="eq">${"<i></i>".repeat(14)}</div><small>Chưa nhìn chữ, nghe để tìm câu trả lời</small></div>
        <div class="player"><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Kéo để tua"><div class="time"><span id="t0">0:00</span><span id="t1">0:00</span></div>
          <div class="pbtns"><button class="mini" id="back">⟲ 5 giây</button><button class="big" id="pl"></button><button class="mini" id="fwd">5 giây ⟳</button></div>
          <button class="mini" id="st">${I("redo", 18)} Nghe lại từ đầu</button></div>${gau("kinhram")}</div>
      <div class="qs">${D.QA[s.n].map(([q, p], i) => `<div class="q ${C(i)}"><b>${i + 1}</b><span><span class="zh">${q}</span><small class="py">${p}</small></span></div>`).join("")}</div></div>`;
    pyBtn($(".qs", body));
    const sc = $(".radio", body), seek = $("#seek"), btn = $("#pl");
    stopAudio();
    const a = new Audio(`media/a/t${s.n}.mp3`);
    a.preload = "auto";
    const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
    const label = () => btn.isConnected && (btn.innerHTML = a.paused ? `${I("play", 24)} ${a.currentTime > 0 && !a.ended ? "Nghe tiếp" : "Nghe"}` : `${I("pause", 24)} Tạm dừng`);
    const draw = () => { if (!seek.isConnected) return; const d = a.duration || 0; seek.value = d ? Math.round(a.currentTime / d * 1000) : 0; seek.style.setProperty("--p", seek.value / 10 + "%"); $("#t0").textContent = mmss(a.currentTime); $("#t1").textContent = mmss(d); };
    const start = () => { if (audio !== a) stopAudio(); audio = a; a.play().catch(() => {}); };
    const jump = (x) => { if (a.duration) a.currentTime = Math.max(0, Math.min(a.duration - .05, x)); draw(); };
    a.onloadedmetadata = a.ontimeupdate = draw;
    a.onplay = () => { sc.classList.add("playing"); label(); };
    a.onpause = () => { sc.classList.remove("playing"); label(); };
    a.onended = () => { sc.classList.remove("playing"); label(); earn("listen" + s.n); };
    btn.onclick = () => a.paused ? start() : a.pause();
    $("#back").onclick = () => jump(a.currentTime - 5);
    $("#fwd").onclick = () => jump(a.currentTime + 5);
    $("#st").onclick = () => { jump(0); start(); };
    seek.oninput = () => jump(seek.value / 1000 * (a.duration || 0));
    seek.onkeydown = (e) => e.stopPropagation();
    label();
    cleanup = () => a.pause();
  },
  text(s) {
    const t = D.TEXTS[s.n], who = [...new Set(t.lines.map(l => l[0]))];
    body.innerHTML = `<div class="text"><aside><div class="cast n${t.cast.length}${who[0] ? "" : " mono"}">${t.cast.map((c, i) => `<figure style="flex:${t.ar[i]} 1 0"><img src="${pic(c)}" alt=""></figure>`).join("")}</div>
        ${who[0] ? `<div class="names ${t.nm}">${who.map((w, i) => `<span class="zh ${i ? "w1" : "w0"}">${w}</span>`).join("")}</div>` : ""}<p class="zh">${t.title}</p><small>${t.vi}</small>
        <button class="big" id="all">${I("play", 22)} Nghe cả bài</button>
        <div class="roles"><small>Đóng vai (che lời):</small>${who.map(w => `<button class="mini zh mask" data-w="${w}">${w}</button>`).join("")}</div></aside>
      <div class="talk">${t.lines.map((l, i) => `<div class="row ${l[0] !== who[0] ? "r" : ""}"><span class="who zh ${l[0] === who[0] ? "w0" : "w1"}">${l[0]}</span>
        <div class="bub line ${l[0] === who[0] ? "c1" : "c0"}" tabindex="0" data-w="${l[0]}"><span class="zh">${l[1]}</span><span class="py">${l[2]}</span><span class="vi">${l[3]}</span></div></div>`).join("")}</div></div>`;
    const tl = tools(tbtn("py", "Pinyin", "", true), tbtn("vi", "Nghĩa", "", true), tbtn("self", "Tự dịch", "eye"));
    const talk = $(".talk", body), bubs = $$(".bub", body), heard = new Set();
    let run = 0;
    toggle($("#py", tl), talk, "hide-py"); toggle($("#vi", tl), talk, "hide-vi"); selfTest(talk, $("#self", tl), ".bub");
    bubs.forEach((b, i) => b.onclick = () => { run++; b.classList.remove("masked"); play(`t${s.n}_${i}`, b); heard.add(i); if (heard.size === bubs.length) earn("text" + s.n); });
    $("#all").onclick = async () => { const me = ++run; for (let i = 0; i < bubs.length; i++) { if (me !== run || !bubs[i].isConnected) return; await play(`t${s.n}_${i}`, bubs[i]); await new Promise(r => setTimeout(r, 350)); } if (me === run) earn("text" + s.n); };
    $$(".mask", body).forEach(m => m.onclick = () => { m.classList.toggle("on"); bubs.filter(b => b.dataset.w === m.dataset.w).forEach(b => b.classList.toggle("masked", m.classList.contains("on"))); });
    cleanup = () => run++;
  },
  qalist(list, key) {
    body.innerHTML = `<div class="qa">${list.map(([q, qp, a, ap], i) => `<div class="qacard ${C(i * 2)}"><div class="q"><b>问</b><span><span class="zh">${q}</span><small class="py">${qp}</small></span></div>
      <button class="a"><b>答</b><span class="blank"><u></u><em>Bấm để xem đáp án</em></span><span class="sol"><span class="zh">${a}</span>${ap ? `<small class="py">${ap}</small>` : ""}</span></button></div>`).join("")}</div>`;
    pyBtn($(".qa", body));
    const seen = new Set();
    $$(".qa .a", body).forEach((b, i) => b.onclick = () => { b.classList.toggle("open"); sfx("tick"); seen.add(i); if (seen.size === list.length) earn(key); });
  },
  qa(s) { R.qalist(D.QA[s.n], "qa" + s.n); },
  bookqa(s) { R.qalist(D.BOOKQA.slice(s.k * 3, s.k * 3 + 3), "bookqa" + s.k); },
  retell(s) {
    const [who, start, keys] = D.RETELL[s.n];
    body.innerHTML = `<div class="retell"><div class="rl"><div class="sc"><img src="${pic(D.TEXTS[s.n].img)}" alt=""></div><p>Kể lại bằng giọng của <b class="zh">${who}</b></p><div class="timer"><b id="sec">60</b><button class="mini" id="run">Bấm giờ</button></div></div>
      <div class="rr"><p class="zh starter">${start}<u></u></p><div class="keys">${keys.split("|").map((k, i) => `<button class="zh ${C(i)}">${k}</button>`).join("")}</div></div></div>`;
    $(".rr", body).appendChild(board("Nháp ý"));
    $$(".keys button", body).forEach(b => b.onclick = () => { b.classList.toggle("used"); sfx("tick"); if (!$$(".keys button:not(.used)", body).length) earn("retell" + s.n); });
    let iv = 0;
    $("#run").onclick = () => { clearInterval(iv); let n = 60; $("#sec").textContent = n; iv = setInterval(() => { $("#sec").textContent = --n; if (n <= 0) { clearInterval(iv); sfx("win"); } }, 1000); };
    cleanup = () => clearInterval(iv);
  },
  gram(s) {
    const g = D.GRAM[s.g];
    body.innerHTML = `<div class="gram n${g.uses.length}">${g.uses.map(([name, form, ex], i) => `<div class="use ${C(i + s.g)}"><div class="uh"><b>${name}</b><span class="form zh">${form}</span></div>
      <div class="lines">${ex.map(([h, p, v]) => `<div class="line"><span class="zh">${h}</span><span class="py">${p}</span><span class="vi">${v}</span></div>`).join("")}</div></div>`).join("")}</div>`;
    const t = tools(tbtn("py", "Pinyin", "", true), tbtn("self", "Tự dịch", "eye"));
    const box = $(".gram", body);
    toggle($("#py", t), box, "hide-py"); selfTest(box, $("#self", t), ".line");
  },
  pics(s) {
    const frame = ["______跟______一样______。", "越______越______。"][s.g];
    body.innerHTML = `<div class="picsay">${D.PICS[s.g].map(([im, hint, a, p], i) => `<button class="ps ${C(i)}"><img src="${pic(im)}" alt=""><span class="info"><small class="zh">${hint}</small>
      <span class="ask zh">${U(frame)}</span><span class="sol"><span class="zh">${a}</span><small class="py">${p}</small></span></span></button>`).join("")}</div>`;
    pyBtn($(".picsay", body));
    $$(".ps", body).forEach(b => b.onclick = () => { b.classList.toggle("open"); sfx("tick"); if ($$(".ps.open", body).length === D.PICS[s.g].length) earn("pics" + s.g); });
  },
  gramx(s) {
    const g = D.GRAM[s.g];
    body.innerHTML = `<div class="gramx">${g.practice.map(([q, qp, a, ap], i) => `<div class="gx ${C(i + s.g)}"><b>${i + 1}</b><div><p class="zh">${U(q)}</p><small class="py">${PU(qp)}</small></div><button class="ansbtn"><span class="blank"><em>Đáp án mẫu</em></span><span class="sol"><span class="zh">${a}</span><small class="py">${ap}</small></span></button></div>`).join("")}</div>`;
    pyBtn($(".gramx", body));
    const seen = new Set();
    $$(".ansbtn", body).forEach((b, i) => b.onclick = () => { b.classList.toggle("open"); sfx("tick"); seen.add(i); if (seen.size === g.practice.length) earn("gramx" + s.g); });
  },
  compare() {
    const c = D.COMPARE;
    body.innerHTML = `<div class="compare"><div class="same c4"><b>Giống nhau</b><span>${c.same[0]}</span><p class="zh">${c.same[1]}</p></div>
      <table><tr><th>Khác nhau</th>${c.cols.map(x => `<th class="zh">${x}</th>`).join("")}</tr>${c.diff.map(([k, a, b]) => `<tr><td><b>${k}</b></td><td class="zh">${a}</td><td class="zh">${b}</td></tr>`).join("")}</table></div>`;
  },
  choose() {
    body.innerHTML = `<div class="choose">${D.CHOOSE.map(([q, p], i) => `<div class="cq ${C(i)}"><span class="qq"><span class="zh">${U(q)}</span><small class="py">${PU(p)}</small></span><span class="two">${["越来越", "越…越…"].map(w => `<button class="zh" data-w="${w}">${w}</button>`).join("")}</span></div>`).join("")}</div>`;
    pyBtn($(".choose", body));
    let left = D.CHOOSE.length;
    $$(".cq", body).forEach((row, i) => $$("button", row).forEach(b => b.onclick = () => {
      if (row.classList.contains("done")) return;
      if (b.dataset.w !== D.CHOOSE[i][2]) { b.classList.add("bad"); wrong(row); return; }
      right(b); row.classList.add("done");
      $$(".qq .zh u", row).forEach(u => { u.textContent = b.dataset.w === "越来越" ? "越来越" : "越"; u.classList.add("filled"); });
      if (!--left) earn("choose");
    }));
  },
  read() {
    body.innerHTML = `<div class="readq">${D.READ.map(([w, rows], i) => `<div class="rd ${C(i)}"><h3 class="zh">${w}</h3>${rows.map(([h, p], j) => `<button data-a="r${i}_${j}"><span class="zh">${h}</span><span class="py">${p}</span></button>`).join("")}</div>`).join("")}</div>`;
    const t = tools(tbtn("all", "Nghe lần lượt", "play"), tbtn("py", "Pinyin", "", true));
    const box = $(".readq", body), bs = $$(".rd button", body), heard = new Set();
    let run = 0;
    toggle($("#py", t), box, "hide-py");
    bs.forEach((b, i) => b.onclick = () => { run++; play(b.dataset.a, b); heard.add(i); if (heard.size >= 10) earn("read"); });
    $("#all", t).onclick = async () => { const me = ++run; for (const b of bs) { if (me !== run || !b.isConnected) return; await play(b.dataset.a, b); await new Promise(r => setTimeout(r, 900)); } if (me === run) earn("read"); };
    cleanup = () => run++;
  },
  fill(s) {
    const [bank, qs] = D.FILL[s.k];
    body.innerHTML = `<div class="fill"><div class="bank">${bank.split(" ").map((w, i) => `<button class="zh ${C(i)}" data-w="${w}">${w}</button>`).join("")}</div>
      <ol class="rows k${s.k}">${qs.map(([q, p]) => `<li><span class="zh">${q.replace(/\n/g, "<br>").replace("______", '<button class="slot" aria-label="Ô trống"></button>')}</span><small class="py">${PU(p)}</small></li>`).join("")}</ol></div>`;
    pyBtn($(".fill", body));
    blanks(body, qs.map(q => q[2]), "fill" + s.k);
  },
  dialog(s) {
    const [im, lines] = D.DIALOG[s.k];
    let n = 0;
    body.innerHTML = `<div class="dlg"><img src="${pic(im)}" alt=""><div class="dl">${lines.map(([who, q, p, a], i) => `<div class="dline ${C(who === "A" ? 1 : 0)}"><b>${who}</b><div><span class="zh">${q.replace("______", a ? `<button class="hole2" data-a="${a}" aria-label="Chỗ trống ${++n}"></button>` : "")}</span><small class="py">${PU(p)}</small></div></div>`).join("")}
      <div class="dtools"><span>Nói miệng trước, rồi bấm vào chỗ trống để xem đáp án.</span><button class="mini solid" id="allans">${I("eye", 16)} Hiện hết đáp án</button></div></div></div>`;
    pyBtn($(".dlg", body));
    const holes = $$(".hole2", body);
    const done = () => { if (holes.every(h => h.textContent)) earn("dialog" + s.k); };
    holes.forEach(h => h.onclick = () => { h.textContent = h.textContent ? "" : h.dataset.a; sfx("tick"); done(); });
    $("#allans").onclick = () => { holes.forEach(h => h.textContent = h.dataset.a); done(); };
  },
  cloze() {
    const txt = D.CLOZE.text.replace(/\{(\d)\}/g, '<button class="slot" aria-label="Ô trống"></button>');
    body.innerHTML = `<div class="fill"><div class="bank">${shuffle(D.CLOZE.ans).map((w, i) => `<button class="zh ${C(i)}" data-w="${w}">${w}</button>`).join("")}</div><div class="parag zh">${txt}</div></div>`;
    blanks(body, D.CLOZE.ans, "cloze");
  },
  tf() {
    let i = 0, ok = 0, showPy = true; const done = new Set();
    const t = tools(tbtn("py", "Pinyin", "", true));
    const draw = () => {
      const [q, p, a, why] = D.TF[i];
      body.innerHTML = `<div class="tf ${showPy ? "" : "hide-py"}"><div class="prog">${D.TF.map((_, k) => `<i class="${done.has(k) ? "done" : k === i ? "cur" : ""}"></i>`).join("")}</div><div class="card ${C(i)}"><p class="zh">${q}</p><span class="py">${p}</span><small id="why">${done.has(i) ? "Đúng! " + why : ""}</small></div>
        <div class="two"><button class="yes" data-v="1">${I("check", 40)}<span class="zh">对</span></button><button class="no" data-v="0">${I("cross", 40)}<span class="zh">错</span></button></div>
        ${nav2(i, D.TF.length, `<b>${ok}/${D.TF.length}</b>`)}</div>`;
      $$(".two button", body).forEach(b => b.onclick = () => {
        if (done.has(i)) return;
        if (!!+b.dataset.v === a) { right(b); done.add(i); ok++; $("#why").textContent = "Đúng! " + why; $(".nav2 b", body).textContent = `${ok}/${D.TF.length}`; if (ok === D.TF.length) earn("tf"); }
        else wrong(b);
      });
      $("#p").onclick = () => { i--; draw(); }; $("#n").onclick = () => { i++; draw(); };
    };
    $("#py", t).onclick = () => { showPy = !showPy; $("#py", t).classList.toggle("on", showPy); $(".tf", body).classList.toggle("hide-py", !showPy); };
    draw();
  },
  order() {
    let i = 0; const done = new Set();
    const draw = () => {
      const [vi, ...p] = D.ORDER[i], picked = [];
      let mix = shuffle(p.map((_, k) => k)); if (mix.every((k, n) => k === n)) mix.reverse();
      body.innerHTML = `<div class="order"><div class="prog">${D.ORDER.map((_, k) => `<i class="${done.has(k) ? "done" : k === i ? "cur" : ""}"></i>`).join("")}</div><p class="vi">${vi}</p><div class="line"><span class="ph">Bấm các mảnh bên dưới theo đúng thứ tự: <u></u></span></div>
        <div class="pool">${mix.map(k => `<button class="zh ${C(k + i)}" data-k="${k}">${p[k]}</button>`).join("")}</div>
        ${nav2(i, D.ORDER.length, `<button class="mini" id="u">${I("redo", 16)} Gỡ mảnh cuối</button>`)}</div>`;
      const line = $(".order .line", body), empty = line.innerHTML, show = () => line.innerHTML = picked.length ? picked.map(k => `<span class="zh ${C(k + i)}">${p[k]}</span>`).join("") : empty;
      $$(".pool button", body).forEach(b => b.onclick = () => {
        picked.push(+b.dataset.k); b.disabled = true; show(); sfx("tick");
        if (picked.length < p.length) return;
        if (picked.map(k => p[k]).join("") === p.join("")) { right(line); line.appendChild(el('<b class="zh">。</b>')); done.add(i); if (done.size === D.ORDER.length) earn("order"); } else wrong(line);
      });
      $("#u").onclick = () => { if (!picked.length || line.classList.contains("good")) return; const k = picked.pop(); $(`.pool button[data-k="${k}"]`, body).disabled = false; show(); };
      $("#p").onclick = () => { i--; draw(); }; $("#n").onclick = () => { i++; draw(); };
    };
    draw();
  },
  spin() {
    const n = D.SPIN.length, cs = ["#FFDFC7", "#D3EFE0", "#FFEFB5", "#E5DDF7", "#D5EAFA", "#FADDE8", "#DFF0CE", "#F4E3CC"];
    body.innerHTML = `<div class="spin"><div class="wheelbox"><i class="pin"></i><div class="wheel" style="background:conic-gradient(${cs.map((c, i) => `${c} ${i * 360 / n}deg ${(i + 1) * 360 / n}deg`).join(",")})">${D.SPIN.map(([k], i) => `<span class="zh" style="transform:rotate(${(i + .5) * 360 / n}deg)"><em>${k}</em></span>`).join("")}</div><button class="hub" id="sp">Quay</button></div>
      <div class="prompt"><small>Quay để nhận câu hỏi. Trả lời ít nhất 2 câu, có dùng từ mới.</small><h3 class="zh" id="pk">？</h3><p class="zh" id="pt">按“Quay”开始！</p><p class="zh ansline">我的回答：<u></u></p></div></div>`;
    let deg = 0, turns = 0, timer = 0, tick = 0;
    $("#sp").onclick = () => {
      const k = Math.random() * n | 0;
      deg += 1800 + ((360 - (k + .5) * 360 / n) - (deg % 360) + 360) % 360;
      $(".wheel", body).style.transform = `rotate(${deg}deg)`;
      let c = 0; clearInterval(tick); tick = setInterval(() => { sfx("tick"); if (++c > 22) clearInterval(tick); }, 130);
      clearTimeout(timer); timer = setTimeout(() => { $("#pk").textContent = D.SPIN[k][0]; $("#pt").textContent = D.SPIN[k][1]; sfx("win"); if (++turns >= 3) earn("spin"); }, 3300);
    };
    cleanup = () => { clearInterval(tick); clearTimeout(timer); };
  },
  translate() {
    const seen = new Set();
    const list = () => {
      body.innerHTML = `<ol class="tlist">${D.DICH.map(([v], k) => `<li><button data-k="${k}" class="${seen.has(k) ? "done" : ""}">${k + 1}. ${v}</button></li>`).join("")}</ol>`;
      $$(".tlist button", body).forEach(b => b.onclick = () => ticket(+b.dataset.k));
    };
    const ticket = (k) => {
      const [v, h, p] = D.DICH[k];
      body.innerHTML = `<div class="tticket"><small>Câu ${k + 1}/${D.DICH.length}</small><p class="v">${v}</p><div class="a"><span class="blank"><u></u></span><span class="sol"><span class="zh">${h}</span><span class="py">${p}</span></span></div>
        <div class="nav2"><button class="mini" id="p" ${k ? "" : "disabled"}>${I("left", 16)} Câu trước</button><button class="mini solid" id="s">${I("eye", 16)} Đáp án mẫu</button><button class="mini" id="n" ${k < D.DICH.length - 1 ? "" : "disabled"}>Câu sau ${I("right", 16)}</button><button class="mini" id="l">Cả danh sách</button></div></div>`;
      $(".tticket", body).appendChild(board("Học sinh dịch"));
      $("#s").onclick = () => { $(".tticket .a", body).classList.toggle("open"); seen.add(k); if (seen.size === D.DICH.length) earn("translate"); };
      $("#p").onclick = () => ticket(k - 1); $("#n").onclick = () => ticket(k + 1); $("#l").onclick = list;
    };
    list();
  },
  hanzi() {
    const rows = D.XINGSHENG;
    const table = (list, k) => `<table><tr><th>Chữ Hán</th><th>Đọc là</th><th>Phần thanh (gợi âm)</th><th>Phần hình (gợi nghĩa)</th></tr>${list.map(([c, p, s, x], i) => `<tr data-k="${k}${i}"><td class="zh big1">${c}</td><td>${p}</td><td class="zh"><button class="reveal" data-a="${s}"></button></td><td class="zh"><button class="reveal" data-a="${x}"></button></td></tr>`).join("")}</table>`;
    body.innerHTML = `<div class="hanzi"><div class="note c1"><img src="${pic("teacher")}" alt=""><p>Khoảng <b>70%</b> chữ Hán hiện đại là chữ hình thanh: một phần gợi <b>nghĩa</b> (形旁), một phần gợi <b>âm đọc</b> (声旁).</p></div>
      <div class="tbls"><h3><span class="zh">左形右声</span> · nghĩa bên trái, âm bên phải</h3>${table(rows.slice(0, 2), "a")}<h3><span class="zh">右形左声</span> · nghĩa bên phải, âm bên trái</h3>${table(rows.slice(2), "b")}</div></div>`;
    $$(".reveal", body).forEach(b => b.onclick = () => { b.textContent = b.dataset.a; b.classList.add("open"); sfx("tick"); if (!$$(".reveal:not(.open)", body).length) earn("hanzi"); });
  },
  newword() {
    body.innerHTML = `<div class="newword">${D.NEWWORD.map(([a, b, c, p, v], i) => `<button class="nw ${C(i)}"><span class="two2"><span class="zh">${a}</span><i>+</i><span class="zh">${b}</span></span><span class="down">${I("right", 44)}</span><span class="res zh"><u></u></span><span class="sol"><span class="zh">${c}</span><small class="py">${p}</small><b>${v}</b></span></button>`).join("")}</div>`;
    $$(".nw", body).forEach(b => b.onclick = () => { b.classList.toggle("open"); sfx("tick"); if ($$(".nw.open", body).length === D.NEWWORD.length) earn("newword"); });
  },
  pair() {
    body.innerHTML = `<div class="pair"><div class="ph3"><span class="zh">做法</span><span class="zh">好不好</span><span class="zh">为什么（用“越 A 越 B”）</span></div>
      <div class="pr eg"><span class="zh">很晚睡觉。<small class="py">Hěn wǎn shuìjiào.</small></span><span class="zh">不好</span><span class="zh">例：越晚睡觉，身体越不好。</span></div>
      ${D.PAIR.slice(1).map(([h, p], i) => `<div class="pr ${C(i)}"><span class="zh">${h}<small class="py">${p}</small></span><span class="yn"><button class="zh">好</button><button class="zh">不好</button></span><span class="why"><b class="zh">越</b><input class="zh" aria-label="Vế A ${i + 1}"><b class="zh">，</b><input class="zh" aria-label="Chủ ngữ ${i + 1}"><b class="zh">越</b><input class="zh" aria-label="Vế B ${i + 1}"><b class="zh">。</b></span></div>`).join("")}</div>`;
    pyBtn($(".pair", body));
    const rows = $$(".pr:not(.eg)", body);
    rows.forEach(r => $$(".yn button", r).forEach(b => b.onclick = () => { $$(".yn button", r).forEach(x => x.classList.toggle("on", x === b)); sfx("tick"); if (rows.every(x => $(".yn .on", x))) earn("pair"); }));
  },
  group() {
    body.innerHTML = `<div class="pair grp"><div class="ph3"><span class="zh">问题</span><span class="zh">他 / 她的情况</span><span class="zh">我跟他（不）一样</span><span class="zh">我的情况</span></div>
      <div class="pr eg"><span class="zh">${D.GROUP[0][0]}<small class="py">${D.GROUP[0][1]}</small></span><span class="zh">例：他 7:00 起床</span><span class="zh">我跟他不一样</span><span class="zh">我 8:00 起床</span></div>
      ${D.GROUP.slice(1).map(([h, p], i) => `<div class="pr ${C(i)}"><span class="zh">${h}<small class="py">${p}</small></span><input class="zh" aria-label="Của bạn ${i + 1}"><span class="yn"><button class="zh">一样</button><button class="zh">不一样</button></span><input class="zh" aria-label="Của tôi ${i + 1}"></div>`).join("")}</div>`;
    pyBtn($(".pair", body));
    const rows = $$(".pr:not(.eg)", body);
    rows.forEach(r => $$(".yn button", r).forEach(b => b.onclick = () => { $$(".yn button", r).forEach(x => x.classList.toggle("on", x === b)); sfx("tick"); if (rows.every(x => $(".yn .on", x))) earn("group"); }));
  },
  saying() {
    const s = D.SAYING;
    body.innerHTML = `<div class="saying"><div class="sl"><h2 class="zh">${s.h}</h2><p class="py">${s.p}</p><p class="mean">${s.vi}</p><div class="stext zh">${s.text.map(x => `<span>${x}</span>`).join("")}</div><p class="vi">${s.tvi}</p></div>
      <div class="sr2"><img src="${pic("saying")}" alt=""><p class="zh">你从朋友身上学到了什么？<br>我学到了<u></u></p></div></div>`;
    const t = tools(tbtn("vi", "Bản dịch", "eye"));
    toggle($("#vi", t), $(".saying", body), "show-vi");
    earn("saying");
  },
  review() {
    body.innerHTML = `<div class="review"></div>`;
    const t = tools(tbtn("hz", "Che chữ Hán"), tbtn("vi", "Che nghĩa"));
    const box = $(".review", body), seen = new Set();
    const row = (w, i) => `<button class="vr ${C(i)}" data-i="${i}"><b>${i + 1}</b><span class="zh">${w.h}</span><span class="py">${w.p}</span><span class="vi">${w.vi}</span></button>`;
    box.innerHTML = `<div class="col">${W.slice(0, 7).map((w, i) => row(w, i)).join("")}</div><div class="col">${W.slice(7).map((w, i) => row(w, 7 + i)).join("")}<div class="vr pn"><b></b><span class="zh">大山 · 李静</span><span class="py">Dàshān · Lǐ Jìng</span><span class="vi">tên người</span></div></div>`;
    $$("button.vr", box).forEach(r => r.onclick = () => { r.classList.add("open"); play("w" + r.dataset.i, r); seen.add(r.dataset.i); if (seen.size === W.length) earn("review"); });
    toggle($("#hz", t), box, "hide-zh"); toggle($("#vi", t), box, "hide-vi");
  },
  score() {
    const keys = [...got];
    const partOf = (k) => { const w = k.match(/^word(\d+)$/); if (w) return slides.find(x => x.type === "word" && x.i === +w[1]).part;
      const c = k.match(/^cards(\d)$/); if (c) return +c[1];
      const g = k.match(/^(gramx|pics)(\d)$/); if (g) return +g[2] + 1; const n = k.match(/^(listen|text|qa|retell)(\d)$/); if (n) return +n[2];
      if (["goals", "warm", "self"].includes(k)) return 0; if (k === "choose") return 3; if (["pair", "group", "saying", "review"].includes(k)) return 6; return 5; };
    body.innerHTML = `<div class="score"><div class="paper"><h2 class="zh">学习小结</h2><small>HSK3 · 第 9 课 · TIẾNG TRUNG CÔ MẪN NHI</small>
        ${PARTS.map((p, i) => `<div class="it"><span><b style="color:${p.c}">${p.f}</b> <span class="zh">${i > 0 && i < 5 ? p.zh : ""}</span></span><i></i><span>${keys.filter(k => partOf(k) === i).length * 10} điểm</span></div>`).join("")}
        <div class="sum"><span class="zh">一共</span><span>${got.size * 10} điểm</span></div></div>
      <div class="rside">${gau("anmung")}<p class="zh">越学越好！</p>
        <div class="hw"><b>Bài về nhà</b><span>1. Viết 3 câu với <span class="zh">跟……一样</span> và 3 câu với <span class="zh">越……越……</span>.</span><span>2. Ghi âm 1 phút: <span class="zh">我的汉语老师</span>.</span></div></div></div>`;
    sfx("win");
  },
  bye() {
    body.innerHTML = `<div class="bye">${gau("cuichao")}<div><h1 class="zh">下课了！<br>同学们，再见！</h1><p>Hẹn gặp lại ở bài sau</p><button class="big" id="re">${I("redo", 22)} Về trang đầu</button></div><img src="${pic("bye")}" alt=""></div>`;
    $("#re").onclick = () => restart();
  }
};
const HINT = { warm: "Nói trước, rồi bấm tranh để xem câu mẫu", self: "Bấm một dòng → bấm từ để điền", cards: "Bấm thẻ để lật · loa để nghe", listen: "Nghe lần 1 không nhìn chữ", text: "Bấm vào câu để nghe",
  qa: "Trả lời miệng trước, rồi bấm để xem đáp án", bookqa: "Trả lời miệng trước, rồi bấm để xem đáp án", retell: "Bấm từ khoá khi đã dùng", pics: "Nói câu theo tranh, rồi bấm để xem câu mẫu", gramx: "Học sinh nói trước, rồi mở đáp án mẫu",
  choose: "Chọn cách nói điền vào chỗ trống", read: "Bấm từng dòng để nghe và đọc theo", fill: "Bấm ô trống → bấm từ", cloze: "Bấm ô trống → bấm từ", order: "Bấm các mảnh theo thứ tự", translate: "Chọn câu để dịch",
  hanzi: "Đoán phần thanh và phần hình, rồi bấm ô để xem", newword: "Đoán từ mới, rồi bấm để xem", pair: "Chọn 好 / 不好 rồi viết lý do vào các ô gạch chân", group: "Hỏi bạn rồi ghi vào các ô gạch chân", saying: "Đọc và trả lời câu hỏi", review: "Bấm một dòng để nghe" };

function go(i) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  stopAudio(); cleanup && cleanup(); cleanup = null; $$(".react").forEach(x => x.remove()); $("#toc").hidden = true;
  cur = i;
  const s = slides[i], p = PARTS[s.part], stage = $("#stage");
  stage.style.setProperty("--f", p.c);
  stage.className = "t-" + s.type;
  $("#head .mid").innerHTML = s.title ? `<span class="chip zh">${p.f}</span><div class="ttl"><h2>${s.title}</h2><small>${HINT[s.type] || ""}</small></div><div class="tools"></div>` : `<div class="tools"></div>`;
  body.className = "";
  void body.offsetWidth; body.className = "in";
  R[s.type](s);
  $("#count").textContent = `${i + 1} / ${slides.length}`;
  $("#prevBtn").disabled = !i; $("#nextBtn").disabled = i === slides.length - 1;
  $$("#toc [data-part]").forEach((b, k) => b.classList.toggle("on", k === s.part));
  history.replaceState(null, "", "#" + (i + 1));
}
const restart = () => { got.clear(); drawCoins(); go(0); };
function fit() { const k = Math.min(innerWidth / 1600, innerHeight / 900); $("#stage").style.transform = `translate(-50%,-50%) scale(${k})`; }

$("#toc .grid2").innerHTML = PARTS.map((p, i) => `<button data-part="${i}" style="--c:${p.c}"><b class="zh">${p.f}</b><span class="zh">${i > 0 && i < 5 ? p.zh : ""}</span><small>${p.vi}</small></button>`).join("");
$$("#toc [data-part]").forEach((b, i) => b.onclick = () => { sfx("door"); go(i ? slides.findIndex(x => x.part === i) : 1); });
$("#menuBtn").onclick = () => { $("#toc").hidden = !$("#toc").hidden; sfx("tick"); };
$("#toc").onclick = (e) => { if (e.target.id === "toc") $("#toc").hidden = true; };
$(".logo").onclick = restart;
$("#menuBtn").innerHTML = I("menu", 26) + "<span>Mục lục</span>";
$("#prevBtn").innerHTML = I("left", 28); $("#nextBtn").innerHTML = I("right", 28); $("#fullBtn").innerHTML = I("full", 24);
const sfxIcon = () => $("#sfxBtn").innerHTML = I(sfxOn ? "sound" : "mute", 24);
$("#sfxBtn").onclick = () => { sfxOn = !sfxOn; sfxIcon(); }; sfxIcon();
$("#prevBtn").onclick = () => { sfx("page"); go(cur - 1); };
$("#nextBtn").onclick = () => { sfx("page"); go(cur + 1); };
$("#fullBtn").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("#toc").hidden = true;
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); sfx("page"); go(cur + 1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); sfx("page"); go(cur - 1); }
});
addEventListener("resize", fit);
window.APP = { go, n: () => slides.length, slide: () => slides[cur], list: () => slides };

/* ngắt dòng đẹp: ưu tiên xuống dòng ở dấu câu, không tách đôi từ, các dòng cân nhau */
const CJK = /[\u3400-\u9fff]/g;
const SEG = window.Intl && Intl.Segmenter ? new Intl.Segmenter("zh", { granularity: "word" }) : null;
const KEEPW = [...new Set(W.map(w => w.h))].filter(h => h.length > 1);
function words(clause) {
  const raw = SEG ? [...SEG.segment(clause)].map(x => x.segment) : [...clause];
  const out = [];
  let open = "";
  raw.forEach(x => {
    if (/^[“‘（《(「]+$/.test(x)) { open += x; return; }
    if (/^[，。！？；：、,.!?;:…”’）》)」]+$/.test(x) && out.length && !open) { out[out.length - 1] += x; return; }
    out.push(open + x); open = "";
  });
  if (open) out.push(open);
  /* giữ nguyên từ mới của bài (vd 生气) */
  for (let i = 0; i + 1 < out.length; i++) if (KEEPW.some(k => (out[i] + out[i + 1]).startsWith(k) && k.length > out[i].length)) out.splice(i, 2, out[i] + out[i + 1]);
  return out;
}
function tidyText(node) {
  const text = node.nodeValue, host = node.parentElement;
  if (!host || (text.match(CJK) || []).length < 5 || host.closest("w-t, .btext, svg, option, textarea, script, style, .wheel")) return;
  const box = document.createElement("w-t");
  const clauses = text.match(/[^，。！？；：]+[，。！？；：…”’）》]*|[，。！？；：…”’）》]+/g) || [text];
  clauses.forEach(c => {
    const wrap = clauses.length > 1 ? box.appendChild(document.createElement("w-c")) : box;
    words(c).forEach(x => { const s = document.createElement("w-w"); s.textContent = x; wrap.appendChild(s); wrap.appendChild(document.createElement("wbr")); });
  });
  node.replaceWith(box);
}
function tidy(root) {
  if (root.nodeType === 3) return tidyText(root);
  if (root.nodeType !== 1) return;
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (it.nextNode()) list.push(it.currentNode);
  list.forEach(tidyText);
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.isConnected && tidy(n)))).observe($("#stage"), { childList: true, subtree: true });
tidy($("#stage"));
fit(); drawCoins();
const h = parseInt(location.hash.slice(1), 10);
go(h ? h - 1 : 0);
})();
