// Each policy: (history, game) -> column index. Deterministic and testable.
// history entries: { me: player's row, npc: NPC's column, p: [playerPayoff, npcPayoff] }
const lastMe = (h) => h[h.length - 1].me;
export const POLICY = {
  leo: (h) => (h.filter((r) => r.me === 1).length >= 2 ? 1 : 0), // trusting until betrayed twice
  zack: () => 0, // plays his dominant strategy every time
  mia: () => 1, // stubbornly prefers chess
  marcel: (h) => (h.length ? lastMe(h) : 1), // distrustful tit for tat
  emma: () => 0,
  odile: () => 1, // her saddle-point column
  nina: (h, g) => { // best response to the player's observed frequencies
    const f = (h.filter((r) => r.me === 0).length + 1) / (h.length + 2);
    const e = g.pay[0].map((_, j) => f * g.pay[0][j][0] + (1 - f) * g.pay[1][j][0]);
    return e[0] <= e[1] ? 0 : 1;
  },
  sam: (h) => [0, 2, 1, 1, 0, 2][h.length % 6],
  tom: (h) => { // guards the player's most frequent exit
    if (!h.length) return 0;
    const n = [0, 0];
    h.forEach((r) => n[r.me]++);
    return n[0] >= n[1] ? 0 : 1;
  },
};
