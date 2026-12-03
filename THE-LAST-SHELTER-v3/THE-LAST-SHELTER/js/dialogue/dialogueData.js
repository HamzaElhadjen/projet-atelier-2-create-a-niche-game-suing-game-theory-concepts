// a = opening line; c = [player option, NPC reply]. After any reply: play the game or leave.
export const DIALOGUES = {
  noe: { a: `Eh, toi ! Tu sais jouer à pierre, feuille, ciseaux ? Je suis le champion du magasin !`, c: [
    [`Je suis imbattable.`, `On verra ça ! Six manches, et on compte les points.`],
    [`Comment on gagne ?`, `Facile : un point pour celui qui gagne, un point en moins pour celui qui perd.`]] },
  lina: { a: `Chut... j'ai une friandise ! Tu la caches dans une main, et moi je devine laquelle.`, c: [
    [`Tu devines toujours bien ?`, `Presque ! Je regarde bien tes mains, tu sais.`],
    [`Je cacherai toujours dans la même.`, `Oh oui, fais ça ! Ce sera trop facile.`]] },
  odile: { a: `Bonjour mon grand. Regarde ces belles pommes. J'aimerais les partager avec toi, mais comment faire ?`, c: [
    [`Je prends la plus grosse part.`, `Tu peux, mais regarde bien ce que ça me laisse.`],
    [`Partageons à égalité.`, `C'est gentil. Mais il y a plusieurs façons de partager, et certaines sont franchement bêtes.`]] },
  karim: { a: `Attention, je remplis les rayons ! Il y a une promo cachée dans une allée aujourd'hui. Tu joues ?`, c: [
    [`Une promo ? Où ça ?`, `Dans une des trois allées. Mais mon chariot en bloque une. À toi de choisir ta route.`],
    [`Tu bloques laquelle ?`, `Ça, c'est mon secret... mais tu peux le deviner en jouant.`]] },
  marc: { a: `Oh... c'est le dernier paquet de biscuits. Je le voulais, mais toi aussi on dirait ?`, c: [
    [`Je le prends, désolé.`, `On verra bien... on tend la main en même temps ?`],
    [`Prends-le, je te le laisse.`, `C'est gentil. Mais je ne garantis pas que je ferai pareil.`]] },
  hugo: { a: `Bonjour ! Pour la fournée du soir, si on met nos farines en commun, le pain sera meilleur pour tous.`, c: [
    [`Je mets la mienne.`, `Super ! Mais méfie-toi : tout le monde ne joue pas le jeu.`],
    [`Pourquoi te faire confiance ?`, `Bonne question. À toi de voir comment je réagis.`]] },
  yanis: { a: `Une seule place au quai de déchargement ! Tu veux t'y mettre ? Dis-moi comment on fait.`, c: [
    [`Chacun son tour.`, `Ça me va, si l'autre le fait aussi.`],
    [`Je passe devant.`, `Hé ! Dans ce cas, je ne te laisserai pas faire non plus.`]] },
  roche: { a: `Monsieur, c'est bien votre véhicule, garé en travers sur deux places ? Je dois consigner ça.`, c: [
    [`Oui, c'est le mien, je me suis garé trop vite.`, `Hum. Je vais peut-être vérifier les caméras... ou peut-être pas.`],
    [`Non, je ne vois pas de quoi vous parlez.`, `Ah oui ? On va voir si les caméras sont du même avis.`]] },
  sonia: { a: `Bienvenue aux caisses ! Si tu réponds juste à mes questions vrai ou faux, tu peux gagner un panier gratuit.`, c: [
    [`Et si je ne sais pas ?`, `Tu peux passer, mais ça te coûte un point.`],
    [`Je suis prêt.`, `Alors, trois questions !`]] },
};
