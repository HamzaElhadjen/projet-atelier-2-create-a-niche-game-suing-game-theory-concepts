// x = position in the store (cqw, store is 650 wide). s = size (children are smaller).
const L = (skin, shirt, pants, accent, hair, hairColor, extra = "none", more = {}) => ({ skin, shirt, pants, accent, hair, hairColor, extra, ...more });
export const NPCS = [
  { id: "noe", name: "Noé", role: "Le petit garçon", concept: "La somme nulle", color: "#6fcf8f", x: 90, s: 0.66, delay: "-0.4s", look: L("#f0c9a0", "#e8534a", "#3b6e9c", "#ffd23f", "short", "#7a4a2a") },
  { id: "lina", name: "Lina", role: "La fillette", concept: "La stratégie pure", color: "#f5a3c7", x: 145, s: 0.62, delay: "-1.1s", look: L("#8d5a3c", "#a46ad8", "#2f5f8f", "#fff", "bob", "#2a1a12") },
  { id: "odile", name: "Mamie Odile", role: "La vieille dame", concept: "L'optimum de Pareto", color: "#c9ccd2", x: 205, s: 0.92, delay: "-1.8s", look: L("#e8bda0", "#9ccf9a", "#7d5ba6", "#fff", "bun", "#b9bcc2", "glasses") },
  { id: "karim", name: "Karim", role: "L'employé de rayon", concept: "Le point selle", color: "#e8645c", x: 265, s: 1, delay: "-0.9s", look: L("#c68642", "#d8342c", "#2d3a4f", "#ffd23f", "cap", "#7a1f1a", "none", { badge: true, apron: "#8a1f1a" }) },
  { id: "marc", name: "Marc", role: "Un autre client", concept: "L'équilibre de Nash", color: "#8ec5ff", x: 325, s: 1, delay: "-2.1s", look: L("#e0ac69", "#5a7a8a", "#35405a", "#fff", "short", "#2b2b2b", "mustache") },
  { id: "hugo", name: "Hugo", role: "Le boulanger", concept: "La dominance de Pareto", color: "#f4d9a0", x: 385, s: 1, delay: "-0.6s", look: L("#f0c9a0", "#4f7fb8", "#3a3a4a", "#fff", "toque", "#ffffff", "none", { apron: "#ffffff" }) },
  { id: "yanis", name: "Yanis", role: "Le livreur", concept: "Le dilemme du prisonnier", color: "#ffb347", x: 450, s: 1, delay: "-1.5s", look: L("#8d5a3c", "#ffd23f", "#2f3b4a", "#cfd3d8", "cap", "#e07a1f", "none", { badge: true }) },
  { id: "roche", name: "M. Roche", role: "L'agent de sécurité", concept: "La stratégie mixte", color: "#7a8fb8", x: 520, s: 1.04, delay: "-2.4s", look: L("#e0ac69", "#2e3f66", "#232c45", "#ffd23f", "cap", "#1f2a4a", "mustache", { badge: true }) },
  { id: "sonia", name: "Sonia", role: "La caissière", concept: "La stratégie dominante", color: "#6fcf8f", x: 590, s: 0.98, delay: "-0.2s", look: L("#f6d3b3", "#2e8b57", "#2d3a4f", "#fff", "bob", "#c8542b", "none", { badge: true }) },
];
export const getNpc = (id) => NPCS.find((n) => n.id === id);
