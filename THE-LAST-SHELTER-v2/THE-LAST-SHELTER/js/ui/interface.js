import { NPCS } from "../npc/npcData.js";
import { buildCharacterSvg } from "./characterSvg.js";
import { renderScoreboard } from "./scoreboard.js";
import { startDialogue, stopDialogue } from "../dialogue/dialogueManager.js";
import { setMood } from "./mood.js";

const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (l) => l[Math.floor(Math.random() * l.length)];
const BOTTLES = ["#d6332b", "#d6332b", "#3f8f45", "#3f8f45", "#e8a526", "#9a3b23"];
const BOXES = ["#f0b43c", "#e8774a", "#7fb069", "#e9d58b", "#d85a7f", "#6fa8c8"];
let active = null;

const shelfRows = (colors, n) => Array.from({ length: 3 }, () =>
  `<div class="row">${Array.from({ length: n }, () => `<b style="height:${rand(60, 100).toFixed(0)}%;background:${pick(colors)}"></b>`).join("")}</div>`).join("");

function buildScene() {
  const pane = () => `<div class="pane"><div class="tree"></div>${Array.from({ length: 18 }, () =>
    `<i class="drop" style="left:${rand(0, 100).toFixed(1)}%;animation-duration:${rand(0.5, 0.9).toFixed(2)}s;animation-delay:-${rand(0, 1).toFixed(2)}s"></i>`).join("")}</div>`;
  const bolt = `<svg class="bolt" viewBox="0 0 40 70"><polygon points="22,0 6,36 18,36 10,70 36,26 22,26 32,0" fill="#ffe14d" stroke="#1d1a1a" stroke-width="2"/></svg>`;
  const cups = Array.from({ length: 9 }, (_, i) => `<i style="left:${6 + i * 10}%"></i>`).join("");
  $("#scene").innerHTML = `
<div class="shelfL">${shelfRows(BOTTLES, 14)}<div class="sign" style="position:absolute;left:3cqw;top:21cqw;transform:rotate(-6deg)">BOISSONS</div></div>
<div class="door"><div class="sign" style="position:absolute;left:18%;top:8%;border:.2cqw solid #1d1a1a">STAFF</div></div>
<div class="counter">${cups}</div>
<div class="win">${pane()}${pane()}${bolt}</div>
<div class="baskets"></div><div class="heater"></div>
<div class="shelfR">${shelfRows(BOXES, 6)}<div class="sign" style="position:absolute;right:2cqw;top:19cqw;transform:rotate(7deg)">ÉPICERIE</div></div>`;
  $("#props").innerHTML = `
<div class="bag" style="left:-1%;bottom:-2%;background:#c5382f"></div>
<div class="bag" style="left:3%;bottom:20%;width:7cqw;background:#3e7d4e;transform:rotate(8deg)"></div>
<div class="cart" style="left:14%;bottom:-1%"></div><div class="crate" style="left:38%;bottom:-1%"></div>
<div class="bag" style="right:-1%;bottom:-3%;background:#e07a8a"></div>
<div class="cart" style="right:12%;bottom:0"></div><div id="lantern"></div>`;
}

function buildNpcs() {
  const layer = $("#npc-layer");
  for (const npc of NPCS) {
    const btn = document.createElement("button");
    btn.className = "npc";
    btn.type = "button";
    btn.dataset.id = npc.id;
    btn.dataset.mood = "idle";
    btn.style.cssText = `left:${npc.x}%;bottom:${npc.y}%;z-index:${100 - npc.y};--s:${npc.s};--c:${npc.color};--d:${npc.delay}`;
    btn.setAttribute("aria-label", `Parler à ${npc.name} : ${npc.role}`);
    btn.innerHTML = `${buildCharacterSvg(npc.look)}<span class="tag"><b>${npc.name}</b>${npc.role}</span>`;
    btn.onclick = (e) => {
      e.stopPropagation();
      focusNpc(npc);
    };
    layer.append(btn);
  }
}

function focusNpc(npc) {
  if ($("#mini").hidden === false) return;
  if (active && active !== npc) {
    stopDialogue();
    setMood(active.id, "idle");
  }
  active = npc;
  $("#game").style.setProperty("--fx", `${npc.x}%`);
  $("#game").classList.add("focused");
  document.querySelectorAll(".npc").forEach((el) => el.classList.toggle("active", el.dataset.id === npc.id));
  $("#hint").hidden = true;
  startDialogue(npc, release);
}

function release() {
  if (!active || $("#mini").hidden === false) return;
  stopDialogue();
  setMood(active.id, "idle");
  active = null;
  $("#game").classList.remove("focused");
  $("#speech").hidden = true;
  $("#hint").hidden = false;
  document.querySelectorAll(".npc").forEach((el) => el.classList.remove("active"));
}

export function initScene() {
  buildScene();
  buildNpcs();
  renderScoreboard();
  $("#world").addEventListener("click", release);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") release();
  });
}
