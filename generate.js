const fs = require("fs");
const path = require("path");

const outDir = __dirname;

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const themes = [
  {
    id: "nepali-1-classic",
    label: "Classic Cream & Gold",
    bg1: "#fdf8ee", bg2: "#f2e6cf",
    ink: "#2c2a26", title: "#1d4e89", gold: "#c19a45", gold2: "#e3c887",
    petal1: "#3f72ad", petal2: "#9dc2e8", center: "#f2d489",
    leaf: "#5c7a56", leaf2: "#8aa37f",
    frame: "ornate", photo: "oval", texture: 0.05,
    msg1: "भगवानले उहाँको आत्मालाई चिरशान्ति प्रदान गरून् र शोकाकुल परिवारलाई यो गहिरो दुःख सहन गर्ने धैर्य र शक्ति दिनुहोस्। उहाँको असामयिक निधनले हाम्रो हृदयमा निको नहुने घाउ लागेको छ।",
    msg2: "उहाँको मायालु व्यवहार, निस्वार्थ योगदान र मिठो सम्झना सधैं हाम्रा हृदयमा जीवित रहनेछ। उहाँको आत्माले सद्गति प्राप्त गरून् भनी ईश्वरसँग प्रार्थना गर्दछौं।"
  },
  {
    id: "nepali-2-maroon",
    label: "Ivory & Maroon",
    bg1: "#fdf9f4", bg2: "#f4e7e2",
    ink: "#33292a", title: "#8c1d2f", gold: "#b08d57", gold2: "#dcc39a",
    petal1: "#8e3b4a", petal2: "#cf8b96", center: "#e8c98a",
    leaf: "#6b7a5a", leaf2: "#93a483",
    frame: "arch", photo: "oval", texture: 0.05,
    msg1: "आज हामी एक अमूल्य जीवनको बिदाइमा जम्मा भएका छौं। उहाँको निधनले परिवार र आफन्तजनमा अपूरणीय क्षति पुगेको छ, जसको पूर्ति कहिल्यै हुन सक्दैन।",
    msg2: "उहाँले देखाउनुभएको स्नेह, संस्कार र असल मार्गदर्शनले हामीलाई सधैं बाटो देखाइरहनेछ। भगवानले उहाँको आत्मालाई शान्ति र परिवारलाई संयम प्रदान गरून्।"
  },
  {
    id: "nepali-3-teal",
    label: "White & Teal",
    bg1: "#ffffff", bg2: "#eef7f6",
    ink: "#243130", title: "#0e6b66", gold: "#2a8f8a", gold2: "#8fcac5",
    petal1: "#5aa9a3", petal2: "#c3e5e2", center: "#f0d9a0",
    leaf: "#6f9a8a", leaf2: "#a7c7b8",
    frame: "minimal", photo: "circle", texture: 0.025,
    msg1: "उहाँको जीवन संघर्ष, इमानदारी र मायाले भरिएको थियो। उहाँको जानुले हामी सबैलाई शोकमग्न बनाएको छ र शब्दहरूले यो पीडा व्यक्त गर्न सक्दैनन्।",
    msg2: "उहाँका असल कर्म र सम्झनाहरू सधैं हाम्रो साथमा रहनेछन्। उहाँको आत्माले परम शान्ति पाऊन् भनी हार्दिक प्रार्थना गर्दछौं।"
  },
  {
    id: "nepali-4-navy",
    label: "Navy & Gold",
    bg1: "#122744", bg2: "#0a1729",
    ink: "#f3ecd9", title: "#f2d78f", gold: "#c9a24a", gold2: "#e8c873",
    petal1: "#c9a24a", petal2: "#f0d9a0", center: "#7a5a22",
    leaf: "#6b7f6a", leaf2: "#93a48a",
    frame: "rect", photo: "rect", texture: 0.06, dark: true,
    msg1: "उहाँको असामयिक निधनको खबरले हामी सबै स्तब्ध छौं। उहाँप्रति गहिरो श्रद्धा र सम्मान प्रकट गर्दै हामी यो शोक सन्देश व्यक्त गर्दछौं।",
    msg2: "उहाँको योगदान, त्याग र यादहरू सधैं स्मरणीय रहनेछन्। ईश्वरले उहाँको आत्मालाई चिरशान्ति दिई शोकाकुल परिवारलाई धैर्य प्रदान गरून्।"
  },
  {
    id: "nepali-5-blush",
    label: "Blush & Rose Gold",
    bg1: "#fdf7f5", bg2: "#f8e7e3",
    ink: "#3a2b2e", title: "#a63d56", gold: "#c98a8a", gold2: "#ecc3c3",
    petal1: "#c97a8b", petal2: "#f0c4cc", center: "#e8c98a",
    leaf: "#7a8a6a", leaf2: "#a7b596",
    frame: "scallop", photo: "oval", texture: 0.04,
    msg1: "एक मायालु हृदय आज हामीबाट टाढा भयो। उहाँको मुस्कान, माया र अपनत्वले भरिएका क्षणहरू सधैं हाम्रा मनमा ताजा रहनेछन्।",
    msg2: "उहाँको आत्माको चिरशान्तिको कामना गर्दै, शोकाकुल परिवारलाई यो दुःख सहन गर्ने शक्ति मिलोस् भनी भगवानसँग प्रार्थना गर्दछौं।"
  }
];

function flower(cx, cy, r, p, gid) {
  let petals = "";
  for (let i = 0; i < 5; i++) {
    const a = i * 72;
    petals += `<ellipse cx="${cx}" cy="${cy - r * 0.62}" rx="${r * 0.42}" ry="${r * 0.7}" transform="rotate(${a} ${cx} ${cy})" fill="url(#pg${gid})" stroke="${p.petal1}" stroke-width="1.4"/>`;
  }
  return `<g>${petals}<circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="${p.center}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="none" stroke="${p.petal1}" stroke-width="1.2"/></g>`;
}

function leaf(cx, cy, angle, len, w, color) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${len}" transform="rotate(${angle} ${cx} ${cy})" fill="${color}" opacity="0.92"/>`;
}

function cluster(p, gid) {
  return `
  <svg class="corner-svg" viewBox="0 0 380 380">
    <defs>
      <linearGradient id="pg${gid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${p.petal2}"/>
        <stop offset="1" stop-color="${p.petal1}"/>
      </linearGradient>
    </defs>
    <g>
      <path d="M0 40 C 70 60 120 120 150 210" fill="none" stroke="${p.leaf}" stroke-width="5" stroke-linecap="round"/>
      <path d="M10 20 C 90 60 150 110 205 135" fill="none" stroke="${p.leaf2}" stroke-width="4" stroke-linecap="round"/>
      <path d="M25 5 C 80 25 140 45 195 50" fill="none" stroke="${p.leaf}" stroke-width="3.5" stroke-linecap="round"/>
      ${leaf(60, 95, 35, 30, 12, p.leaf)}
      ${leaf(110, 60, 60, 26, 10, p.leaf2)}
      ${leaf(150, 150, 40, 30, 12, p.leaf)}
      ${leaf(40, 150, -20, 24, 9, p.leaf2)}
      ${leaf(200, 95, 75, 24, 9, p.leaf)}
      ${flower(95, 85, 38, p, gid)}
      ${flower(180, 145, 30, p, gid)}
      ${flower(60, 195, 26, p, gid)}
      ${flower(150, 45, 24, p, gid)}
      ${flower(235, 75, 20, p, gid)}
      ${flower(215, 200, 16, p, gid)}
      <circle cx="130" cy="120" r="5" fill="${p.center}"/>
      <circle cx="205" cy="115" r="4" fill="${p.center}"/>
      <circle cx="75" cy="130" r="4" fill="${p.center}"/>
      <circle cx="175" cy="205" r="4" fill="${p.center}"/>
    </g>
  </svg>`;
}

function garland(p, gid) {
  const flowers = [
    [40, 55, 18], [110, 40, 22], [185, 52, 26], [260, 38, 21], [330, 55, 18]
  ];
  let f = flowers.map(([x, y, r]) => flower(x, y, r, p, gid)).join("");
  return `
  <svg class="garland-svg" viewBox="0 0 370 110">
    <defs>
      <linearGradient id="pg${gid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${p.petal2}"/>
        <stop offset="1" stop-color="${p.petal1}"/>
      </linearGradient>
    </defs>
    <path d="M10 70 C 80 30 120 80 185 55 C 250 30 300 80 360 60" fill="none" stroke="${p.leaf}" stroke-width="4" stroke-linecap="round"/>
    ${leaf(70, 72, 40, 20, 8, p.leaf)}
    ${leaf(150, 70, -30, 20, 8, p.leaf2)}
    ${leaf(240, 72, 40, 20, 8, p.leaf)}
    ${leaf(300, 70, -30, 18, 7, p.leaf2)}
    ${f}
  </svg>`;
}

function silhouette(p) {
  const c = p.dark ? "#3a4a5e" : "#cfc7b8";
  const bg = p.dark ? "#22324a" : "#e9e2d5";
  return `<div class="ph" style="background:${bg}"><span class="ph-head" style="background:${c}"></span><span class="ph-body" style="background:${c}"></span></div>`;
}

function cornerFlourish(p) {
  return `<svg viewBox="0 0 120 120" class="flourish">
    <path d="M8 8 L48 8 M8 8 L8 48" stroke="${p.gold}" stroke-width="3" fill="none"/>
    <path d="M18 18 C 40 18 52 30 52 52" stroke="${p.gold}" stroke-width="1.6" fill="none"/>
    <circle cx="8" cy="8" r="4" fill="${p.gold}"/>
    <path d="M60 8 C 72 20 72 32 60 44 C 48 32 48 20 60 8 Z" fill="${p.gold}" opacity="0.55"/>
  </svg>`;
}

function card(t, idx) {
  const gid = idx + 1;
  const dark = !!t.dark;
  const textShadow = dark ? "0 1px 2px rgba(0,0,0,.35)" : "0 1px 0 rgba(255,255,255,.5)";

  const frameInner =
    t.frame === "ornate"
      ? `<div class="frame-inner"></div><div class="frame-inner2"></div>`
      : t.frame === "arch"
      ? `<div class="frame-inner arch-inner"></div>`
      : t.frame === "minimal"
      ? `<div class="frame-inner minimal-inner"></div>`
      : t.frame === "rect"
      ? `<div class="frame-inner"></div>`
      : `<div class="frame-inner scallop-inner"></div>`;

  const corners = ["tl", "tr", "bl", "br"]
    .map((c) => `<div class="corner ${c}">${cluster(t, gid)}</div>`)
    .join("");

  const flourishes = ["tl", "tr", "bl", "br"]
    .map((c) => `<div class="flourish-wrap ${c}">${cornerFlourish(t)}</div>`)
    .join("");

  return `<!doctype html>
<html lang="ne">
<head>
<meta charset="utf-8">
<title>${t.label}</title>
<style>
@page { size: 1500px 2100px; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { width: 1500px; height: 2100px; overflow: hidden; }
.card {
  position: relative; width: 1500px; height: 2100px; overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 42%, rgba(255,255,255,${dark ? "0.06" : "0.55"}) 0%, rgba(255,255,255,0) 60%),
    linear-gradient(160deg, ${t.bg1} 0%, ${t.bg2} 100%);
  font-family: 'Mangal', 'Nirmala UI', 'Noto Sans Devanagari', serif;
  color: ${t.ink};
  text-shadow: ${textShadow};
}
.texture { position: absolute; inset: 0; width: 100%; height: 100%; opacity: ${t.texture}; mix-blend-mode: multiply; pointer-events: none; }
@media print { .texture { display: none !important; } }
.frame {
  position: absolute; inset: 58px; border: 9px double ${t.gold};
  box-shadow: inset 0 0 0 2px ${t.gold2}, inset 0 0 0 26px rgba(255,255,255,${dark ? "0.02" : "0.18"});
  border-radius: ${t.frame === "arch" ? "760px 760px 14px 14px / 520px 520px 14px 14px" : t.frame === "minimal" ? "4px" : t.frame === "scallop" ? "36px" : "8px"};
}
.frame-inner {
  position: absolute; inset: 30px; border: 2px solid ${t.gold2}; border-radius: ${t.frame === "arch" ? "700px 700px 8px 8px / 480px 480px 8px 8px" : "4px"};
  opacity: 0.9;
}
.frame-inner2 { inset: 44px; border: 1px solid ${t.gold}; opacity: 0.6; }
.arch-inner { inset: 44px; border: 1.5px solid ${t.gold2}; }
.minimal-inner { inset: 24px; border: 1px solid ${t.gold2}; opacity: 0.7; }
.scallop-inner { inset: 30px; border: 2px dashed ${t.gold2}; opacity: 0.8; border-radius: 28px; }

.corner { position: absolute; width: 400px; height: 400px; pointer-events: none; }
.corner .corner-svg { width: 100%; height: 100%; display: block; }
.corner.tl { top: -8px; left: -8px; }
.corner.tr { top: -8px; right: -8px; transform: scaleX(-1); }
.corner.bl { bottom: -8px; left: -8px; transform: scaleY(-1); }
.corner.br { bottom: -8px; right: -8px; transform: scale(-1,-1); }

.flourish-wrap { position: absolute; width: 120px; height: 120px; opacity: 0.85; }
.flourish-wrap.tl { top: 78px; left: 78px; }
.flourish-wrap.tr { top: 78px; right: 78px; transform: scaleX(-1); }
.flourish-wrap.bl { bottom: 78px; left: 78px; transform: scaleY(-1); }
.flourish-wrap.br { bottom: 78px; right: 78px; transform: scale(-1,-1); }

.content {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center;
  padding: 168px 150px 150px; text-align: center;
}
.photo-wrap { position: relative; width: 1100px; height: 470px; margin-bottom: 26px; }
.life-date {
  position: absolute; top: 200px; transform: translateY(-50%);
  width: 330px; font-size: 29px; line-height: 1.45; letter-spacing: .3px;
  color: ${t.ink}; text-shadow: none;
}
.life-date .lbl {
  display: block; font-size: 23px; letter-spacing: 4px; margin-bottom: 9px;
  color: ${t.gold}; font-weight: 700;
}
.life-date .val { display: block; font-weight: 600; font-size: 29px; }
.life-date .bar {
  display: block; width: 64px; height: 2px; margin-top: 12px;
  background: linear-gradient(90deg, transparent, ${t.gold}, transparent);
}
.life-date.dob { left: 0; text-align: right; }
.life-date.dob .bar { margin-left: auto; }
.life-date.dod { right: 0; text-align: left; }
.photo {
  position: absolute; left: 0; right: 0; margin: 0 auto; top: 0;
  width: 330px; height: 410px; overflow: hidden;
  border: 9px double ${t.gold};
  box-shadow: 0 0 0 2px ${t.gold2}, 0 10px 28px rgba(0,0,0,${dark ? "0.35" : "0.12"});
  background: ${dark ? "#22324a" : "#e9e2d5"};
}
.photo.oval { border-radius: 50%; }
.photo.circle { width: 380px; height: 380px; border-radius: 50%; }
.photo.rect { border-radius: 10px; width: 360px; height: 400px; }
.photo svg { width: 100%; height: 100%; display: block; }
.ph { position: absolute; inset: 0; overflow: hidden; }
.ph-head {
  position: absolute; left: 0; right: 0; margin: 0 auto; top: 24%;
  width: 34%; height: 26%; border-radius: 50%;
}
.ph-body {
  position: absolute; left: 0; right: 0; margin: 0 auto; bottom: -8%;
  width: 78%; height: 58%; border-radius: 50% 50% 0 0 / 58% 58% 0 0;
}
.garland { position: absolute; left: 50%; bottom: -30px; transform: translateX(-50%); width: 520px; height: 150px; }
.garland-svg { width: 100%; height: 100%; }

h1 {
  margin: 0; font-family: 'Nirmala UI', 'Mangal', serif; font-weight: 700;
  font-size: 116px; line-height: 1.05; color: ${t.title}; letter-spacing: 3px;
  text-shadow: ${dark ? "0 3px 14px rgba(0,0,0,.5)" : `0 2px 0 rgba(255,255,255,.65), 0 0 30px ${rgba(t.gold, 0.22)}`};
}
.prefix { margin-top: 22px; font-size: 42px; letter-spacing: 4px; color: ${t.title}; opacity: 0.95; }
.name { margin-top: 6px; font-size: 66px; font-weight: 700; color: ${t.ink}; letter-spacing: 1px; }
.rule { display: flex; align-items: center; gap: 16px; margin: 28px 0 24px; width: 620px; }
.rule:before, .rule:after { content: ""; flex: 1; height: 1.5px; background: linear-gradient(90deg, transparent, ${t.gold}, transparent); }
.rule .diamond { width: 14px; height: 14px; background: ${t.gold}; transform: rotate(45deg); }
.msg { margin: 0 0 20px; font-size: 38px; line-height: 1.85; max-width: 1020px; color: ${t.ink}; text-wrap: pretty; }
.om { margin-top: 10px; font-size: 66px; color: ${t.title}; letter-spacing: 4px; font-weight: 700; }
.family { margin-top: 6px; font-size: 36px; letter-spacing: 2px; color: ${t.ink}; opacity: 0.85; }
</style>
</head>
<body>
<div class="card">
  <svg class="texture" xmlns="http://www.w3.org/2000/svg"><filter id="noise${gid}"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#noise${gid})"/></svg>
  <div class="frame">
    ${frameInner}
    ${corners}
    ${t.frame === "ornate" || t.frame === "rect" ? flourishes : ""}
    <div class="content">
      <div class="photo-wrap">
        <div class="life-date dob"><span class="lbl">जन्म मिति</span><span class="val">वि.सं. १९८० साउन १५</span><span class="bar"></span></div>
        <div class="photo ${t.photo}">${silhouette(t)}</div>
        <div class="life-date dod"><span class="lbl">मृत्यु मिति</span><span class="val">वि.सं. २०८१ असोज ३</span><span class="bar"></span></div>
        <div class="garland">${garland(t, gid)}</div>
      </div>
      <h1>श्रद्धाञ्जली</h1>
      <div class="prefix">स्वर्गीय</div>
      <div class="name">श्री ................</div>
      <div class="rule"><span class="diamond"></span></div>
      <p class="msg">${t.msg1}</p>
      <p class="msg">${t.msg2}</p>
      <div class="om">ॐ शान्ति</div>
      <div class="family">शोकाकुल परिवार</div>
    </div>
  </div>
</div>
</body>
</html>`;
}

themes.forEach((t, i) => {
  const file = path.join(outDir, `${t.id}.html`);
  fs.writeFileSync(file, card(t, i), "utf8");
  console.log("wrote", file);
});
