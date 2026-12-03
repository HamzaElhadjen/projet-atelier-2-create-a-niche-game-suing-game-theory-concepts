// One NPC as inline SVG, cartoon outlines. Moods are switched by CSS (data-mood).
const FRINGE = (c) => `<path d="M32 44Q34 20 60 20Q86 20 88 44Q74 32 60 32Q46 32 32 44Z" fill="${c}"/>`;
const HAIR = {
  short: (c) => ({ back: "", front: `<path d="M32 44Q31 15 60 15Q89 15 88 44Q78 29 60 29Q42 29 32 44Z" fill="${c}"/>` }),
  long: (c) => ({ back: `<path d="M29 50Q26 12 60 12Q94 12 91 50L93 96Q80 100 79 72L41 72Q40 100 27 96Z" fill="${c}"/>`, front: FRINGE(c) }),
  bob: (c) => ({ back: `<path d="M29 50Q26 12 60 12Q94 12 91 50L90 76Q60 82 30 76Z" fill="${c}"/>`, front: FRINGE(c) }),
  afro: (c) => ({ back: `<circle cx="60" cy="30" r="38" fill="${c}"/>`, front: "" }),
  curly: (c) => ({ back: `<circle cx="60" cy="30" r="32" fill="${c}"/><circle cx="34" cy="48" r="9" fill="${c}"/><circle cx="86" cy="48" r="9" fill="${c}"/>`, front: "" }),
  beanie: (c, a) => ({ back: "", front: `<path d="M31 42Q32 8 60 8Q88 8 89 42Z" fill="${a}"/><rect x="29" y="34" width="62" height="11" rx="5" fill="${c}"/>` }),
  cap: (c, a) => ({ back: "", front: `<path d="M31 42Q32 12 60 12Q88 12 89 42Z" fill="${a}"/><rect x="56" y="36" width="46" height="7" rx="3.5" fill="${a}"/>` }),
};
const eye = (x) => `<g class="eye"><ellipse cx="${x}" cy="49" rx="7" ry="8" fill="#fff"/><circle cx="${x + 2.5}" cy="50" r="3" fill="#1b1b2b" stroke="none"/></g>`;

export function buildCharacterSvg(a) {
  const hair = (HAIR[a.hair] || HAIR.short)(a.hairColor, a.accent);
  const glasses = a.extra === "glasses"
    ? `<g fill="rgba(255,255,255,.2)" stroke-width="2.5"><circle cx="47" cy="49" r="10"/><circle cx="73" cy="49" r="10"/><line x1="57" y1="49" x2="63" y2="49"/></g>` : "";
  const stache = a.extra === "mustache"
    ? `<path d="M49 59Q54 54 60 59Q66 54 71 59Q66 63 60 60Q54 63 49 59Z" fill="${a.hairColor}"/>` : "";
  return `<svg viewBox="0 0 120 190" aria-hidden="true">
<ellipse cx="60" cy="184" rx="34" ry="5" fill="rgba(0,0,0,.28)"/>
<g class="rig" stroke="#1d1a1a" stroke-width="2.4" stroke-linejoin="round">
${hair.back}
<rect x="42" y="126" width="15" height="52" rx="6" fill="${a.pants}"/><rect x="63" y="126" width="15" height="52" rx="6" fill="${a.pants}"/>
<rect x="37" y="172" width="22" height="11" rx="5.5" fill="#3a2a22"/><rect x="61" y="172" width="22" height="11" rx="5.5" fill="#3a2a22"/>
<g class="arm arm-l"><rect x="22" y="80" width="14" height="46" rx="7" fill="${a.shirt}"/><circle cx="29" cy="128" r="7" fill="${a.skin}"/></g>
<g class="arm arm-r"><rect x="84" y="80" width="14" height="46" rx="7" fill="${a.shirt}"/><circle cx="91" cy="128" r="7" fill="${a.skin}"/></g>
<rect x="34" y="76" width="52" height="58" rx="16" fill="${a.shirt}"/>
<rect x="34" y="114" width="52" height="8" fill="${a.accent}"/>
${a.apron ? `<rect x="40" y="98" width="40" height="36" rx="6" fill="${a.apron}"/>` : ""}${a.badge ? `<rect x="62" y="86" width="14" height="8" rx="2" fill="#fff"/>` : ""}
<rect x="54" y="64" width="12" height="16" fill="${a.skin}"/>
<g class="head">
<circle cx="32" cy="48" r="6" fill="${a.skin}"/><circle cx="88" cy="48" r="6" fill="${a.skin}"/>
<circle cx="60" cy="46" r="28" fill="${a.skin}"/>
${hair.front}
${eye(47)}${eye(73)}
<line class="brow brow-l" x1="39" y1="35" x2="55" y2="34"/><line class="brow brow-r" x1="65" y1="34" x2="81" y2="35"/>
<circle class="cheek" cx="40" cy="62" r="5" fill="rgba(255,100,100,.4)"/><circle class="cheek" cx="80" cy="62" r="5" fill="rgba(255,100,100,.4)"/>
<path class="m m-idle" d="M52 66Q60 69 68 66"/>
<path class="m m-sad" d="M52 70Q60 62 68 70"/>
<path class="m m-happy" d="M49 62Q60 77 71 62Z"/>
<ellipse class="m m-talk" cx="60" cy="67" rx="6" ry="5"/>
${glasses}${stache}
</g>
</g>
</svg>`;
}
