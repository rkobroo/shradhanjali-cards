const fs = require("fs");
const path = require("path");

const outDir = __dirname;

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/* ------------------------------------------------------------------ *
 *  Five Nepali "प्रशंसा पत्र" (certificate of appreciation) designs.
 *  2100 × 1485 design canvas = exact A4 landscape ratio. Ornate gold frame,
 *  Saraswati watermark, long citation, date top-left, three signatures, no seal.
 * ------------------------------------------------------------------ */
const themes = [
  {
    id: "prashansa-1-gurans",
    name: "गुराँस — Crimson & Gold",
    bg1: "#fffdf8", bg2: "#fdf0e0",
    head: "#a31235", ink: "#2f2320", accent: "#b3123c", accent2: "#c9962e",
    headFont: "'Kokila','Mangal','Nirmala UI',serif",
    bodyFont: "'Mangal','Nirmala UI',serif",
    titleSize: 156, titleSpace: 2, schoolSize: 64, nameSize: 82, bodySize: 40,
    body: "यस विद्यालयमा लामो समयदेखि इमानदारी, निष्ठा र लगनशीलताका साथ सेवा गर्दै विद्यार्थीहरूको सर्वाङ्गीण विकास, अनुशासन, नैतिक शिक्षा तथा सिकाइ उपलब्धिमा उल्लेखनीय योगदान पुर्‍याउनुभएकोमा यस विद्यालय परिवार हार्दिक आभार व्यक्त गर्दछ। तपाईंले कक्षा कोठामा मात्र नभई पाठ्यक्रम बाहिरका गतिविधि, खेलकुद, सांस्कृतिक कार्यक्रम र सामुदायिक सेवामा समेत सक्रिय सहभागिता जनाउनुभयो। तपाईंको मेहनत, समर्पण, धैर्य र आदर्श कार्यशैली सम्पूर्ण शिक्षक तथा विद्यार्थीहरूका लागि सदैव प्रेरणादायी रहनेछ।",
    wish: "तपाईंको उज्ज्वल भविष्य, सुस्वास्थ्य र निरन्तर प्रगतिको हार्दिक कामना गर्दछौं।",
    sign1: "टेकबहादुर ओली", role1: "प्रधानाध्यापक",
    sign2: "गीता चौधरी", role2: "अध्यक्ष, विद्यालय व्यवस्थापन समिति",
    sign3: "रामबहादुर थापा", role3: "वडा अध्यक्ष"
  },
  {
    id: "prashansa-2-himal",
    name: "हिमाल — Deep Blue & Snow",
    bg1: "#ffffff", bg2: "#eef6fc",
    head: "#0d3b73", ink: "#22303f", accent: "#0f4c81", accent2: "#c79a3a",
    headFont: "'Nirmala UI','Mangal',sans-serif",
    bodyFont: "'Mangal','Nirmala UI',serif",
    titleSize: 150, titleSpace: 3, schoolSize: 62, nameSize: 80, bodySize: 40,
    body: "विद्यालयको वार्षिक खेलकुद प्रतियोगिता तथा जिल्लास्तरीय खेल प्रतियोगिताहरूमा उत्कृष्ट प्रदर्शन गरी विद्यालयको गौरव र प्रतिष्ठा बढाउनुभएकोमा यो प्रशंसा पत्र प्रदान गरिएको छ। तपाईंको अनुशासन, टिम भावना, निरन्तर अभ्यास, खेलभावना र नेतृत्वले सम्पूर्ण विद्यालय परिवारलाई गर्वित तुल्याएको छ। मैदानमा देखाउनुभएको साहस, सहनशीलता र अनुशासनले अन्य विद्यार्थीहरूलाई पनि स्वस्थ प्रतिस्पर्धा र शारीरिक सक्षमतातर्फ प्रेरित गरेको छ।",
    wish: "तपाईंको उज्ज्वल भविष्य र सफलताको हार्दिक कामना गर्दछौं।",
    sign1: "सीता राना मगर", role1: "प्रधानाध्यापक",
    sign2: "कृष्णप्रसाद शर्मा", role2: "खेलकुद संयोजक",
    sign3: "दीपक वि.क.", role3: "वडा अध्यक्ष"
  },
  {
    id: "prashansa-3-pagoda",
    name: "पगोडा — Heritage Ivory",
    bg1: "#fffdf6", bg2: "#f6e8d3",
    head: "#8f3418", ink: "#3a2a1e", accent: "#9c3b1e", accent2: "#b8862f",
    headFont: "'Aparajita','Kokila',serif",
    bodyFont: "'Utsaah','Mangal',serif",
    titleSize: 154, titleSpace: 2, schoolSize: 64, nameSize: 80, bodySize: 40,
    body: "यस विद्यालयमा लामो समयदेखि इमानदारीपूर्वक सेवा गरी शिक्षण, मार्गदर्शन, पाठ्यक्रम विकास, परीक्षा व्यवस्थापन तथा विद्यार्थी अनुशासनमा अमूल्य योगदान पुर्‍याउनुभएकोमा यो प्रशंसा पत्र प्रदान गरिएको छ। तपाईंको अनुभव, स्नेह, धैर्य र समर्पणले विद्यालयको शैक्षिक वातावरणलाई थप जीवन्त, अनुशासित र प्रभावकारी बनाएको छ। तपाईंले नयाँ शिक्षकहरूलाई गर्नुभएको मार्गदर्शन र विद्यार्थीहरूप्रतिको अपनत्वपूर्ण व्यवहार सधैं स्मरणीय रहनेछ।",
    wish: "तपाईंको सुस्वास्थ्य, दीर्घायु र सुखमय जीवनको कामना गर्दछौं।",
    sign1: "गोपालप्रसाद शर्मा", role1: "प्रधानाध्यापक",
    sign2: "हरिबहादुर थापा", role2: "अध्यक्ष, विद्यालय व्यवस्थापन समिति",
    sign3: "कमल जि.सी.", role3: "वडा अध्यक्ष"
  },
  {
    id: "prashansa-4-lalmohar",
    name: "लालमोहर — Forest Green & Gold",
    bg1: "#fffdf3", bg2: "#f4ecd7",
    head: "#1f5136", ink: "#2b2b25", accent: "#1f5136", accent2: "#b8912f",
    headFont: "'Kokila','Mangal',serif",
    bodyFont: "'Mangal','Nirmala UI',serif",
    titleSize: 152, titleSpace: 2, schoolSize: 64, nameSize: 80, bodySize: 40,
    body: "विद्यालयको अनुशासन, स्वच्छता, पुस्तकालय संस्कृति, पठन वातावरण तथा सहपाठ्यक्रम गतिविधिलाई उच्च बनाउन पुर्‍याउनुभएको उल्लेखनीय योगदानको कदरस्वरूप यो प्रशंसा पत्र प्रदान गरिएको छ। तपाईंको नेतृत्व, सक्रियता, सकारात्मक सोच र सामूहिक भावनाले विद्यार्थीहरूमा असल बानी, अनुशासन र सिकाइप्रतिको लगाव बढाउन महत्त्वपूर्ण भूमिका खेलेको छ। तपाईंको पहलमा भएका सरसफाइ तथा पुस्तकालय अभियानले विद्यालयको शैक्षिक वातावरणलाई थप मर्यादित र आकर्षक बनाएको छ।",
    wish: "तपाईंको उज्ज्वल भविष्य र सफलताको कामना गर्दछौं।",
    sign1: "राधा पौडेल", role1: "प्रधानाध्यापक",
    sign2: "लक्ष्मी पौडेल", role2: "अध्यक्ष, विद्यालय व्यवस्थापन समिति",
    sign3: "नरबहादुर के.सी.", role3: "वडा अध्यक्ष"
  },
  {
    id: "prashansa-5-modern",
    name: "आधुनिक — Nepal Crimson & Blue",
    bg1: "#ffffff", bg2: "#f6f8fc",
    head: "#0b2f6b", ink: "#232a35", accent: "#d81b3f", accent2: "#0b2f6b",
    headFont: "'Nirmala UI','Mangal',sans-serif",
    bodyFont: "'Nirmala UI','Mangal',sans-serif",
    titleSize: 146, titleSpace: 4, schoolSize: 60, nameSize: 78, bodySize: 40,
    body: "विद्यालयको प्रतिनिधित्व गर्दै जिल्लास्तरीय विज्ञान प्रदर्शनी तथा नवप्रवर्तन प्रतियोगितामा प्रथम स्थान हासिल गरी विद्यालयको नाम उच्च बनाउनुभएकोमा यो प्रशंसा पत्र प्रदान गरिएको छ। तपाईंको वैज्ञानिक सोच, अनुसन्धानशील स्वभाव, सिर्जनशीलता, समस्या समाधानको क्षमता र कठिन परिश्रमले सम्पूर्ण विद्यार्थीहरूलाई नवप्रवर्तनतर्फ प्रेरित गरेको छ। तपाईंले प्रस्तुत गर्नुभएको परियोजनाले व्यवहारिक ज्ञान, वातावरण संरक्षण र सामुदायिक उपयोगिताको सन्देश दिएको छ।",
    wish: "तपाईंको निरन्तर प्रगति र उज्ज्वल भविष्यको हार्दिक कामना गर्दछौं।",
    sign1: "अनिता श्रेष्ठ", role1: "प्रधानाध्यापक",
    sign2: "रामकुमार महतो", role2: "विज्ञान शिक्षक",
    sign3: "सरिता गुरुङ", role3: "वडा अध्यक्ष"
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
  </g>`;
}

function titleMotif(t) {
  if (t.id.includes("gurans"))
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}">${rhodoFlower(30, 30, 24)}</svg>`;
  if (t.id.includes("himal"))
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><rect x="18" y="18" width="24" height="24" transform="rotate(45 30 30)" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="25" y="25" width="10" height="10" transform="rotate(45 30 30)" fill="var(--c2)"/></svg>`;
  if (t.id.includes("pagoda"))
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><g fill="currentColor"><rect x="28.8" y="3" width="2.4" height="8"/><circle cx="30" cy="3" r="2.2"/><path d="M30 10 L45 19 H15 Z"/><path d="M30 21 L51 31 H9 Z"/><path d="M30 33 L55 43 H5 Z"/><rect x="11" y="44" width="38" height="5"/><rect x="17" y="49" width="4.5" height="7"/><rect x="27.8" y="49" width="4.5" height="7"/><rect x="38.5" y="49" width="4.5" height="7"/></g><g stroke="var(--c2)" stroke-width="1.1" fill="none" opacity="0.85"><path d="M15 19 H45"/><path d="M9 31 H51"/><path d="M5 43 H55"/></g></svg>`;
  if (t.id.includes("lalmohar"))
    return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="30" cy="30" r="6" fill="var(--c2)"/><g fill="var(--c2)"><circle cx="30" cy="12" r="3"/><circle cx="30" cy="48" r="3"/><circle cx="12" cy="30" r="3"/><circle cx="48" cy="30" r="3"/></g></svg>`;
  return `<svg class="title-motif" data-themed viewBox="0 0 60 60" style="color:${t.accent};--c2:${t.accent2}"><path d="M30 5 C34.5 19 41 25.5 55 30 C41 34.5 34.5 41 30 55 C25.5 41 19 34.5 5 30 C19 25.5 25.5 19 30 5 Z" fill="currentColor" opacity="0.92"/><circle cx="30" cy="30" r="5.4" fill="var(--c2)"/></svg>`;
}

/* ------------------------- ornate gold frame ------------------------ */

function filigreeGroup(id) {
  const leaves = [
    [116, 214, -46, 8, 21], [148, 186, -46, 7.4, 19], [180, 158, -46, 6.6, 17],
    [212, 132, -46, 5.8, 15], [238, 106, -46, 5, 13],
    [214, 244, -6, 6.4, 16], [246, 216, -6, 5.6, 14], [272, 190, -6, 4.8, 12]
  ]
    .map(([x, y, a, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="url(#goldFill)" opacity="0.95"/>`)
    .join("");
  return `<g id="${id}">
    <path d="M16 286 C 16 148 148 16 286 16" fill="none" stroke="url(#goldStroke)" stroke-width="15" stroke-linecap="round"/>
    <path d="M40 292 C 40 166 166 40 292 40" fill="none" stroke="#6f4c10" stroke-width="1.8" opacity="0.62"/>
    <path d="M58 296 C 58 182 182 58 296 58" fill="none" stroke="url(#goldStroke)" stroke-width="3.4" opacity="0.95"/>
    <path d="M88 292 C 88 206 128 158 184 146 C 226 137 256 104 246 74 C 238 50 206 48 192 70 C 178 92 196 118 220 112" fill="none" stroke="url(#goldStroke)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M276 96 C 226 108 190 146 180 198 C 173 236 146 262 108 268" fill="none" stroke="url(#goldStroke)" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
    <path d="M62 232 C 84 236 104 220 104 198 C 104 178 84 168 70 180 C 56 192 64 214 84 212" fill="none" stroke="url(#goldStroke)" stroke-width="2.6" stroke-linecap="round"/>
    ${leaves}
    <circle cx="46" cy="46" r="10" fill="url(#goldFill)"/>
    <circle cx="46" cy="46" r="17" fill="none" stroke="url(#goldStroke)" stroke-width="2"/>
    <circle cx="122" cy="86" r="3.4" fill="url(#goldFill)"/>
    <circle cx="86" cy="122" r="3.4" fill="url(#goldFill)"/>
    <circle cx="262" cy="178" r="3" fill="url(#goldFill)"/>
    <circle cx="178" cy="262" r="3" fill="url(#goldFill)"/>
  </g>`;
}

function frameArt(t) {
  const gold = `
    <defs>
      <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8a6218"/>
        <stop offset="0.16" stop-color="#e9cb73"/>
        <stop offset="0.34" stop-color="#fff3c0"/>
        <stop offset="0.5" stop-color="#c9972f"/>
        <stop offset="0.66" stop-color="#f6e0a0"/>
        <stop offset="0.84" stop-color="#a97c1f"/>
        <stop offset="1" stop-color="#eed489"/>
      </linearGradient>
      <linearGradient id="goldFill" x1="0" y1="0" x2="0.8" y2="1">
        <stop offset="0" stop-color="#f8e7ac"/>
        <stop offset="0.45" stop-color="#c99a33"/>
        <stop offset="1" stop-color="#9b711b"/>
      </linearGradient>
      ${filigreeGroup("cornerArt")}
    </defs>`;
  const beadRect = `<rect x="52" y="52" width="1996" height="1381" fill="none" stroke="url(#goldFill)" stroke-width="11" stroke-linecap="round" stroke-dasharray="0 26"/>`;
  const diamondRect = `<rect x="99" y="99" width="1902" height="1287" fill="none" stroke="url(#goldStroke)" stroke-width="4" stroke-linecap="round" stroke-dasharray="14 12" opacity="0.8"/>`;
  const medallion = (x, y, r) => `
    <g transform="translate(${x} ${y})">
      <path d="M0 ${-r} L${r * 0.3} ${-r * 0.3} L${r} 0 L${r * 0.3} ${r * 0.3} L0 ${r} L${-r * 0.3} ${r * 0.3} L${-r} 0 L${-r * 0.3} ${-r * 0.3} Z" fill="url(#goldFill)" stroke="#7a5512" stroke-width="1.2"/>
      <circle r="${r * 0.4}" fill="url(#goldStroke)"/>
      <circle r="${r * 0.17}" fill="#fff6d5"/>
      <path d="M${-r * 1.5} 0 H${-r * 1.05} M${r * 1.05} 0 H${r * 1.5} M0 ${-r * 1.5} V${-r * 1.05} M0 ${r * 1.05} V${r * 1.5}" stroke="url(#goldStroke)" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  const medallions = medallion(1050, 74, 17) + medallion(1050, 1411, 17) + medallion(74, 742, 17) + medallion(2026, 742, 17);
  const corners = [
    `<use href="#cornerArt"/>`,
    `<use href="#cornerArt" transform="translate(2100,0) scale(-1,1)"/>`,
    `<use href="#cornerArt" transform="translate(0,1485) scale(1,-1)"/>`,
    `<use href="#cornerArt" transform="translate(2100,1485) scale(-1,-1)"/>`
  ].join("");
  return `<svg class="frame-art" data-themed viewBox="0 0 2100 1485" preserveAspectRatio="none" style="--c1:${t.accent};--c2:${t.accent2}">
    ${gold}
    <rect x="8" y="8" width="2084" height="1469" fill="none" stroke="#6f4c10" stroke-width="2"/>
    <rect x="23" y="23" width="2054" height="1439" fill="none" stroke="url(#goldStroke)" stroke-width="26"/>
    <rect x="39" y="39" width="2022" height="1407" fill="none" stroke="#6f4c10" stroke-width="1.6" opacity="0.7"/>
    <rect x="67" y="67" width="1966" height="1351" fill="none" stroke="url(#goldStroke)" stroke-width="2.6"/>
    <rect x="79" y="79" width="1942" height="1327" fill="none" stroke="var(--c1)" stroke-width="1.3" opacity="0.45"/>
    ${beadRect}
    ${diamondRect}
    ${corners}
    ${medallions}
  </svg>`;
}

const bgCSS = (t) => `
    radial-gradient(ellipse at 50% 30%, ${rgba(t.accent2, 0.08)} 0%, rgba(255,255,255,0) 66%),
    linear-gradient(150deg, ${t.bg1} 0%, ${t.bg2} 100%)`;

/* ------------------------------- card ------------------------------- */

function certificate(t, idx) {
  const gid = idx + 1;
  return `<!doctype html>
<html lang="ne">
<head>
<meta charset="utf-8">
<title>${t.name}</title>
<style>
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { width: 2100px; height: 1485px; overflow: hidden; }
.cert {
  position: relative; width: 2100px; height: 1485px; overflow: hidden;
  background: ${bgCSS(t)};
  font-family: ${t.bodyFont};
  color: var(--ink);
  --head: ${t.head}; --ink: ${t.ink}; --accent: ${t.accent}; --accent2: ${t.accent2};
  --body-scale: 1.1; --title-scale: 1;
}
.texture { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.03; mix-blend-mode: multiply; pointer-events: none; z-index: 3; }
@media print { .texture { display: none !important; } }
/* The 2100 x 1485 canvas is exactly A4 landscape: scale it onto a 297 x 210 mm page. */
@media print {
  html, body { width: 297mm; height: 210mm; overflow: hidden; }
  .cert { zoom: 0.5344; }
}

.saraswati {
  position: absolute; left: 600px; top: 142px; width: 900px; height: 1200px;
  z-index: 1; pointer-events: none;
}
.frame-art {
  position: absolute; inset: 0; width: 100%; height: 100%; z-index: 4; pointer-events: none;
}

.content {
  position: absolute; inset: 100px 150px 84px;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  z-index: 5;
}
.corner-meta {
  position: absolute; left: -18px; right: -18px; top: -14px;
  display: flex; justify-content: space-between; align-items: flex-start;
  font-size: 24px; line-height: 1.25;
}
.corner-meta > .date, .corner-meta > .ref {
  background: rgba(255,253,247,.84);
  border: 1px solid color-mix(in srgb, var(--accent2) 60%, transparent);
  border-radius: 10px;
  padding: 6px 16px 8px;
  box-shadow: 0 2px 10px rgba(80,55,10,.08), inset 0 0 0 1px rgba(255,255,255,.6);
}
.corner-meta .date { text-align: left; }
.corner-meta .ref { text-align: right; }
.corner-meta .lbl {
  display: block; font-size: 15px; letter-spacing: 2.2px; color: var(--accent);
  margin-bottom: 2px; text-transform: uppercase;
}
.corner-meta .val { font-weight: 700; font-size: 27px; }

.head { display: flex; flex-direction: column; align-items: center; margin-top: 4px; }
.logo {
  width: 104px; height: 104px; border-radius: 50%;
  border: 2.5px dashed var(--accent);
  background: rgba(255,255,255,.8);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  overflow: hidden; flex: 0 0 auto;
  box-shadow: 0 0 0 6px rgba(255,255,255,.6), 0 0 0 7px var(--accent2);
}
.logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
.logo-ph { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.logo-ph b { font-family: 'Segoe UI', sans-serif; font-size: 21px; letter-spacing: 3px; color: var(--accent); line-height: 1; }
.logo-ph small { font-size: 11.5px; letter-spacing: .5px; color: var(--accent); opacity: .8; }
.school-name {
  margin-top: 9px; font-family: ${t.headFont}; font-weight: 700;
  font-size: ${t.schoolSize}px; line-height: 1.12; color: var(--head); letter-spacing: .5px;
}
.school-addr { margin-top: 5px; font-size: 24px; letter-spacing: .7px; opacity: .84; }

.title-wrap {
  margin-top: 10px; display: flex; align-items: center; justify-content: center; gap: 15px; width: 100%;
}
.orn-rule { width: 138px; height: 1.5px; background: linear-gradient(90deg, transparent, var(--accent), transparent); }
.title-motif { width: 30px; height: 30px; flex: 0 0 auto; }
h1 {
  margin: 0; font-family: ${t.headFont}; font-weight: 700;
  font-size: calc(${t.titleSize}px * var(--title-scale, 1)); line-height: 1.04; letter-spacing: ${t.titleSpace}px;
  color: var(--head);
  text-shadow: 0 2px 0 rgba(255,255,255,.6), 0 0 34px ${rgba(t.accent2, 0.3)};
}
.subtitle {
  margin-top: 1px; font-family: 'Segoe UI', sans-serif; font-size: 20px;
  letter-spacing: 9px; color: var(--accent); font-weight: 600; padding-left: 9px;
}

.scroll {
  flex: 1; width: 100%; min-height: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center; padding-top: 2px;
}
.intro { font-size: 30px; letter-spacing: .6px; opacity: .9; }
.recipient {
  margin-top: 6px; display: flex; align-items: baseline; justify-content: center; gap: 18px;
  font-family: ${t.headFont}; font-size: ${t.nameSize}px; line-height: 1.24; color: var(--ink);
}
.recipient .prefix { font-size: ${t.nameSize - 10}px; font-weight: 600; color: var(--accent); }
.recipient .name { font-weight: 700; border-bottom: 3px dotted var(--accent); padding: 0 46px 6px; min-width: 380px; }
.body { margin: 14px 0 0; font-size: calc(${t.bodySize}px * var(--body-scale, 1)); line-height: 1.5; max-width: 1800px; text-wrap: pretty; }
.wish { margin: 10px 0 0; font-size: calc(34px * var(--body-scale, 1)); letter-spacing: .3px; opacity: .96; }

.foot { width: 100%; }
.signs { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; padding: 0 140px; }
.sign { width: 420px; }
.sign.s1 { text-align: left; }
.sign.s2 { text-align: center; }
.sign.s3 { text-align: right; }
.sign-line { border-top: 2px dashed var(--accent); width: 286px; margin: 34px 0 8px; }
.sign.s2 .sign-line { margin-left: auto; margin-right: auto; }
.sign.s3 .sign-line { margin-left: auto; }
.sign-name { font-size: 28px; font-weight: 700; }
.sign-role { margin-top: 2px; font-size: 21px; letter-spacing: .3px; opacity: .86; }
</style>
</head>
<body>
<div class="cert">
  <svg class="texture" xmlns="http://www.w3.org/2000/svg"><filter id="noise${gid}"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#noise${gid})"/></svg>
  <img class="saraswati" src="saraswati.webp" alt="">
  ${frameArt(t)}
  <div class="content">
    <div class="corner-meta">
      <div class="date"><span class="lbl">प्रदत्त मिति</span><span class="val">${DATE}</span></div>
      <div class="ref"><span class="lbl">पत्र संख्या</span><span class="val">${REF}</span></div>
    </div>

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
      <div class="signs">
        <div class="sign s1">
          <div class="sign-line"></div>
          <div class="sign-name">${t.sign1}</div>
          <div class="sign-role">${t.role1}</div>
        </div>
        <div class="sign s2">
          <div class="sign-line"></div>
          <div class="sign-name">${t.sign2}</div>
          <div class="sign-role">${t.role2}</div>
        </div>
        <div class="sign s3">
          <div class="sign-line"></div>
          <div class="sign-name">${t.sign3}</div>
          <div class="sign-role">${t.role3}</div>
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
