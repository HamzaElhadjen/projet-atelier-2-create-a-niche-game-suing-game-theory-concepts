import { state, ranking, TOTAL_CHALLENGES } from "../gameState.js";

export function renderScoreboard() {
  const rows = ranking()
    .map((r, i) => `<li class="${r.id === "player" ? "me" : ""}">
<span>${i + 1}</span><span>${r.name}</span>
${r.rel == null ? "<span></span>" : `<span class="rel" style="--v:${r.rel}%" title="Relationship with you"></span>`}
<span class="sc">${r.score}</span></li>`)
    .join("");
  document.querySelector("#scoreboard").innerHTML =
    `<h2>Basket race</h2><ol>${rows}</ol><p>${state.completedChallenges} of ${TOTAL_CHALLENGES} challenges done</p>`;
}
