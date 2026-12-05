const fs = require("fs");
const path = require("path");

const outDir = __dirname;

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/* ------------------------------------------------------------------ *
 *  Five Nepali "प्रशंसा पत्र" (certificate of appreciation) designs.
 *  2100 × 1500 landscape. Nepal-inspired motifs, distinct frames and
 *  Devanagari font pairings. Shared: logo placeholder, school header,
 *  recipient, reason, meta, two signatures and a school seal.
 * ------------------------------------------------------------------ */
const themes = [
  {
    id: "prashansa-1-gurans",
    name: "गुराँस — Crimson & Gold",
    layout: "gurans",
    bg1: "#fffdf8", bg2: "#fdf0e0",
    head: "#a31235", ink: "#2f2320", accent: "#b3123c", accent2: "#c9962e",
    headFont: "'Kokila','Mangal','Nirmala UI',serif",
    bodyFont: "'Mangal','Nirmala UI',serif",
    titleSize: 152, titleSpace: 2, schoolSize: 60, nameSize: 80, bodySize: 38,
    body: "विद्यालयको अतिरिक्त क्रियाकलापमा पुर्‍याउनुभएको अमूल्य योगदानको कदरस्वरूप यो प्रशंसा पत्र प्रदान गरिएको छ।",
    wish: "तपाईंको उज्ज्वल भविष्यको कामना गर्दछौं।",
    sign1: "टेकबहादुर ओली", role1: "प्रधानाध्यापक",
    sign2: "गीता चौधरी", role2: "अध्यक्ष, विद्यालय व्यवस्थापन समिति"
  },
  {
    id: "prashansa-2-himal",
    name: "हिमाल — Deep Blue & Snow",
    layout: "himal",
    bg1: "#ffffff", bg2: "#eef6fc",
    head: "#0d3b73", ink: "#22303f", accent: "#0f4c81", accent2: "#c79a3a",
    headFont: "'Nirmala UI','Mangal',sans-serif",
    bodyFont: "'Mangal','Nirmala UI',serif",
    titleSize: 142, titleSpace: 3, schoolSize: 58, nameSize: 76, bodySize: 37,
    body: "विद्यालयको वार्षिक खेलकुद प्रतियोगितामा उत्कृष्ट प्रदर्शन गरी विद्यालयको गौरव बढाउनुभएकोमा यो प्रशंसा पत्र प्रदान गरिएको छ।",
    wish: "तपाईंको उज्ज्वल भविष्य र सफलताको हार्दिक कामना गर्दछौं।",
    sign1: "सीता राना मगर", role1: "प्रधानाध्यापक",
    sign2: "कृष्णप्रसाद शर्मा", role2: "खेलकुद संयोजक"
  },
  {
    id: "prashansa-3-pagoda",
    name: "पगोडा — Heritage Ivory",
    layout: "pagoda",
    bg1: "#fffdf6", bg2: "#f6e8d3",
    head: "#8f3418", ink: "#3a2a1e", accent: "#9c3b1e", accent2: "#b8862f",
    headFont: "'Aparajita','Kokila',serif",
    bodyFont: "'Utsaah','Mangal',serif",
    titleSize: 150, titleSpace: 2, schoolSize: 60, nameSize: 78, bodySize: 37,
    body: "यस विद्यालयमा लामो समयदेखि इमानदारीपूर्वक सेवा गरी शिक्षण क्षेत्रमा पुर्‍याउनुभएको अमूल्य योगदानको कदरस्वरूप यो प्रशंसा पत्र प्रदान गरिएको छ।",
    wish: "तपाईंको सुस्वास्थ्य, दीर्घायु र सुखमय जीवनको कामना गर्दछौं।",
    sign1: "गोपालप्रसाद शर्मा", role1: "प्रधानाध्यापक",
    sign2: "हरिबहादुर थापा", role2: "अध्यक्ष, विद्यालय व्यवस्थापन समिति"
  },
  {
    id: "prashansa-4-lalmohar",
    name: "लालमोहर — Forest Green & Gold",
    layout: "lalmohar",
    bg1: "#fffdf3", bg2: "#f4ecd7",
    head: "#1f5136", ink: "#2b2b25", accent: "#1f5136", accent2: "#b8912f",
    headFont: "'Kokila','Mangal',serif",
    bodyFont: "'Mangal','Nirmala UI',serif",
    titleSize: 146, titleSpace: 2, schoolSize: 60, nameSize: 78, bodySize: 37,
    body: "विद्यालयको अनुशासन, स्वच्छता र पठन संस्कृतिलाई उच्च बनाउन पुर्‍याउनुभएको उल्लेखनीय योगदानको कदरस्वरूप यो प्रशंसा पत्र प्रदान गरिएको छ।",
    wish: "तपाईंको उज्ज्वल भविष्यको कामना गर्दछौं।",
    sign1: "राधा पौडेल", role1: "प्रधानाध्यापक",
    sign2: "लक्ष्मी पौडेल", role2: "अध्यक्ष, विद्यालय व्यवस्थापन समिति"
  },
  {
    id: "prashansa-5-modern",
    name: "आधुनिक — Nepal Crimson & Blue",
    layout: "modern",
    bg1: "#ffffff", bg2: "#f6f8fc",
    head: "#0b2f6b", ink: "#232a35", accent: "#d81b3f", accent2: "#0b2f6b",
    headFont: "'Nirmala UI','Mangal',sans-serif",
    bodyFont: "'Nirmala UI','Mangal',sans-serif",
    titleSize: 140, titleSpace: 4, schoolSize: 58, nameSize: 74, bodySize: 37,
    body: "विद्यालयको प्रतिनिधित्व गर्दै जिल्लास्तरीय विज्ञान प्रदर्शनीमा प्रथम स्थान हासिल गर्नुभएकोमा यो प्रशंसा पत्र प्रदान गरिएको छ।",
    wish: "तपाईंको निरन्तर प्रगति र उज्ज्वल भविष्यको कामना गर्दछौं।",
    sign1: "अनिता श्रेष्ठ", role1: "प्रधानाध्यापक",
    sign2: "रामकुमार महतो", role2: "विज्ञान शिक्षक"
  }
];

const SCHOOL = "श्री सरस्वती माध्यमिक विद्यालय";
const ADDRESS = "तुलसीपुर–५, दाङ · लुम्बिनी प्रदेश · स्थापना २०१८";
const SUBTITLE = "CERTIFICATE OF APPRECIATION";
const INTRO = "यस विद्यालयको तर्फबाट";
const PREFIX = "सुश्री";
const NAME = "................";
const REF = "०८३/०५४";
const DATE = "२०८३/०८/१२";

/* ------------------------------ motifs ------------------------------ */

function rhodoFlower(cx, cy, r, opacity = 0.96) {
  let petals = "";
  for (let i = 0; i < 5; i++) {
    const a = i * 72;
    petals += `<ellipse cx="${cx}" cy="${cy - r * 0.56}" rx="${r * 0.46}" ry="${r * 0.66}" transform="rotate(${a} ${cx} ${cy})" fill="currentColor" opacity="${opacity}"/>`;
    petals += `<ellipse cx="${cx}" cy="${cy - r * 0.5}" rx="${r * 0.2}" ry="${r * 0.34}" transform="rotate(${a} ${cx} ${cy})" fill="#ffffff" opacity="0.14"/>`;
  }
  return `<g>${petals}
    <circle cx="${cx}" cy="${cy}" r="${r * 0.24}" fill="var(--c2)"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.24}" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
    <circle cx="${cx - r * 0.12}" cy="${cy - r * 0.1}" r="1.8" fill="#8a6a1e"/>
    <circle cx="${cx + r * 0.12}" cy="${cy - r * 0.1}" r="1.8" fill="#8a6a1e"/>
    <circle cx="${cx}" cy="${cy + r * 0.13}" r="1.8" fill="#8a6a1e"/>
  </g>`;
}

function leaf(cx, cy, angle, len, w, color, opacity = 0.95) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${len}" transform="rotate(${angle} ${cx} ${cy})" fill="${color}" opacity="${opacity}"/>`;
}

function rhodoCluster(t, sides) {
  const art = (cls, flip) => `
  <div class="corner ${cls}">
    <svg class="corner-svg" data-themed viewBox="0 0 400 400" style="color:${t.accent};--c2:${t.accent2}">
      <g ${flip}>
        <path d="M10 30 C 90 60 150 130 180 230" fill="none" stroke="#5f7d55" stroke-width="6" stroke-linecap="round"/>
        <path d="M30 10 C 110 45 180 95 245 120" fill="none" stroke="#7d9770" stroke-width="4.5" stroke-linecap="round"/>
        ${leaf(75, 85, 40, 34, 13, "#5f7d55")}
        ${leaf(120, 55, 65, 30, 11, "#7d9770")}
        ${leaf(155, 140, 42, 34, 13, "#5f7d55")}
        ${leaf(55, 150, -18, 28, 10, "#7d9770")}
        ${leaf(215, 100, 78, 27, 10, "#5f7d55")}
        ${rhodoFlower(88, 92, 40)}
        ${rhodoFlower(178, 158, 32)}
        ${rhodoFlower(52, 200, 27)}
        ${rhodoFlower(158, 48, 26)}
        ${rhodoFlower(242, 84, 21)}
        ${rhodoFlower(224, 214, 17)}
        <circle cx="128" cy="128" r="5" fill="var(--c2)"/>
        <circle cx="208" cy="126" r="4" fill="var(--c2)"/>
      </g>
    </svg>
  </div>`;
  return sides.map(([cls, flip]) => art(cls, flip)).join("");
}

function himalPeaks(t) {
  return `
  <svg class="peaks" data-themed viewBox="0 0 2100 330" preserveAspectRatio="none" style="color:${t.accent};--c2:${t.accent2}">
    <path d="M0 330 L0 214 L210 92 L360 194 L560 62 L760 214 L980 82 L1170 224 L1390 72 L1610 204 L1820 112 L2100 232 L2100 330 Z" fill="currentColor" opacity="0.13"/>
    <path d="M0 330 L0 272 L240 152 L420 252 L650 142 L880 272 L1100 172 L1330 282 L1560 162 L1790 272 L2010 192 L2100 262 L2100 330 Z" fill="currentColor" opacity="0.19"/>
    <path d="M560 62 L512 108 L546 100 L560 116 L580 98 L612 110 Z" fill="var(--c2)" opacity="0.55"/>
    <path d="M980 82 L940 122 L966 115 L980 130 L998 113 L1024 124 Z" fill="var(--c2)" opacity="0.45"/>
    <path d="M1390 72 L1350 114 L1378 107 L1392 122 L1410 105 L1438 116 Z" fill="var(--c2)" opacity="0.5"/>
    <path d="M210 92 L182 124 L200 119 L210 130 L223 118 L242 126 Z" fill="var(--c2)" opacity="0.4"/>
  </svg>`;
}

function pagoda(t) {
  return `
  <svg class="pagoda" data-themed viewBox="0 0 900 720" style="color:${t.accent};--c2:${t.accent2}">
    <g fill="currentColor">
      <circle cx="450" cy="34" r="9"/>
      <rect x="446" y="40" width="8" height="34" rx="3"/>
      <path d="M450 66 L646 150 Q450 178 254 150 Z"/>
      <rect x="372" y="150" width="156" height="44"/>
      <path d="M450 190 L722 292 Q450 326 178 292 Z"/>
      <rect x="330" y="292" width="240" height="52"/>
      <path d="M450 338 L786 454 Q450 494 114 454 Z"/>
      <rect x="292" y="454" width="316" height="58"/>
      <path d="M450 506 L836 632 Q450 678 64 632 Z"/>
      <rect x="150" y="632" width="600" height="40"/>
    </g>
    <g fill="none" stroke="var(--c2)" stroke-width="3" opacity="0.7">
      <path d="M254 150 Q450 178 646 150"/>
      <path d="M178 292 Q450 326 722 292"/>
      <path d="M114 454 Q450 494 786 454"/>
      <path d="M64 632 Q450 678 836 632"/>
    </g>
  </svg>`;
}

function mandalaArc(t) {
  return `
  <svg class="corner-svg" data-themed viewBox="0 0 260 260" style="color:${t.accent};--c2:${t.accent2}">
    <g fill="none" stroke="currentColor" stroke-width="2.2">
      <path d="M4 150 A146 146 0 0 1 150 4" opacity="0.85"/>
      <path d="M4 112 A108 108 0 0 1 112 4" opacity="0.6"/>
      <path d="M4 74 A70 70 0 0 1 74 4" opacity="0.42"/>
    </g>
    <circle cx="4" cy="4" r="9" fill="var(--c2)"/>
    <circle cx="4" cy="4" r="20" fill="none" stroke="var(--c2)" stroke-width="1.5" opacity="0.65"/>
    <circle cx="106" cy="26" r="3.2" fill="var(--c2)"/>
    <circle cx="26" cy="106" r="3.2" fill="var(--c2)"/>
  </svg>`;
}

function rosette(t) {
  let petals = "";
  for (let i = 0; i < 8; i++) {
    petals += `<ellipse cx="120" cy="78" rx="15" ry="30" transform="rotate(${i * 45} 120 120)" fill="var(--c2)" opacity="0.55"/>`;
  }
  return `
  <svg class="corner-svg" data-themed viewBox="0 0 240 240" style="color:${t.accent};--c2:${t.accent2}">
    <g fill="none" stroke="currentColor">
      <circle cx="120" cy="120" r="102" stroke-width="2.4"/>
      <circle cx="120" cy="120" r="86" stroke-width="1.2" opacity="0.7"/>
      <circle cx="120" cy="120" r="34" stroke-width="1.8"/>
    </g>
    ${petals}
    <circle cx="120" cy="120" r="11" fill="currentColor"/>
    <circle cx="120" cy="120" r="5" fill="var(--c2)"/>
    <g fill="var(--c2)">
      <circle cx="120" cy="12" r="3.4"/>
      <circle cx="120" cy="228" r="3.4"/>
      <circle cx="12" cy="120" r="3.4"/>
      <circle cx="228" cy="120" r="3.4"/>
    </g>
  </svg>`;
}

function modernCorner(t, cls, flip) {
  return `
  <div class="corner ${cls}">
    <svg class="corner-svg" data-themed viewBox="0 0 300 300" style="color:${t.accent};--c2:${t.accent2}">
      <g ${flip}>
        <path d="M0 34 L266 300" stroke="currentColor" stroke-width="16" opacity="0.95"/>
        <path d="M0 84 L216 300" stroke="currentColor" stroke-width="7" opacity="0.55"/>
        <path d="M0 122 L178 300" stroke="var(--c2)" stroke-width="4" opacity="0.8"/>
        <circle cx="24" cy="24" r="12" fill="var(--c2)"/>
        <circle cx="24" cy="24" r="24" fill="none" stroke="currentColor" stroke-width="3" opacity="0.7"/>
      </g>
    </svg>
  </div>`;
}

function titleMotif(t) {
  if (t.layout === "gurans")
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}">${rhodoFlower(30, 30, 24)}</svg>`;
  if (t.layout === "himal")
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><rect x="18" y="18" width="24" height="24" transform="rotate(45 30 30)" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="25" y="25" width="10" height="10" transform="rotate(45 30 30)" fill="var(--c2)"/></svg>`;
  if (t.layout === "pagoda")
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><g fill="currentColor"><rect x="28.8" y="3" width="2.4" height="8"/><circle cx="30" cy="3" r="2.2"/><path d="M30 10 L45 19 H15 Z"/><path d="M30 21 L51 31 H9 Z"/><path d="M30 33 L55 43 H5 Z"/><rect x="11" y="44" width="38" height="5"/><rect x="17" y="49" width="4.5" height="7"/><rect x="27.8" y="49" width="4.5" height="7"/><rect x="38.5" y="49" width="4.5" height="7"/></g><g stroke="var(--c2)" stroke-width="1.1" fill="none" opacity="0.85"><path d="M15 19 H45"/><path d="M9 31 H51"/><path d="M5 43 H55"/></g></svg>`;
  if (t.layout === "lalmohar")
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="30" cy="30" r="6" fill="var(--c2)"/><g fill="var(--c2)"><circle cx="30" cy="12" r="3"/><circle cx="30" cy="48" r="3"/><circle cx="12" cy="30" r="3"/><circle cx="48" cy="30" r="3"/></g></svg>`;
  return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><path d="M30 5 C34.5 19 41 25.5 55 30 C41 34.5 34.5 41 30 55 C25.5 41 19 34.5 5 30 C19 25.5 25.5 19 30 5 Z" fill="currentColor" opacity="0.92"/><circle cx="30" cy="30" r="5.4" fill="var(--c2)"/></svg>`;
}

/* ------------------------------ frames ------------------------------ */

function frameCSS(t) {
  const a = "var(--accent)", a2 = "var(--accent2)";
  if (t.layout === "gurans")
    return `
    .frame{position:absolute;inset:34px;border:2px solid ${a2};z-index:1;}
    .frame:before{content:"";position:absolute;inset:10px;border:9px double ${a};}
    .frame:after{content:"";position:absolute;inset:30px;border:1px solid ${a2};opacity:.55;}
    .corner{position:absolute;width:390px;height:390px;z-index:2;pointer-events:none;}
    .corner.tl{top:6px;left:6px;}
    .corner.tr{top:6px;right:6px;transform:scaleX(-1);}
    .corner-svg{width:100%;height:100%;display:block;}`;

  if (t.layout === "himal")
    return `
    .frame{position:absolute;inset:40px;border:2px solid ${a};z-index:1;}
    .frame:before{content:"";position:absolute;inset:12px;border:1px solid ${a2};}
    .frame:after{content:"";position:absolute;inset:22px;border:4px double ${a};opacity:.22;}
    .tick{position:absolute;width:64px;height:64px;border-top:3px solid ${a2};border-left:3px solid ${a2};z-index:2;}
    .tick.tl{top:58px;left:58px;}
    .tick.tr{top:58px;right:58px;transform:scaleX(-1);}
    .tick.bl{bottom:58px;left:58px;transform:scaleY(-1);}
    .tick.br{bottom:58px;right:58px;transform:scale(-1,-1);}
    .peaks{position:absolute;left:0;right:0;bottom:0;width:100%;height:300px;z-index:1;}
    .footer-fade{position:absolute;left:42px;right:42px;bottom:42px;height:268px;z-index:2;pointer-events:none;
      background:linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.78) 58%,rgba(255,255,255,.94) 100%);}`;

  if (t.layout === "pagoda")
    return `
    .frame{position:absolute;inset:32px;border:2px solid ${a2};z-index:1;}
    .frame:before{content:"";position:absolute;inset:9px;border:10px double ${a};}
    .frame:after{content:"";position:absolute;inset:28px;border:1px solid ${a2};opacity:.6;}
    .corner{position:absolute;width:260px;height:260px;z-index:2;pointer-events:none;opacity:1;}
    .corner.tl{top:14px;left:14px;}
    .corner.tr{top:14px;right:14px;transform:scaleX(-1);}
    .corner.bl{bottom:14px;left:14px;transform:scaleY(-1);opacity:.4;}
    .corner.br{bottom:14px;right:14px;transform:scale(-1,-1);opacity:.4;}
    .corner-svg{width:100%;height:100%;display:block;}`;

  if (t.layout === "lalmohar")
    return `
    .frame{position:absolute;inset:30px;border:3px solid ${a};z-index:1;}
    .frame:before{content:"";position:absolute;inset:10px;border:12px double ${a2};}
    .frame:after{content:"";position:absolute;inset:34px;border:1px solid ${a};opacity:.5;}
    .corner{position:absolute;width:196px;height:196px;z-index:2;pointer-events:none;opacity:.9;}
    .corner.tl{top:24px;left:24px;}
    .corner.tr{top:24px;right:24px;}
    .corner.bl{bottom:18px;left:18px;opacity:.45;}
    .corner.br{bottom:18px;right:18px;opacity:.45;}
    .corner-svg{width:100%;height:100%;display:block;}`;

  // modern
  return `
    .frame{position:absolute;inset:34px;border:1px solid #dde5f2;z-index:1;}
    .frame:before{content:"";position:absolute;inset:10px;border:1px solid #eef2f9;}
    .edgebar{position:absolute;left:0;right:0;height:12px;z-index:2;background:linear-gradient(90deg,${a} 0%,${a} 46%,${a2} 46%,${a2} 100%);}
    .edgebar.top{top:0;}
    .edgebar.bottom{bottom:0;transform:scaleX(-1);}
    .corner{position:absolute;width:300px;height:300px;z-index:1;pointer-events:none;opacity:.9;}
    .corner.tl{top:0;left:0;}
    .corner.tr{top:0;right:0;transform:scaleX(-1);}
    .corner-svg{width:100%;height:100%;display:block;}`;
}

const bgCSS = (t) => `
    radial-gradient(ellipse at 50% 34%, ${rgba(t.accent2, 0.07)} 0%, rgba(255,255,255,0) 62%),
    linear-gradient(150deg, ${t.bg1} 0%, ${t.bg2} 100%)`;

/* ------------------------------- card ------------------------------- */

function certificate(t, idx) {
  const gid = idx + 1;
  const corner = (() => {
    if (t.layout === "gurans")
      return rhodoCluster(t, [["tl", ""], ["tr", 'transform="scale(-1,1) translate(-400,0)"']]);
    if (t.layout === "himal") {
      return ["tl", "tr", "bl", "br"].map(c => `<div class="tick ${c}"></div>`).join("");
    }
    if (t.layout === "pagoda")
      return ["tl", "tr", "bl", "br"].map(c => `<div class="corner ${c}">${mandalaArc(t)}</div>`).join("");
    if (t.layout === "lalmohar")
      return ["tl", "tr"].map(c => `<div class="corner ${c}">${rosette(t)}</div>`).join("");
    return modernCorner(t, "tl", "") + modernCorner(t, "tr", 'transform="scale(-1,1) translate(-300,0)"');
  })();

  const extra = (() => {
    if (t.layout === "himal") return himalPeaks(t) + '<div class="footer-fade"></div>';
    if (t.layout === "pagoda") return "";
    if (t.layout === "modern") return `<div class="edgebar top"></div><div class="edgebar bottom"></div>`;
    return "";
  })();

  return `<!doctype html>
<html lang="ne">
<head>
<meta charset="utf-8">
<title>${t.name}</title>
<style>
@page { size: 2100px 1500px; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { width: 2100px; height: 1500px; overflow: hidden; }
.cert {
  position: relative; width: 2100px; height: 1500px; overflow: hidden;
  background: ${bgCSS(t)};
  font-family: ${t.bodyFont};
  color: var(--ink);
  --head: ${t.head}; --ink: ${t.ink}; --accent: ${t.accent}; --accent2: ${t.accent2};
}
.texture { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.035; mix-blend-mode: multiply; pointer-events: none; z-index: 4; }
@media print { .texture { display: none !important; } }

${frameCSS(t)}

.content {
  position: absolute; inset: 66px 126px 58px;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  z-index: 5;
}
.head { display: flex; flex-direction: column; align-items: center; }
.logo {
  width: 136px; height: 136px; border-radius: 50%;
  border: 2.5px dashed var(--accent);
  background: rgba(255,255,255,.72);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  overflow: hidden; flex: 0 0 auto;
  box-shadow: 0 0 0 6px rgba(255,255,255,.55), 0 0 0 7px var(--accent2);
}
.logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
.logo-ph { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.logo-ph b { font-family: 'Segoe UI', sans-serif; font-size: 22px; letter-spacing: 3px; color: var(--accent); line-height: 1; }
.logo-ph small { font-size: 12px; letter-spacing: .5px; color: var(--accent); opacity: .8; }
.school-name {
  margin-top: 14px; font-family: ${t.headFont}; font-weight: 700;
  font-size: ${t.schoolSize}px; line-height: 1.12; color: var(--head); letter-spacing: .5px;
}
.school-addr { margin-top: 6px; font-size: 24px; letter-spacing: .8px; opacity: .82; }

.title-wrap {
  margin-top: 18px; display: flex; align-items: center; justify-content: center; gap: 16px; width: 100%;
}
.orn-rule { width: 150px; height: 1.5px; background: linear-gradient(90deg, transparent, var(--accent), transparent); }
.title-motif { width: 30px; height: 30px; flex: 0 0 auto; }
h1 {
  margin: 0; font-family: ${t.headFont}; font-weight: 700;
  font-size: ${t.titleSize}px; line-height: 1.04; letter-spacing: ${t.titleSpace}px;
  color: var(--head);
  text-shadow: 0 2px 0 rgba(255,255,255,.6), 0 0 34px ${rgba(t.accent2, 0.28)};
}
.subtitle {
  margin-top: 2px; font-family: 'Segoe UI', sans-serif; font-size: 20px;
  letter-spacing: 9px; color: var(--accent); font-weight: 600; padding-left: 9px;
}

.scroll {
  flex: 1; width: 100%; display: flex; flex-direction: column;
  align-items: center; justify-content: center; padding-top: 4px;
}
.intro { font-size: 29px; letter-spacing: .6px; opacity: .9; }
.recipient {
  margin-top: 8px; display: flex; align-items: baseline; justify-content: center; gap: 18px;
  font-family: ${t.headFont}; font-size: ${t.nameSize}px; line-height: 1.24; color: var(--ink);
}
.recipient .prefix { font-size: ${t.nameSize - 10}px; font-weight: 600; color: var(--accent); }
.recipient .name { font-weight: 700; border-bottom: 3px dotted var(--accent); padding: 0 46px 6px; min-width: 360px; }
.body { margin: 20px 0 0; font-size: ${t.bodySize}px; line-height: 1.72; max-width: 1560px; text-wrap: pretty; }
.wish { margin: 12px 0 0; font-size: 32px; letter-spacing: .3px; opacity: .95; }

.foot { width: 100%; }
.meta { display: flex; justify-content: space-between; align-items: flex-end; margin: 0 4px 6px; font-size: 25px; }
.meta .lbl { display: block; font-size: 19px; letter-spacing: 2.5px; color: var(--accent); margin-bottom: 3px; }
.meta .val { font-weight: 600; font-size: 27px; }
.meta .date { text-align: right; }
.signs { display: flex; align-items: center; justify-content: space-between; gap: 26px; }
.sign { width: 486px; }
.sign.s1 { text-align: left; }
.sign.s2 { text-align: right; }
.sign-line { border-top: 2px dashed var(--accent); width: 344px; margin: 46px 0 8px; }
.sign.s2 .sign-line { margin-left: auto; }
.sign-name { font-size: 29px; font-weight: 700; }
.sign-role { margin-top: 2px; font-size: 22px; letter-spacing: .4px; opacity: .85; }
.seal {
  width: 146px; height: 146px; border: 3px double var(--accent); border-radius: 50%;
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;
  color: var(--accent); transform: rotate(-7deg); opacity: .88; flex: 0 0 auto;
}
.seal:before { content: ""; position: absolute; inset: 8px; border: 1.5px dashed var(--accent); border-radius: 50%; }
.seal .st { font-size: 18px; letter-spacing: .8px; }
.seal .sm { font-size: 24px; font-weight: 700; letter-spacing: 2px; margin-top: 1px; }
.seal .star { font-size: 17px; color: var(--accent2); margin-bottom: 2px; }
</style>
</head>
<body>
<div class="cert">
  <svg class="texture" xmlns="http://www.w3.org/2000/svg"><filter id="noise${gid}"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#noise${gid})"/></svg>
  <div class="frame"></div>
  ${extra}
  ${corner}
  <div class="content">
    <div class="head">
      <div class="logo"><div class="logo-ph"><b>LOGO</b><small>विद्यालयको लोगो</small></div></div>
      <div class="school-name">${SCHOOL}</div>
      <div class="school-addr">${ADDRESS}</div>
    </div>

    <div class="title-wrap">
      <span class="orn-rule"></span>
      ${titleMotif(t)}
      <h1>प्रशंसा पत्र</h1>
      ${titleMotif(t)}
      <span class="orn-rule"></span>
    </div>
    <div class="subtitle">${SUBTITLE}</div>

    <div class="scroll">
      <div class="intro">${INTRO}</div>
      <div class="recipient"><span class="prefix">${PREFIX}</span><span class="name">${NAME}</span></div>
      <p class="body">${t.body}</p>
      <p class="wish">${t.wish}</p>
    </div>

    <div class="foot">
      <div class="meta">
        <div class="ref"><span class="lbl">पत्र संख्या</span><span class="val">${REF}</span></div>
        <div class="date"><span class="lbl">मिति</span><span class="val">${DATE}</span></div>
      </div>
      <div class="signs">
        <div class="sign s1">
          <div class="sign-line"></div>
          <div class="sign-name">${t.sign1}</div>
          <div class="sign-role">${t.role1}</div>
        </div>
        <div class="seal"><span class="star">✦</span><span class="st">विद्यालयको</span><span class="sm">छाप</span></div>
        <div class="sign s2">
          <div class="sign-line"></div>
          <div class="sign-name">${t.sign2}</div>
          <div class="sign-role">${t.role2}</div>
        </div>
      </div>
    </div>
  </div>
</div>
</body>
</html>`;
}

themes.forEach((t, i) => {
  const file = path.join(outDir, `${t.id}.html`);
  fs.writeFileSync(file, certificate(t, i), "utf8");
  console.log("wrote", file);
});
