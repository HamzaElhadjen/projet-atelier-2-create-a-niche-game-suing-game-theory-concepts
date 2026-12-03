// Custom immersive scenes. build(g,npc,round) returns HTML containing [data-i] choice elements;
// reveal(box,i,j) animates the outcome; delay = ms before the engine shows the result line.
const INK = `stroke="#1d1a1a" stroke-width="3" stroke-linejoin="round"`;
const ME = "#f0c9a0";
const hand = (k, c) => {
  const f = `fill="${c}" ${INK}`;
  const shapes = [
    `<rect x="24" y="34" width="52" height="46" rx="20" ${f}/><path d="M38 40v14M50 38v16M62 40v14" stroke="#1d1a1a" stroke-width="2.5" fill="none"/>`,
    `<rect x="28" y="48" width="44" height="36" rx="12" ${f}/>${[28, 40, 52, 64].map((x) => `<rect x="${x}" y="12" width="9" height="42" rx="4.5" ${f}/>`).join("")}`,
    `<rect x="30" y="52" width="40" height="32" rx="12" ${f}/><rect x="36" y="8" width="10" height="50" rx="5" transform="rotate(-14 41 58)" ${f}/><rect x="54" y="8" width="10" height="50" rx="5" transform="rotate(14 59 58)" ${f}/>`,
  ];
  return `<svg viewBox="0 0 100 100">${shapes[k]}</svg>`;
};
const buttons = (g) => `<div class="opts">${g.rows.map((r, i) => `<button type="button" data-i="${i}">${r}</button>`).join("")}</div>`;

export const STAGES = {
  rps: {
    delay: 1900,
    build: (g, npc) => `<div class="rps"><div class="hand l" id="hm">${hand(0, ME)}</div><div class="hand r" id="hn">${hand(0, npc.look.skin)}</div></div><div class="opts">${
      g.rows.map((r, i) => `<button type="button" data-i="${i}"><span class="mini">${hand(i, ME)}</span>${r}</button>`).join("")}</div>`,
    reveal(box, i, j) {
      const m = box.querySelector("#hm"), n = box.querySelector("#hn");
      m.classList.add("bump"); n.classList.add("bump");
      setTimeout(() => {
        m.classList.remove("bump"); n.classList.remove("bump");
        m.innerHTML = hand(i, ME);
        n.innerHTML = hand(j, box.dataset.skin || "#f0c9a0");
      }, 1300);
    },
  },
  hands: {
    delay: 1800,
    build: (g) => `<div class="hs">${[0, 1].map((c) => `<div class="col"><div class="hh her" data-c="${c}">${hand(0, "#8d5a3c")}</div><button type="button" class="mine" data-i="${c}"><span class="hand-btn">${hand(0, ME)}</span><span class="candy"></span>${g.rows[c]}</button></div>`).join("")}</div><p class="tip">Touche la main où cacher la friandise.</p>`,
    reveal(box, i, j) {
      const her = box.querySelectorAll(".her");
      her.forEach((h) => h.classList.add("wig"));
      setTimeout(() => { her.forEach((h) => h.classList.remove("wig")); box.querySelector(`.her[data-c="${j}"]`).classList.add("pick"); }, 700);
      setTimeout(() => box.querySelector(`.mine[data-i="${i}"]`).classList.add("open"), 1200);
    },
  },
  shelf: {
    delay: 1800,
    build: (g) => `<div class="shelf"><div class="board"></div><div class="pack"><b>BISCUITS</b><i></i><i></i></div><div class="arm am"></div><div class="arm an"></div></div>${buttons(g)}`,
    reveal(box, i, j) {
      const s = box.querySelector(".shelf");
      setTimeout(() => {
        if (i === 0) s.classList.add("me");
        if (j === 0) s.classList.add("him");
        s.classList.add(i === 0 && j === 0 ? "torn" : i === 0 ? "takeme" : j === 0 ? "takehim" : "none");
      }, 300);
    },
  },
  ticket: {
    delay: 1100,
    build: (g, npc, n) => `<div class="ticket"><small>QUESTION ${n + 1} SUR ${g.rounds}</small><p>${g.qs[n].t}</p></div><div class="opts"><button type="button" data-i="0">VRAI</button><button type="button" data-i="1">FAUX</button><button type="button" class="pass" data-i="2">Passer (−1)</button></div>`,
    reveal(box, i, j) {
      const ok = i === j;
      box.querySelector(".ticket").insertAdjacentHTML("beforeend", `<div class="stamp ${ok ? "yes" : "no"}">${i === 2 ? "PASSÉ" : ok ? "BONNE RÉPONSE" : "RATÉ"}</div>`);
    },
  },
  guard: {
    delay: 1800,
    build: () => `<div class="park"><div class="car"></div><div class="booth"><div class="mon"></div>M. Roche</div></div><div class="opts"><button type="button" data-i="0">Avouer : « C'est moi, désolé »</button><button type="button" data-i="1">Mentir : « Ce n'est pas ma voiture »</button></div>`,
    reveal(box, i, j) {
      const lied = i === 1 && j === 0;
      setTimeout(() => box.querySelector(".mon").classList.add(j === 0 ? "on" : "off"), 500);
      setTimeout(() => box.querySelector(".park").insertAdjacentHTML("beforeend", `<div class="stamp ${lied || i === 0 ? "no" : "yes"}">${lied ? "MENSONGE DÉCOUVERT : −6" : i === 0 ? "AMENDE : −2" : "AFFAIRE CLASSÉE"}</div>`), 1100);
    },
  },
};
