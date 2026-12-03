export const PRIZE = "a free shopping basket";

// x / y = position in % of the scene (x from the left, y from the floor line).
export const NPCS = [
  {
    id: "leo", name: "Leo", role: "The Cooperative",
    color: "#4aa3df", x: 14, y: 6, delay: "-0.4s",
    strategy: "trusting", game: "prisoners-dilemma",
    look: { skin: "#f1c27d", shirt: "#4aa3df", pants: "#2f4a6b", accent: "#ffd23f", hair: "cap", hairColor: "#6b3e26", extra: "none" },
    intro: "Hey! This storm doesn't seem to be stopping anytime soon. Want to play a little game?",
  },
  {
    id: "zack", name: "Zack", role: "The Strategist",
    color: "#9b6bdc", x: 32, y: 13, delay: "-1.3s",
    strategy: "best-response", game: "simultaneous-choice",
    look: { skin: "#c68642", shirt: "#6c3fb5", pants: "#23233a", accent: "#ffcf70", hair: "short", hairColor: "#17131a", extra: "glasses" },
    intro: "Stuck here with nothing to do? Good. I like a contest where the best head wins.",
  },
  {
    id: "mia", name: "Mia", role: "The Negotiator",
    color: "#f39c4a", x: 50, y: 5, delay: "-2.1s",
    strategy: "fair-minded", game: "ultimatum",
    look: { skin: "#f6d3b3", shirt: "#f39c4a", pants: "#4a5d6e", accent: "#ffffff", hair: "long", hairColor: "#b5481f", extra: "none" },
    intro: "Hello! Since we're all stuck here, maybe we can settle something together. Care to talk?",
  },
  {
    id: "marcel", name: "Marcel", role: "The Distrustful",
    color: "#9aa7ad", x: 68, y: 13, delay: "-0.9s",
    strategy: "tit-for-tat", game: "repeated-dilemma",
    look: { skin: "#e0ac69", shirt: "#7f8c8d", pants: "#2e3b3f", accent: "#c0392b", hair: "cropped", hairColor: "#c9ced1", extra: "mustache" },
    intro: "Hm. You're the one I saw by the dairy aisle. I'll remember how this goes.",
  },
  {
    id: "emma", name: "Emma", role: "The Social One",
    color: "#4fcf87", x: 86, y: 6, delay: "-1.7s",
    strategy: "community", game: "public-goods",
    look: { skin: "#8d5524", shirt: "#2ecc71", pants: "#35566b", accent: "#fff3a8", hair: "bun", hairColor: "#2a1a12", extra: "none" },
    intro: "Come on, everyone in! A prize like that tastes better when we all pull together.",
  },
];

export const getNpc = (id) => NPCS.find((n) => n.id === id);
