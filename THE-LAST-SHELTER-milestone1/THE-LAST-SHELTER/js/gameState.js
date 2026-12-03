import { NPCS } from "./npc/npcData.js";

export const TOTAL_CHALLENGES = NPCS.length;

export const state = {
  stage: 1,
  playerScore: 0,
  completedChallenges: 0,
  npcs: Object.fromEntries(
    NPCS.map((n) => [n.id, { score: 0, relationship: 50, memory: [] }])
  ),
};

export function ranking() {
  const rows = [
    { id: "player", name: "You", score: state.playerScore, rel: null },
    ...NPCS.map((n) => ({
      id: n.id,
      name: n.name,
      score: state.npcs[n.id].score,
      rel: state.npcs[n.id].relationship,
    })),
  ];
  return rows.sort((a, b) => b.score - a.score);
}
