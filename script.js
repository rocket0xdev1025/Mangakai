// ============================================
// 1. MANGA PANEL COLLAGE BACKGROUND GENERATOR
// ============================================
const collage = document.getElementById("mangaCollage");
if (collage) {
  const sfxTexts = [
    "ドドド",
    "ゴゴゴ",
    "バァン",
    "ズガン",
    "シュッ",
    "ドカン",
    "ガシャ",
    "メラメラ",
    "ギュル",
    "ザワザワ",
    "カッ",
    "ボォン",
    "ビュオオ",
    "グオオ",
    "パキ",
    "ドゴォ",
    "ヒュン",
    "ズバッ",
  ];
  const panelTexts = [
    "覚醒",
    "炎",
    "運命",
    "闇",
    "刃",
    "覚悟",
    "恐怖",
    "鋼",
    "電脳",
    "桜",
    "復讐",
    "影",
    "雷",
    "魂",
    "血",
    "月",
    "剣",
    "嵐",
    "夢",
    "戦",
  ];
  const panelClasses = ["speed-lines", "radial", "diagonal", "screentone", ""];
  const totalPanels = 50;
  const vw = window.innerWidth;
  const vh = window.innerHeight * 3;

  for (let i = 0; i < totalPanels; i++) {
    const panel = document.createElement("div");
    panel.className =
      "panel " + panelClasses[Math.floor(Math.random() * panelClasses.length)];

    const w = 80 + Math.random() * 200;
    const h = 80 + Math.random() * 250;
    const x = Math.random() * (vw - w);
    const y = Math.random() * (vh - h);
    const rot = (Math.random() - 0.5) * 16;

    panel.style.width = w + "px";
    panel.style.height = h + "px";
    panel.style.left = x + "px";
    panel.style.top = y + "px";
    panel.style.transform = "rotate(" + rot + "deg)";
    panel.style.zIndex = Math.floor(Math.random() * 10);

    if (Math.random() > 0.5) {
      const sfx = document.createElement("span");
      sfx.className = "panel-sfx";
      sfx.textContent = sfxTexts[Math.floor(Math.random() * sfxTexts.length)];
      sfx.style.fontSize = 18 + Math.random() * 30 + "px";
      sfx.style.transform = "rotate(" + (Math.random() - 0.5) * 30 + "deg)";
      panel.appendChild(sfx);
    } else {
      const txt = document.createElement("span");
      txt.className = "panel-text";
      txt.textContent =
        panelTexts[Math.floor(Math.random() * panelTexts.length)];
      txt.style.fontSize = 10 + Math.random() * 14 + "px";
      panel.appendChild(txt);
    }

    collage.appendChild(panel);
  }
}

// ============================================
// 2. SCROLL REVEAL
// ============================================
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);
reveals.forEach((el) => observer.observe(el));

// ============================================
// 3. PARALLAX on backgrounds
// ============================================
const bgCollage = document.getElementById("bgCollage");
const mangaCollage = document.getElementById("mangaCollage");

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;
    if (bgCollage) {
      bgCollage.style.transform = "translateY(" + scrollY * 0.08 + "px)";
    }
    if (mangaCollage) {
      mangaCollage.style.transform = "translateY(" + scrollY * 0.15 + "px)";
    }
  },
  { passive: true }
);

// ============================================
// 4. LIGHTBOX
// ============================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.querySelector(".lightbox-close");

// Only gallery items (not episode cards) get lightbox
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox)
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// ============================================
// 5. CONTRACT ADDRESS COPY (fixed top bar)
// ============================================
document.querySelectorAll("#ca, #heroCa").forEach((el) => {
  el.addEventListener("click", () => {
    const addr = el.textContent.replace("CA: ", "");
    navigator.clipboard.writeText(addr).then(() => {
      const orig = el.textContent;
      el.textContent = "Copied!";
      setTimeout(() => {
        el.textContent = orig;
      }, 1500);
    });
  });
});
