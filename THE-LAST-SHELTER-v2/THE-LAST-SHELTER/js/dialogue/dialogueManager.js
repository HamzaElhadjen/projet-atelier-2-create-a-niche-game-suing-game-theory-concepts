import { DIALOGUES } from "./dialogueData.js";
import { setMood } from "../ui/mood.js";
import { playGame } from "../ui/miniGameUI.js";
import { state } from "../gameState.js";

const $ = (s) => document.querySelector(s);
let typer = null;
let thinker = null;

export function stopDialogue() {
  clearInterval(typer);
  clearTimeout(thinker);
}

export function startDialogue(npc, onEnd) {
  const d = DIALOGUES[npc.id];
  const played = state.npcs[npc.id].played;
  const menu = (opts) => {
    const el = $("#choices");
    el.innerHTML = "";
    opts.forEach(([t, fn]) => {
      const b = document.createElement("button");
      b.textContent = t;
      b.onclick = fn;
      el.append(b);
    });
    el.firstChild?.focus();
  };
  const say = (text, opts) => {
    stopDialogue();
    $("#choices").innerHTML = "";
    const out = $("#speech-text");
    let i = 0;
    out.textContent = "";
    setMood(npc.id, "talk");
    typer = setInterval(() => {
      out.textContent = text.slice(0, ++i);
      if (i >= text.length) {
        clearInterval(typer);
        setMood(npc.id, "idle");
        menu(opts);
      }
    }, 18);
  };
  const play = () => {
    stopDialogue();
    $("#speech").hidden = true;
    setMood(npc.id, "idle");
    playGame(npc, onEnd);
  };
  const offer = () => [["D'accord, jouons.", play], ["Pas maintenant.", onEnd]];

  $("#speech").hidden = false;
  $("#speech").style.setProperty("--c", npc.color);
  $("#speech-name").textContent = `${npc.name}, ${npc.role.toLowerCase()}`;
  $("#speech-text").textContent = "";
  $("#choices").innerHTML = "";
  setMood(npc.id, "think");
  thinker = setTimeout(() => {
    if (played) say(`Te revoilà ! Une autre partie ? Les points ne comptent plus, mais tu peux t'entraîner.`, [["Rejouons.", play], ["Plus tard.", onEnd]]);
    else say(d.a, d.c.map(([t, reply]) => [t, () => say(reply, offer())]));
  }, 650);
}
