/* Chỉnh thêm, nạp sau app.js: âm lượng, thanh dưới sát đáy, logo về trang chọn bài */
(() => {
  /* 1. âm lượng cho mọi file nghe */
  let vol = 100;
  try { const v = localStorage.getItem("hsk3vol"); if (v !== null && !isNaN(+v)) vol = Math.max(0, Math.min(100, +v)); } catch (e) {}
  const origPlay = HTMLMediaElement.prototype.play;
  let current = null; /* file nghe đang phát gần nhất */
  HTMLMediaElement.prototype.play = function () { if (this.tagName === "AUDIO") { current = this; this.volume = vol / 100; } return origPlay.apply(this, arguments); };
  const box = document.createElement("span");
  box.className = "vol";
  box.innerHTML = '<b>Âm lượng</b><button id="volDown" aria-label="Giảm âm lượng">−</button><input id="volBar" type="range" min="0" max="100" step="5" aria-label="Âm lượng file nghe"><button id="volUp" aria-label="Tăng âm lượng">+</button><i id="volNum"></i>';
  const foot = document.querySelector("#foot");
  foot.insertBefore(box, foot.querySelector(".wallet"));
  const bar = box.querySelector("#volBar"), num = box.querySelector("#volNum");
  window.__vol = () => current && { volume: current.volume, paused: current.paused };
  const set = (v) => {
    vol = Math.max(0, Math.min(100, v));
    bar.value = vol; bar.style.setProperty("--p", vol + "%"); num.textContent = vol + "%";
    if (current) current.volume = vol / 100;
    try { localStorage.setItem("hsk3vol", vol); } catch (e) {}
  };
  box.querySelector("#volDown").onclick = () => set(vol - 10);
  box.querySelector("#volUp").onclick = () => set(vol + 10);
  bar.oninput = () => set(+bar.value);
  bar.onkeydown = (e) => e.stopPropagation();
  set(vol);

  /* 2. khung bài cao theo màn hình: thanh dưới luôn sát đáy */
  const stage = document.querySelector("#stage");
  const fill = () => {
    const k = Math.min(innerWidth / 1600, innerHeight / 900);
    stage.style.height = Math.min(1200, Math.max(900, innerHeight / k)) + "px";
    stage.style.transform = `translate(-50%,-50%) scale(${k})`;
  };
  addEventListener("resize", fill);
  document.addEventListener("fullscreenchange", () => { fill(); setTimeout(fill, 300); });
  fill();

  /* 4. logo: về trang chọn bài */
  const logo = document.querySelector(".logo");
  logo.title = "Về trang chọn bài";
  logo.onclick = () => { location.href = "../index.html"; };

  /* 3. bảng gõ chữ: dán vào chỉ lấy chữ thường, không kéo theo kiểu chữ lạ */
  document.addEventListener("paste", (e) => {
    if (!e.target.closest || !e.target.closest(".btext")) return;
    e.preventDefault();
    document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
  });
})();
