// x / y = position (% of the scene), s = size. One NPC per game theory concept.
const L = (skin, shirt, pants, accent, hair, hairColor, extra = "none") => ({ skin, shirt, pants, accent, hair, hairColor, extra });
export const NPCS = [
  { id: "leo", name: "Leo", role: "Le dilemme du prisonnier", color: "#4fc3c9", x: 14, y: 17, s: 0.88, delay: "-0.4s", look: L("#f6d3b3", "#e8e23a", "#3b6e9c", "#1f8a96", "beanie", "#157a86") },
  { id: "mia", name: "Mia", role: "L'équilibre de Nash", color: "#f08ab8", x: 32, y: 17, s: 0.88, delay: "-2.1s", look: L("#8d5a3c", "#f08a24", "#6a2f9a", "#ffffff", "afro", "#e83e8c") },
  { id: "odile", name: "Odile", role: "Le point selle", color: "#c9ccd2", x: 50, y: 17, s: 0.88, delay: "-1.2s", look: L("#e8bda0", "#f2c230", "#d63b3b", "#d63b3b", "long", "#b9bcc2") },
  { id: "marcel", name: "Marcel", role: "La dominance de Pareto", color: "#f4b6c8", x: 68, y: 17, s: 0.88, delay: "-0.9s", look: L("#f0c9a0", "#f5d731", "#3d7f8c", "#e9a2b8", "beanie", "#ffffff", "mustache") },
  { id: "sam", name: "Sam", role: "La somme nulle", color: "#6fcf8f", x: 86, y: 17, s: 0.88, delay: "-1.7s", look: L("#f0c9a0", "#2e8b57", "#e6a0b5", "#ffffff", "bob", "#c8542b") },
  { id: "zack", name: "Zack", role: "La stratégie dominante", color: "#8ec06c", x: 9, y: 3, s: 1, delay: "-1.3s", look: L("#e0ac69", "#4f9a4a", "#2f6b73", "#5a6b2d", "cap", "#6a3b1f", "mustache") },
  { id: "nina", name: "Nina", role: "La stratégie mixte", color: "#f5a3c7", x: 30, y: 3, s: 0.78, delay: "-0.2s", look: L("#8d5a3c", "#2fa88f", "#3a3a6a", "#ffffff", "bob", "#f08fb4") },
  { id: "emma", name: "Emma", role: "L'optimum de Pareto", color: "#e8645c", x: 70, y: 3, s: 1, delay: "-2.4s", look: L("#8a5a3c", "#d8342c", "#2d6aa8", "#f2c14e", "curly", "#5a2d1c") },
  { id: "tom", name: "Tom", role: "La stratégie pure", color: "#6f93d8", x: 91, y: 3, s: 1, delay: "-0.7s", look: L("#e0ac69", "#3a5fa8", "#3b3b4f", "#ffd23f", "short", "#2b2b2b", "glasses") },
];
export const getNpc = (id) => NPCS.find((n) => n.id === id);
