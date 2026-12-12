import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('C:/Users/ALEM/.gemini/antigravity/scratch/mohamed-mouffok-github-readme');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

// Read cropped portrait and base64-encode so GitHub Camo renders it reliably inside SVG
const avatarPath = path.join(assetsDir, 'avatar-hero.jpg');
const avatarBase64 = fs.readFileSync(avatarPath).toString('base64');
const avatarDataUri = `data:image/jpeg;base64,${avatarBase64}`;

// Cohesive PFP-derived palette
const PALETTE = {
  cardBg: '#090806',
  cardBorder: '#241F1C',
  heroLeftTop: '#29160E',
  heroLeftMid: '#1B100B',
  heroLeftBot: '#090806',
  accent: '#E8743B',       // warm terracotta from wall & skin warmth
  accentBorder: '#B85C32',
  accentBg: '#1F120C',
  white: '#F5F3F0',
  pureWhite: '#FFFFFF',
  textMuted: '#8E8680',
  textSub: '#78706A',
  textBody: '#D6D0CA',
  btnDark: '#2B2928',
  btnDarkBorder: '#3D3937',
  tileBg: '#171311',
  tileBorder: '#2D2521',
  slateMuted: '#8B9199',   // cool slate from jersey & glasses
  sandstone: '#B2968B',    // warm stone from wall
};

const DISPLAY_FONT = "'Impact', 'Haettenschweiler', 'Arial Narrow Bold', sans-serif";
const UI_FONT = "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";

// ---------------------------------------------------------------------------
// 1. HERO CARD (854 x 424)
// ---------------------------------------------------------------------------
const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="854" height="424" viewBox="0 0 854 424" role="img" aria-label="Mohamed Mouffok - Now Streaming">
  <defs>
    <clipPath id="hero-clip">
      <rect x="0.5" y="0.5" width="853" height="423" rx="16" ry="16"/>
    </clipPath>
    <linearGradient id="hero-bg" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0%" stop-color="${PALETTE.heroLeftTop}"/>
      <stop offset="52%" stop-color="${PALETTE.heroLeftMid}"/>
      <stop offset="100%" stop-color="${PALETTE.heroLeftBot}"/>
    </linearGradient>
    <linearGradient id="portrait-mask-grad-x" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="28%" stop-color="#444444"/>
      <stop offset="62%" stop-color="#d0d0d0"/>
      <stop offset="100%" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="portrait-mask-grad-y" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="76%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#222222"/>
    </linearGradient>
    <mask id="portrait-mask">
      <rect x="486" y="0" width="368" height="424" fill="url(#portrait-mask-grad-x)"/>
      <rect x="486" y="315" width="368" height="109" fill="url(#portrait-mask-grad-y)" style="mix-blend-mode:multiply"/>
    </mask>
    <radialGradient id="corner-clean" cx="0.8" cy="0.8" r="0.8">
      <stop offset="0%" stop-color="#080809" stop-opacity="1"/>
      <stop offset="70%" stop-color="#080809" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#080809" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <g clip-path="url(#hero-clip)">
    <!-- Base dark espresso background -->
    <rect x="0" y="0" width="854" height="424" fill="url(#hero-bg)"/>

    <!-- Portrait from GitHub PFP with seamless alpha mask -->
    <image href="${avatarDataUri}" x="486" y="0" width="368" height="424" preserveAspectRatio="xMidYMid slice" mask="url(#portrait-mask)"/>
    <rect x="756" y="384" width="98" height="40" fill="url(#corner-clean)"/>

    <!-- Kicker: NOW STREAMING -->
    <polygon points="38,49 38,59 47,54" fill="${PALETTE.accent}"/>
    <text x="55" y="58" fill="${PALETTE.accent}" font-family="${UI_FONT}" font-size="11.5" font-weight="700" letter-spacing="3.2">NOW STREAMING</text>

    <!-- Display Name -->
    <text x="38" y="132" fill="${PALETTE.pureWhite}" font-family="${DISPLAY_FONT}" font-size="56" font-weight="900" letter-spacing="0.4">MOHAMED MOUFFOK</text>

    <!-- Metadata Row -->
    <rect x="38" y="150" width="76" height="24" rx="4" fill="${PALETTE.accentBg}" stroke="${PALETTE.accentBorder}" stroke-width="1"/>
    <text x="76" y="166" text-anchor="middle" fill="${PALETTE.accent}" font-family="${UI_FONT}" font-size="12" font-weight="600">Season 3</text>

    <text x="130" y="166" fill="${PALETTE.white}" font-family="${UI_FONT}" font-size="13" font-weight="600">16 repositories</text>
    <text x="236" y="166" fill="${PALETTE.white}" font-family="${UI_FONT}" font-size="13" font-weight="600">JavaScript</text>
    <text x="324" y="166" fill="${PALETTE.white}" font-family="${UI_FONT}" font-size="13" font-weight="600">&#9733; 1</text>

    <!-- Bio (exact 3-line layout) -->
    <text x="38" y="206" fill="${PALETTE.textBody}" font-family="${UI_FONT}" font-size="14">Junior Web Developer &amp; aspiring Network Engineer &#x1F4BB;&#x26A1;</text>
    <text x="38" y="228" fill="${PALETTE.textBody}" font-family="${UI_FONT}" font-size="14">Currently learning JavaScript, React, APIs, and</text>
    <text x="38" y="250" fill="${PALETTE.textBody}" font-family="${UI_FONT}" font-size="14">Datacom.</text>

    <!-- Action Buttons -->
    <rect x="38" y="294" width="136" height="44" rx="6" fill="${PALETTE.white}"/>
    <polygon points="58,309 58,323 70,316" fill="#0B0A09"/>
    <text x="78" y="321" fill="#0B0A09" font-family="${UI_FONT}" font-size="14" font-weight="700">View profile</text>

    <rect x="186" y="294" width="124" height="44" rx="6" fill="${PALETTE.btnDark}" stroke="${PALETTE.btnDarkBorder}" stroke-width="1"/>
    <circle cx="209" cy="316" r="7.5" fill="none" stroke="${PALETTE.white}" stroke-width="1.5"/>
    <circle cx="209" cy="312.5" r="0.9" fill="${PALETTE.white}"/>
    <line x1="209" y1="315.5" x2="209" y2="320" stroke="${PALETTE.white}" stroke-width="1.5" stroke-linecap="round"/>
    <text x="225" y="321" fill="${PALETTE.white}" font-family="${UI_FONT}" font-size="14" font-weight="700">More info</text>
  </g>

  <!-- Crisp outer border -->
  <rect x="0.5" y="0.5" width="853" height="423" rx="16" ry="16" fill="none" stroke="${PALETTE.cardBorder}" stroke-width="1"/>
</svg>`;

fs.writeFileSync(path.join(assetsDir, 'hero.svg'), heroSvg, 'utf8');

// ---------------------------------------------------------------------------
// Shared helper for PFP-toned thumbnail artwork
// ---------------------------------------------------------------------------
const CARD_TONES = {
  espresso: { c1: '#4D291A', c2: '#1C100B', shape: '#8B4D35' },  // warm wall terracotta
  sandstone: { c1: '#44332C', c2: '#191311', shape: '#B2968B' }, // tan plaster wall
  slate: { c1: '#2C3137', c2: '#14171A', shape: '#5E646E' },     // cool grey-slate jersey
  charcoal: { c1: '#353438', c2: '#161618', shape: '#74737B' },  // glasses & dark door frame
};

function thumbArtwork(id, toneKey, pattern, lines, rank = null) {
  const t = CARD_TONES[toneKey];
  const gradId = `grad-${id}`;
  const clipId = `clip-${id}`;

  let patternSvg = '';
  if (pattern === 'circle') {
    patternSvg = `
      <circle cx="152" cy="54" r="56" fill="${t.shape}" fill-opacity="0.22"/>
      <circle cx="156" cy="54" r="36" fill="${t.shape}" fill-opacity="0.28"/>`;
  } else if (pattern === 'rings') {
    patternSvg = `
      <circle cx="166" cy="54" r="24" fill="none" stroke="${t.shape}" stroke-width="1.5" stroke-opacity="0.32"/>
      <circle cx="166" cy="54" r="44" fill="none" stroke="${t.shape}" stroke-width="1.5" stroke-opacity="0.24"/>
      <circle cx="166" cy="54" r="64" fill="none" stroke="${t.shape}" stroke-width="1.5" stroke-opacity="0.16"/>`;
  } else if (pattern === 'stripes') {
    patternSvg = `
      <g transform="rotate(32 135 54)" fill="${t.shape}" fill-opacity="0.22">
        <rect x="105" y="-40" width="16" height="190"/>
        <rect x="135" y="-40" width="22" height="190"/>
        <rect x="171" y="-40" width="14" height="190"/>
      </g>`;
  }

  const titleSvg = lines.length === 2
    ? `<text x="14" y="78" fill="${PALETTE.pureWhite}" font-family="${DISPLAY_FONT}" font-size="20" font-weight="900" letter-spacing="0.3">${lines[0]}</text>
       <text x="14" y="97" fill="${PALETTE.pureWhite}" font-family="${DISPLAY_FONT}" font-size="20" font-weight="900" letter-spacing="0.3">${lines[1]}</text>`
    : `<text x="14" y="95" fill="${PALETTE.pureWhite}" font-family="${DISPLAY_FONT}" font-size="21" font-weight="900" letter-spacing="0.3">${lines[0]}</text>`;

  const rankSvg = rank
    ? `<text x="182" y="34" text-anchor="end" fill="#0B0A09" fill-opacity="0.45" stroke="${PALETTE.pureWhite}" stroke-width="1.4" font-family="${DISPLAY_FONT}" font-size="34" font-weight="900">${rank}</text>`
    : '';

  return {
    defs: `
      <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.c1}"/>
        <stop offset="100%" stop-color="${t.c2}"/>
      </linearGradient>
      <linearGradient id="shade-${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="35%" stop-color="${PALETTE.cardBg}" stop-opacity="0"/>
        <stop offset="100%" stop-color="${PALETTE.cardBg}" stop-opacity="0.62"/>
      </linearGradient>
      <clipPath id="${clipId}">
        <rect x="0" y="0" width="192" height="108" rx="8" ry="8"/>
      </clipPath>`,
    body: `
      <g clip-path="url(#${clipId})">
        <rect x="0" y="0" width="192" height="108" fill="url(#${gradId})"/>
        ${patternSvg}
        <rect x="0" y="0" width="192" height="108" fill="url(#shade-${id})"/>
        ${titleSvg}
        ${rankSvg}
      </g>
      <rect x="0.5" y="0.5" width="191" height="107" rx="8" ry="8" fill="none" stroke="#2D2825" stroke-width="0.75"/>`
  };
}

// ---------------------------------------------------------------------------
// 2. CONTINUE BUILDING (854 x 242)
// ---------------------------------------------------------------------------
const continueItems = [
  { id: 'cb1', tone: 'espresso', pattern: 'circle', lines: ['AI EDUCATION', 'ASSISTANT'], progress: 176, ep: 'S1:E1', time: 'updated 7 days ago' },
  { id: 'cb2', tone: 'sandstone', pattern: 'rings', lines: ['ROEST REST'], progress: 105, ep: 'S1:E2', time: 'updated 24 days ago' },
  { id: 'cb3', tone: 'slate', pattern: 'stripes', lines: ['ENSP', 'PRACTICE'], progress: 105, ep: 'S1:E3', time: 'updated 24 days ago' },
  { id: 'cb4', tone: 'charcoal', pattern: 'circle', lines: ['WEATHER APP'], progress: 22, ep: 'S1:E4', time: 'updated 6 mo ago' },
];

const cbArt = continueItems.map((item, i) => {
  const art = thumbArtwork(item.id, item.tone, item.pattern, item.lines);
  const x = 28 + i * 202;
  return {
    defs: art.defs,
    group: `
      <g transform="translate(${x}, 56)">
        ${art.body}
        <rect x="0" y="118" width="192" height="3" rx="1.5" fill="#25201D"/>
        <rect x="0" y="118" width="${item.progress}" height="3" rx="1.5" fill="${PALETTE.accent}"/>
        <text x="0" y="140" font-family="${UI_FONT}" font-size="11.5">
          <tspan fill="${PALETTE.pureWhite}" font-weight="700">${item.ep}</tspan>
          <tspan fill="${PALETTE.textMuted}"> &#183; ${item.time}</tspan>
        </text>
        <text x="0" y="159" fill="${PALETTE.textSub}" font-family="${UI_FONT}" font-size="11">No description yet</text>
      </g>`
  };
});

const continueSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="854" height="242" viewBox="0 0 854 242" role="img" aria-label="Continue building - most recently updated">
  <defs>${cbArt.map(a => a.defs).join('')}</defs>
  <rect x="0.5" y="0.5" width="853" height="241" rx="16" ry="16" fill="${PALETTE.cardBg}" stroke="${PALETTE.cardBorder}" stroke-width="1"/>
  <text x="28" y="36" font-family="${UI_FONT}">
    <tspan fill="${PALETTE.pureWhite}" font-size="17" font-weight="700">Continue building</tspan>
    <tspan dx="6" fill="${PALETTE.textMuted}" font-size="13" font-weight="400">most recently updated</tspan>
  </text>
  ${cbArt.map(a => a.group).join('')}
</svg>`;

fs.writeFileSync(path.join(assetsDir, 'continue-building.svg'), continueSvg, 'utf8');

// ---------------------------------------------------------------------------
// 3. TOP ON GITHUB (854 x 234)
// ---------------------------------------------------------------------------
const topItems = [
  { id: 'top1', rank: '01', tone: 'charcoal', pattern: 'circle', lines: ['WEATHER APP'], stars: '1', lang: 'JavaScript' },
  { id: 'top2', rank: '02', tone: 'slate', pattern: 'stripes', lines: ['GIT REPO', 'FETCH'], stars: '0', lang: 'CSS' },
  { id: 'top3', rank: '03', tone: 'espresso', pattern: 'circle', lines: ['AI EDUCATION', 'ASSISTANT'], stars: '0', lang: 'JavaScript' },
  { id: 'top4', rank: '04', tone: 'sandstone', pattern: 'rings', lines: ['ROEST REST'], stars: '0', lang: 'JavaScript' },
];

const topArt = topItems.map((item, i) => {
  const art = thumbArtwork(item.id, item.tone, item.pattern, item.lines, item.rank);
  const x = 28 + i * 202;
  return {
    defs: art.defs,
    group: `
      <g transform="translate(${x}, 54)">
        ${art.body}
        <text x="0" y="130" font-family="${UI_FONT}" font-size="11.5">
          <tspan fill="${PALETTE.pureWhite}" font-weight="700">&#9733; ${item.stars}</tspan>
          <tspan fill="${PALETTE.textMuted}"> &#183; ${item.lang}</tspan>
        </text>
        <text x="0" y="149" fill="${PALETTE.textSub}" font-family="${UI_FONT}" font-size="11">No description yet</text>
      </g>`
  };
});

const topSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="854" height="234" viewBox="0 0 854 234" role="img" aria-label="Top on GitHub - ranked by stars">
  <defs>${topArt.map(a => a.defs).join('')}</defs>
  <rect x="0.5" y="0.5" width="853" height="233" rx="16" ry="16" fill="${PALETTE.cardBg}" stroke="${PALETTE.cardBorder}" stroke-width="1"/>
  <text x="28" y="36" font-family="${UI_FONT}">
    <tspan fill="${PALETTE.pureWhite}" font-size="17" font-weight="700">Top on GitHub</tspan>
    <tspan dx="6" fill="${PALETTE.textMuted}" font-size="13" font-weight="400">ranked by stars</tspan>
  </text>
  ${topArt.map(a => a.group).join('')}
</svg>`;

fs.writeFileSync(path.join(assetsDir, 'top-on-github.svg'), topSvg, 'utf8');

// ---------------------------------------------------------------------------
// 4. CAST SKILL TILES (12 skills in original skillicons style, 1 clean row)
// ---------------------------------------------------------------------------
const skills = [
  {
    name: 'JavaScript',
    bg: '#F0DB4F',
    glyph: `<text x="39" y="40" text-anchor="end" fill="#323330" font-family="${UI_FONT}" font-size="22" font-weight="900" letter-spacing="-0.8">JS</text>`
  },
  {
    name: 'CSS3',
    bg: '#1572B6',
    glyph: `<path d="M13,11 H35 L33,34 L24,37.5 L15,34 Z" fill="#1B87D4"/>
            <path d="M16.5,16.5 H31.5 L31,20.2 H21 L21.3,22.8 H30.6 L29.6,31.5 L24,33.4 L18.4,31.5 L18,27.2 H21.6 L21.8,29.1 L24,29.9 L26.2,29.1 L26.6,26.1 H17.9 L17.6,22.8 H27.1 L27.4,20.2 H16.8 Z" fill="#FFFFFF"/>`
  },
  {
    name: 'HTML5',
    bg: '#E34F26',
    glyph: `<path d="M13,11 H35 L33,34 L24,37.5 L15,34 Z" fill="#F16529"/>
            <path d="M31.5,16.5 H16.5 L17.3,25.5 H26.8 L26.4,29.2 L24,29.9 L21.6,29.2 L21.4,27.3 H17.6 L18,31.6 L24,33.4 L30,31.6 L30.8,22.2 H20.8 L20.5,19.8 H31.1 Z" fill="#FFFFFF"/>`
  },
  {
    name: 'React',
    bg: '#242938',
    glyph: `<circle cx="24" cy="24" r="2.7" fill="#00D8FF"/>
            <ellipse cx="24" cy="24" rx="13.5" ry="5.2" fill="none" stroke="#00D8FF" stroke-width="1.7"/>
            <ellipse cx="24" cy="24" rx="13.5" ry="5.2" transform="rotate(60 24 24)" fill="none" stroke="#00D8FF" stroke-width="1.7"/>
            <ellipse cx="24" cy="24" rx="13.5" ry="5.2" transform="rotate(120 24 24)" fill="none" stroke="#00D8FF" stroke-width="1.7"/>`
  },
  {
    name: 'Next.js',
    bg: '#242938',
    glyph: `<circle cx="24" cy="24" r="13.5" fill="#000000" stroke="#FFFFFF" stroke-width="1.4"/>
            <path d="M18.5,30.5 V17.5 L31.2,33.5" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="29.5" y1="17.5" x2="29.5" y2="26.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>`
  },
  {
    name: 'Node.js',
    bg: '#242938',
    glyph: `<polygon points="24,10.5 35.5,17 35.5,31 24,37.5 12.5,31 12.5,17" fill="#539E43"/>
            <text x="24" y="28" text-anchor="middle" fill="#FFFFFF" font-family="${UI_FONT}" font-size="11.5" font-weight="800">JS</text>`
  },
  {
    name: 'Express.js',
    bg: '#242938',
    glyph: `<text x="24" y="29" text-anchor="middle" fill="#FFFFFF" font-family="${UI_FONT}" font-size="18" font-weight="400" letter-spacing="-0.6">ex</text>`
  },
  {
    name: 'MongoDB',
    bg: '#242938',
    glyph: `<path d="M24,10.5 C29,16.5 31.2,22.8 29,29.2 C27.6,33 25.2,35.2 24,36.2 C22.8,35.2 20.4,33 19,29.2 C16.8,22.8 19,16.5 24,10.5 Z" fill="#47A248"/>
            <path d="M24,10.5 C29,16.5 31.2,22.8 29,29.2 C27.6,33 25.2,35.2 24,36.2 Z" fill="#59B85A" fill-opacity="0.45"/>
            <line x1="24" y1="18" x2="24" y2="38.5" stroke="#C2C7CE" stroke-width="1.5" stroke-linecap="round"/>`
  },
  {
    name: 'Supabase',
    bg: '#242938',
    glyph: `<path d="M25.5,11 L14.5,25.5 H24 L22.5,37 L33.5,22.5 H24 Z" fill="#3ECF8E"/>
            <path d="M24,22.5 H33.5 L22.5,37 Z" fill="#249361"/>`
  },
  {
    name: 'Firebase',
    bg: '#242938',
    glyph: `<path d="M15.5,33 L18.5,13.5 L24,22 L28.2,16.5 L32.5,33 L24,37.5 Z" fill="#FFA000"/>
            <path d="M15.5,33 L24,22 L28.2,16.5 L32.5,33 L24,37.5 Z" fill="#FFCA28"/>
            <path d="M15.5,33 L23.5,19.2 L26.5,24.5 L15.5,33 Z" fill="#F57C00"/>`
  },
  {
    name: 'Java',
    bg: '#242938',
    glyph: `<path d="M17,24.5 H29 V28.5 C29,31.8 26.2,33.8 23,33.8 C19.8,33.8 17,31.8 17,28.5 Z" fill="#5382A1"/>
            <path d="M29,25.2 H31.5 C33.2,25.2 33.5,29.5 31.5,29.5 H29" fill="none" stroke="#5382A1" stroke-width="1.8"/>
            <path d="M21,19.8 C20.8,17.4 23.2,16.6 22.5,13.8 M25.4,19.8 C25.2,17.4 27.6,16.6 26.9,13.8" fill="none" stroke="#EA2D2E" stroke-width="1.7" stroke-linecap="round"/>
            <ellipse cx="23" cy="36.2" rx="8.5" ry="1.4" fill="#5382A1"/>`
  },
  {
    name: 'Datacom',
    bg: '#242938',
    glyph: `<circle cx="24" cy="14.5" r="2.8" fill="#00A8E8"/>
            <circle cx="14.5" cy="31.5" r="2.8" fill="#00A8E8"/>
            <circle cx="33.5" cy="31.5" r="2.8" fill="#00A8E8"/>
            <circle cx="24" cy="24.5" r="3.4" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
            <line x1="24" y1="17.3" x2="24" y2="21.1" stroke="#FFFFFF" stroke-width="1.6"/>
            <line x1="16.9" y1="30" x2="21.3" y2="26.5" stroke="#FFFFFF" stroke-width="1.6"/>
            <line x1="31.1" y1="30" x2="26.7" y2="26.5" stroke="#FFFFFF" stroke-width="1.6"/>`
  }
];

const tileSize = 48;
const tileGap = 10;
const castWidth = skills.length * tileSize + (skills.length - 1) * tileGap + 12; // 698px
const castHeight = 54;

const castTiles = skills.map((s, idx) => {
  const x = 6 + idx * (tileSize + tileGap);
  return `
    <g transform="translate(${x}, 3)">
      <title>${s.name}</title>
      <rect x="0" y="0" width="${tileSize}" height="${tileSize}" rx="10" ry="10" fill="${s.bg}"/>
      ${s.glyph}
    </g>`;
}).join('');

const castSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${castWidth}" height="${castHeight}" viewBox="0 0 ${castWidth} ${castHeight}" role="img" aria-label="Cast: JavaScript, CSS3, HTML5, React, Next.js, Node.js, Express.js, MongoDB, Supabase, Firebase, Java, Datacom">
  ${castTiles}
</svg>`;

fs.writeFileSync(path.join(assetsDir, 'cast.svg'), castSvg, 'utf8');

// ---------------------------------------------------------------------------
// 5. TOP LANGUAGES CARD (854 x 126, PFP-themed breakdown)
// ---------------------------------------------------------------------------
const langs = [
  { name: 'JavaScript', pct: 76, color: PALETTE.accent },      // warm terracotta from PFP
  { name: 'CSS', pct: 15, color: PALETTE.sandstone },          // sandstone wall from PFP
  { name: 'HTML', pct: 9, color: PALETTE.slateMuted },         // cool jersey slate from PFP
];
const barWidth = 798;
let barCursor = 0;
const barSegments = langs.map((l) => {
  const w = Math.round((l.pct / 100) * barWidth);
  const rect = `<rect x="${barCursor}" y="0" width="${w}" height="10" fill="${l.color}"/>`;
  barCursor += w;
  return rect;
}).join('');

const legendItems = [
  { x: 28, ...langs[0] },
  { x: 182, ...langs[1] },
  { x: 286, ...langs[2] },
].map((l) => `
  <circle cx="${l.x + 4}" cy="98" r="4.5" fill="${l.color}"/>
  <text x="${l.x + 15}" y="102" font-family="${UI_FONT}" font-size="13">
    <tspan fill="${PALETTE.pureWhite}" font-weight="700">${l.name}</tspan>
    <tspan fill="${PALETTE.textMuted}" font-weight="500"> ${l.pct}%</tspan>
  </text>`).join('');

const topLangsSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="854" height="126" viewBox="0 0 854 126" role="img" aria-label="Top languages: JavaScript 76%, CSS 15%, HTML 9%">
  <defs>
    <clipPath id="lang-bar-clip">
      <rect x="0" y="0" width="${barWidth}" height="10" rx="5" ry="5"/>
    </clipPath>
    <linearGradient id="lang-card-glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#19100B"/>
      <stop offset="55%" stop-color="${PALETTE.cardBg}"/>
      <stop offset="100%" stop-color="${PALETTE.cardBg}"/>
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="853" height="125" rx="16" ry="16" fill="url(#lang-card-glow)" stroke="${PALETTE.cardBorder}" stroke-width="1"/>
  <text x="28" y="36" font-family="${UI_FONT}">
    <tspan fill="${PALETTE.pureWhite}" font-size="17" font-weight="700">Top languages</tspan>
    <tspan dx="6" fill="${PALETTE.textMuted}" font-size="13" font-weight="400">codebase share across 16 repositories</tspan>
  </text>

  <rect x="700" y="18" width="126" height="24" rx="4" fill="${PALETTE.accentBg}" stroke="${PALETTE.accentBorder}" stroke-width="1"/>
  <text x="763" y="34" text-anchor="middle" fill="${PALETTE.accent}" font-family="${UI_FONT}" font-size="11.5" font-weight="600">Lead: JavaScript</text>

  <g transform="translate(28, 60)" clip-path="url(#lang-bar-clip)">
    ${barSegments}
  </g>

  ${legendItems}
</svg>`;

fs.writeFileSync(path.join(assetsDir, 'top-languages.svg'), topLangsSvg, 'utf8');

console.log('Generated SVGs in', assetsDir);
