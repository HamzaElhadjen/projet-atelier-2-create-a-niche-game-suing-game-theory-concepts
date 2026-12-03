import { GAMES } from "../minigames/gamesData.js";
import { POLICY } from "../npc/npcStrategies.js";
import { pureNash, paretoOptimal } from "../systems/gameTheory.js";
import { state } from "../gameState.js";
import { setMood } from "./mood.js";
import { renderScoreboard } from "./scoreboard.js";

const $ = (s) => document.querySelector(s);
const sign = (v) => (v > 0 ? `+${v}` : `${v}`);

function table(g, hist, name) {
  const nash = pureNash(g).map(String);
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
  const box = $("#mini");
  const hist = [];
  const total = [0, 0];
  box.hidden = false;

  const round = () => {
    box.innerHTML = `<h3>${npc.name} · manche ${hist.length + 1} sur ${g.rounds}</h3><p>${g.q}</p>
<div class="opts">${g.rows.map((r, i) => `<button type="button" data-i="${i}">${r}</button>`).join("")}</div><div class="res" aria-live="polite"></div>`;
    box.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => choose(+b.dataset.i)));
    box.querySelector("button").focus();
  };

  const choose = (i) => {
    box.querySelectorAll("button").forEach((b) => (b.disabled = true));
    const j = POLICY[npc.id](hist, g);
    const p = g.pay[i][j];
    hist.push({ me: i, npc: j, p });
    total[0] += p[0];
    total[1] += p[1];
    setMood(npc.id, "think");
    box.querySelector(".res").textContent = `${npc.name} réfléchit...`;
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
    }, 900);
  };

  const finish = () => {
    const st = state.npcs[npc.id];
    const first = !st.played;
    if (first) {
      const best = Math.max(...g.pay.flat().map((p) => p[0] + p[1]));
      const zero = g.pay.flat().every((p) => p[0] + p[1] === 0);
      st.relationship = Math.max(0, Math.min(100, st.relationship + (zero || best <= 0 ? 2 : Math.round((20 * (total[0] + total[1])) / (best * g.rounds)) - 8)));
      state.playerScore += total[0];
      st.score += total[1];
      st.played = true;
      state.completedChallenges++;
      renderScoreboard();
    }
    st.memory.push(...hist);
    box.innerHTML = `<h3>${npc.name} · bilan</h3>
<p>Total : toi ${sign(total[0])}, ${npc.name} ${sign(total[1])}. ${first ? "" : "(Partie d'entraînement : les points ne comptent pas.)"}</p>
<p class="lesson">${g.lesson}</p>${g.extra ? `<p>${g.extra(hist)}</p>` : ""}${table(g, hist, npc.name)}`;
    const back = document.createElement("button");
    back.className = "next";
    back.type = "button";
    back.textContent = "Retour à l'abri";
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
