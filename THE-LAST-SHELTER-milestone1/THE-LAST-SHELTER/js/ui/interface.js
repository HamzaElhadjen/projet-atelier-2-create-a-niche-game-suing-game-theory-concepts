import { NPCS } from "../npc/npcData.js";
import { buildCharacterSvg } from "./characterSvg.js";
import { renderScoreboard } from "./scoreboard.js";

const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const PRODUCT_COLORS = ["#e4572e", "#f3a712", "#29a19c", "#5b8e7d", "#a8c686", "#d65db1", "#4b88a2", "#f6e27f"];
const AISLES = ["Snacks", "Drinks", "Bakery"];

let active = null;
let typer = null;
let thinker = null;

export function setMood(id, mood) {
  const el = document.querySelector(`.npc[data-id="${id}"]`);
  if (el) el.dataset.mood = mood;
}

function buildWindows() {
  $("#windows").innerHTML = [5, 37.5, 70].map((left) => {
    const drops = Array.from({ length: 22 }, () =>
      `<i class="drop" style="left:${rand(0, 100).toFixed(1)}%;animation-duration:${rand(0.5, 0.9).toFixed(2)}s;animation-delay:-${rand(0, 1).toFixed(2)}s"></i>`
    ).join("");
    return `<div class="window" style="left:${left}%"><div class="cloud"></div>${drops}</div>`;
  }).join("");
}

function buildShelves() {
  $("#shelves").innerHTML = AISLES.map((label) => {
    const rows = Array.from({ length: 3 }, () =>
      `<div class="row">${Array.from({ length: 12 }, () =>
        `<b style="height:${rand(55, 100).toFixed(0)}%;background:${pick(PRODUCT_COLORS)}"></b>`
      ).join("")}</div>`
    ).join("");
    return `<div class="unit" data-label="${label}">${rows}</div>`;
  }).join("");
}

function buildNpcs() {
  const layer = $("#npc-layer");
  layer.innerHTML = "";
  for (const npc of NPCS) {
    const btn = document.createElement("button");
    btn.className = "npc";
    btn.type = "button";
    btn.dataset.id = npc.id;
    btn.dataset.mood = "idle";
    btn.style.cssText = `left:${npc.x}%;bottom:${npc.y}%;z-index:${100 - npc.y};--c:${npc.color};--d:${npc.delay}`;
    btn.setAttribute("aria-label", `Talk to ${npc.name}, ${npc.role}`);
    btn.innerHTML = `${buildCharacterSvg(npc.look)}<span class="tag"><b>${npc.name}</b>${npc.role}</span>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      focusNpc(npc);
    });
    layer.append(btn);
  }
}

function say(npc, text) {
  clearInterval(typer);
  const out = $("#speech-text");
  let i = 0;
  out.textContent = "";
  setMood(npc.id, "talk");
  typer = setInterval(() => {
    out.textContent = text.slice(0, ++i);
    if (i >= text.length) {
      clearInterval(typer);
      setMood(npc.id, "idle");
    }
  }, 22);
}

function focusNpc(npc) {
  if (active && active !== npc) setMood(active.id, "idle");
  active = npc;
  clearInterval(typer);
  clearTimeout(thinker);
  $("#game").style.setProperty("--fx", `${npc.x}%`);
  $("#game").classList.add("focused");
  document.querySelectorAll(".npc").forEach((el) => el.classList.toggle("active", el.dataset.id === npc.id));
  $("#speech").hidden = false;
  $("#speech").style.setProperty("--c", npc.color);
  $("#speech-name").textContent = `${npc.name}, ${npc.role.toLowerCase()}`;
  $("#speech-text").textContent = "";
  $("#hint").hidden = true;
  setMood(npc.id, "think");
  thinker = setTimeout(() => say(npc, npc.intro), 650);
  // Milestone 2 hook: the dialogue manager will listen for this event.
  document.dispatchEvent(new CustomEvent("npc:select", { detail: { npc } }));
}

function release() {
  if (!active) return;
  clearInterval(typer);
  clearTimeout(thinker);
  setMood(active.id, "idle");
  active = null;
  $("#game").classList.remove("focused");
  $("#speech").hidden = true;
  $("#hint").hidden = false;
  document.querySelectorAll(".npc").forEach((el) => el.classList.remove("active"));
}

export function initScene() {
  buildWindows();
  buildShelves();
  buildNpcs();
  renderScoreboard();
  $("#world").addEventListener("click", release);
  $("#speech-close").addEventListener("click", release);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") release();
  });
}
