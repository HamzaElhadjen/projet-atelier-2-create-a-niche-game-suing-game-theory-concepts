import { GAMES } from "../minigames/gamesData.js";
import { POLICY } from "../npc/npcStrategies.js";
import { STAGES } from "./stages.js";
import { pureNash, paretoOptimal } from "../systems/gameTheory.js";
import { state } from "../gameState.js";
import { setMood } from "./mood.js";
import { renderHud } from "./hud.js";

const $ = (s) => document.querySelector(s);
const sign = (v) => (v > 0 ? `+${v}` : `${v}`);

function table(g, hist, name) {
  const nash = g.noNash ? [] : pureNash(g).map(String);
  const po = paretoOptimal(g).map(String);
  const head = `<tr><th></th>${g.cols.map((c) => `<th>${c}</th>`).join("")}</tr>`;
  const body = g.rows.map((r, i) => `<tr><th>${r}</th>${g.cols.map((_, j) => {
    const cls = `${nash.includes(`${i},${j}`) ? "eq" : ""} ${hist.some((x) => x.me === i && x.npc === j) ? "hit" : ""}`;
    return `<td class="${cls}">${g.pay[i][j].join(" / ")}${po.includes(`${i},${j}`) ? " ★" : ""}</td>`;
  }).join("")}</tr>`).join("");
  return `<table class="mx">${head}${body}</table><p class="legend">Gains : toi / ${name}. Cadre bleu : équilibre de Nash. ★ : optimum de Pareto. Fond jaune : ce qui s'est joué.</p>`;
}

export function playGame(npc, done) {
  const g = GAMES[npc.id];
  const stg = STAGES[g.stage];
  const box = $("#mini");
  const hist = [];
  const total = [0, 0];
  box.hidden = false;
  box.dataset.skin = npc.look.skin;

  const round = () => {
    const n = hist.length;
    box.innerHTML = `<h3>${npc.name}${g.rounds > 1 ? ` : manche ${n + 1} sur ${g.rounds}` : ""}</h3><p>${g.q}</p>${
      stg ? stg.build(g, npc, n) : `<div class="opts">${g.rows.map((r, i) => `<button type="button" data-i="${i}">${r}</button>`).join("")}</div>`
    }<div class="res" aria-live="polite"></div>`;
    box.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => choose(+b.dataset.i)));
    box.querySelector("[data-i]")?.focus();
  };

  const choose = (i) => {
    box.querySelectorAll("[data-i]").forEach((b) => (b.disabled = true));
    const j = POLICY[npc.id](hist, g);
    const p = g.pay[i][j];
    hist.push({ me: i, npc: j, p });
    total[0] += p[0];
    total[1] += p[1];
    setMood(npc.id, "think");
    box.querySelector(".res").textContent = `${npc.name} réfléchit...`;
    stg?.reveal(box, i, j, p, g);
    setTimeout(() => {
      setMood(npc.id, p[1] >= p[0] ? "happy" : "sad");
      const last = hist.length >= g.rounds;
      box.querySelector(".res").innerHTML = `Toi : ${g.rows[i]} (${sign(p[0])}) · ${npc.name} : ${g.cols[j]} (${sign(p[1])})`;
      const next = document.createElement("button");
      next.className = "next";
      next.type = "button";
      next.textContent = last ? "Voir ce qu'il faut retenir" : "Manche suivante";
      next.onclick = last ? finish : round;
      box.append(next);
      next.focus();
    }, stg?.delay || 900);
  };

  const finish = () => {
    const st = state.npcs[npc.id];
    const first = !st.played;
    if (first) {
      state.playerScore += total[0];
      st.score += total[1];
      st.played = true;
      renderHud();
    }
    st.memory.push(...hist);
    box.innerHTML = `<h3>${npc.name} : ce qu'il faut retenir</h3>
<p>Total : toi ${sign(total[0])}, ${npc.name} ${sign(total[1])}. ${first ? "" : "(Partie d'entraînement : les points ne comptent pas.)"}</p>
<p class="lesson">${g.lesson}</p>${g.extra ? `<p>${g.extra(hist)}</p>` : ""}${g.noTable ? "" : table(g, hist, npc.name)}`;
    const back = document.createElement("button");
    back.className = "next";
    back.type = "button";
    back.textContent = "Continuer ma visite";
    back.onclick = () => {
      box.hidden = true;
      setMood(npc.id, "idle");
      done();
    };
    box.append(back);
    back.focus();
  };

  round();
}
