import { NPCS } from "../npc/npcData.js";
import { state } from "../gameState.js";

const $ = (s) => document.querySelector(s);
let lastNext = "";

export function renderHud() {
  $("#hud").innerHTML = `<span>Points : <b>${state.playerScore}</b></span><span class="dots" title="Personnes rencontrées">${
    NPCS.map((n) => `<i class="${state.npcs[n.id].played ? "on" : ""}"></i>`).join("")}</span>`;
}

// Tells the player where the next person is. Cheap: only touches the DOM when the text changes.
export function setNext(px, text) {
  if (text == null) {
    const n = NPCS.find((x) => !state.npcs[x.id].played);
    text = !n ? "" : n.x > px ? `Prochain : ${n.name} ›` : `‹ Prochain : ${n.name}`;
  }
  if (text !== lastNext) { $("#next").textContent = text; $("#next").hidden = !text; lastNext = text; }
}
