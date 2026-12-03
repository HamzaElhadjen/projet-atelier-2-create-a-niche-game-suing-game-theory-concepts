// One mini-game per NPC. pay[i][j] = [player, npc]; zs:true means pay holds the player's gain only.
const RAW = {
  leo: {
    q: `Deux paquets de biscuits sur la table. Chacun choisit en secret.`,
    rows: ["Partager", "Tout garder"], cols: ["Partager", "Tout garder"],
    pay: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]],
    lesson: `Tout garder rapporte toujours plus, quoi que fasse l'autre : c'est la stratégie dominante. Mais quand les deux la jouent, on finit à 1 chacun au lieu de 3. C'est le dilemme du prisonnier.`,
  },
  zack: {
    q: `Où dormir cette nuit ? Chacun choisit son coin en secret.`,
    rows: ["Près du chauffage", "Près de la porte", "Près de la fenêtre"], cols: ["Près du chauffage", "Près de la porte", "Près de la fenêtre"],
    pay: [[[4, 3], [1, 2], [2, 1]], [[3, 4], [3, 3], [1, 0]], [[2, 4], [2, 1], [5, 0]]],
    lesson: `Pour Zack, le chauffage est meilleur quoi que tu fasses : sa stratégie dominante. Sachant ça, ta meilleure réponse est de choisir le chauffage aussi. Le gros gain de 5 n'existe que si Zack joue la fenêtre, et il ne la jouera jamais.`,
  },
  mia: {
    q: `Ce soir, vous jouez ensemble. Cartes ou échecs ? Vous choisissez en même temps.`,
    rows: ["Cartes", "Échecs"], cols: ["Cartes", "Échecs"],
    pay: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]],
    lesson: `Il y a deux issues stables : (Cartes, Cartes) et (Échecs, Échecs). Dans chacune, aucun des deux n'a intérêt à changer seul : ce sont des équilibres de Nash. La vraie difficulté est de choisir le même jeu.`,
  },
  marcel: {
    q: `Un ragoût pour la nuit : tu mets tes conserves dans la marmite commune, ou tu manges les tiennes ?`,
    rows: ["Mettre dans la marmite", "Manger les siennes"], cols: ["Mettre dans la marmite", "Manger les siennes"], rounds: 3,
    pay: [[[4, 4], [0, 3]], [[3, 0], [2, 2]]],
    lesson: `Se partager le ragoût (4 / 4) est meilleur pour chacun que manger séparément (2 / 2) : on dit que le premier résultat domine l'autre au sens de Pareto. Les deux sont stables, mais le premier demande de la confiance, et Marcel copie ton dernier geste.`,
  },
  emma: {
    q: `Comment répartir les 10 boîtes de conserve de la réserve avec Emma ?`,
    rows: ["8 pour moi, 2 pour Emma", "6 pour moi, 4 pour Emma", "5 chacun", "Chacun cuisine de son côté (la moitié se perd)"], cols: ["Emma accepte"],
    pay: [[[8, 2]], [[6, 4]], [[5, 5]], [[3, 3]]],
    lesson: `Les trois premiers partages sont des optimums de Pareto : impossible d'aider l'un sans pénaliser l'autre. Le dernier gaspille : le partage 5 / 5 donne plus aux deux. Un optimum de Pareto n'est pas forcément équitable, il est seulement sans gaspillage.`,
  },
  odile: {
    q: `Tu rapportes des boîtes de l'arrière-boutique. Choisis ton couloir ; Odile surveille un rayon.`,
    rows: ["Couloir A", "Couloir B", "Couloir C"], cols: ["Rayon 1", "Rayon 2", "Rayon 3"], zs: true,
    pay: [[3, 2, 4], [5, 1, 6], [1, 0, 7]],
    lesson: `Le couloir A te garantit au moins 2 boîtes, quoi que fasse Odile. Et Odile ne peut pas te limiter à moins de 2 en surveillant le rayon 2. Cette case, minimum de sa ligne et maximum de sa colonne, est un point selle.`,
  },
  nina: {
    q: `Nina ferme une caisse. Tu choisis ta file pour attraper la dernière brioche.`,
    rows: ["File 1", "File 2"], cols: ["Caisse 1 fermée", "Caisse 2 fermée"], rounds: 6, zs: true,
    pay: [[-2, 3], [1, -1]],
    extra: (h) => `Tu as choisi la file 1 pendant ${Math.round(100 * h.filter((r) => r.me === 0).length / h.length)} % des manches. La proportion qui te protège le mieux est d'environ 29 % (2 sur 7).`,
    lesson: `Aucune file n'est sûre : si tu es prévisible, Nina te piège. La parade est une stratégie mixte : choisir au hasard avec les bonnes proportions, environ 2 fois sur 7 la file 1.`,
  },
  sam: {
    q: `Pierre, feuille, ciseaux. Un point pour qui gagne, un point de moins pour qui perd.`,
    rows: ["Pierre", "Feuille", "Ciseaux"], cols: ["Pierre", "Feuille", "Ciseaux"], rounds: 6, zs: true,
    pay: [[0, -1, 1], [1, 0, -1], [-1, 1, 0]],
    lesson: `À chaque manche, ce que l'un gagne, l'autre le perd : la somme est toujours nulle. Aucun choix fixe n'est sûr ici, il n'y a pas de point selle : mieux vaut jouer imprévisible.`,
  },
  tom: {
    q: `Tu veux rejoindre la réserve sans que Tom te voie. Porte ou fenêtre ?`,
    rows: ["Porte", "Fenêtre"], cols: ["Tom guette la porte", "Tom guette la fenêtre"], rounds: 4,
    pay: [[[0, 1], [2, 0]], [[2, 0], [0, 1]]],
    extra: (h) => `Tu as joué la même option ${Math.max(h.filter((r) => r.me === 0).length, h.filter((r) => r.me === 1).length)} fois sur ${h.length}.`,
    lesson: `Toujours choisir la même option est une stratégie pure : un plan fixe et simple. Mais Tom a fini par le repérer et t'attendre au bon endroit. Un plan prévisible se fait exploiter.`,
  },
};
export const GAMES = Object.fromEntries(Object.entries(RAW).map(([k, g]) => [
  k, { rounds: 1, ...g, pay: g.zs ? g.pay.map((r) => r.map((v) => [v, -v])) : g.pay },
]));
