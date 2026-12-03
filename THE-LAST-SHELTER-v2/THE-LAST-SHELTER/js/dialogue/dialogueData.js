// a = opening line; c = [player option, NPC reply]. After any reply: play the game or leave.
export const DIALOGUES = {
  leo: { a: `Salut ! Cette tempête n'est pas près de s'arrêter. Tu veux faire un petit jeu pour passer le temps ?`, c: [
    [`Un jeu ? Lequel ?`, `On a deux paquets de biscuits à se partager. Chacun choisit en secret : partager ou tout garder.`],
    [`Qu'est-ce qu'on gagne ?`, `Des points pour le panier gratuit ! Mais les points dépendent de ce que nous choisissons tous les deux.`],
    [`Je ne te fais pas confiance.`, `Ça me peine, mais je comprends. Joue comme tu le sens, je ne t'en voudrai pas.`]] },
  zack: { a: `Tout le monde papote, moi je calcule. Il va falloir choisir où dormir cette nuit.`, c: [
    [`Il y a de la place partout.`, `Pas tout à fait. Le chauffage, la porte, la fenêtre : le confort dépend aussi du choix de l'autre.`],
    [`Tu as déjà choisi ?`, `Évidemment. Mais je ne te dis rien. Choisis, et on compare.`],
    [`Tu es toujours aussi sûr de toi ?`, `Je suis surtout toujours en train de chercher le meilleur coup.`]] },
  mia: { a: `Bonsoir ! On est coincés un moment. Je propose une soirée jeux, mais encore faut-il s'accorder.`, c: [
    [`Cartes ou échecs, c'est pareil.`, `Pas pour moi ! Mais l'important, c'est de jouer au même jeu : seul devant le sien, ça ne sert à rien.`],
    [`Et si on choisit différemment ?`, `Alors chacun reste devant son jeu, sans partenaire. Zéro pour tous les deux.`],
    [`Je prends ce que tu prends.`, `Malin ! Mais nous choisirons en même temps, sans nous le dire.`]] },
  marcel: { a: `Hm. Je t'ai vu rôder près du rayon laitier. Je me méfie de tout le monde ici.`, c: [
    [`Tu n'as aucune raison de te méfier.`, `Ça reste à voir. Je regarde ce que tu fais, pas ce que tu dis.`],
    [`On pourrait cuisiner un ragoût ensemble.`, `Un ragoût commun ? Si l'un met ses conserves et que l'autre garde les siennes, le premier est volé.`],
    [`Quelqu'un t'a trahi ?`, `Je me souviens de tout, jeune homme. Chaque geste compte.`]] },
  emma: { a: `Venez, venez ! Il y a des tas de conserves dans la réserve. Répartissons-les intelligemment.`, c: [
    [`Je prends la plus grosse part.`, `Tu peux, mais regarde bien ce que ça change pour moi.`],
    [`Partageons à égalité.`, `Pourquoi pas, mais il y a d'autres manières de faire. Certaines sont mauvaises pour tout le monde.`],
    [`Tu proposes quoi ?`, `J'ai quatre façons de répartir. À toi de choisir celle qui te convient.`]] },
  odile: { a: `Mes jambes ne me portent plus très loin, mais ma tête fonctionne encore. Il nous faut des vivres de l'arrière-boutique.`, c: [
    [`J'y vais. Quel couloir ?`, `Il y en a trois : A, B, C. Et moi, je surveille un des trois rayons.`],
    [`Tu surveilles quoi exactement ?`, `Les rayons 1, 2 ou 3. Ce que tu rapportes dépend de ton couloir et de mon rayon.`],
    [`Tu me fais confiance ?`, `Pas du tout. Mais j'aime jouer prudemment.`]] },
  nina: { a: `Chut ! Je joue à la caissière. Je ferme une caisse, et toi tu choisis ta file !`, c: [
    [`Comment on gagne ?`, `Si tu tombes sur la caisse ouverte, tu gagnes une brioche. Si je te piège, c'est moi qui la mange !`],
    [`Je choisirai toujours la même.`, `Ah ça, ce sera facile pour moi alors !`],
    [`Tu triches ?`, `Jamais ! Mais je regarde ce que tu choisis, c'est tout.`]] },
  sam: { a: `Il fait nuit, pas de télé... Pierre, feuille, ciseaux ? Ce que tu gagnes, je le perds.`, c: [
    [`Comment on compte les points ?`, `Un point pour qui gagne, un point de moins pour qui perd. Égalité, rien.`],
    [`Je suis imbattable.`, `On verra ça sur six manches.`],
    [`Il y a une astuce ?`, `Il y en a toujours une... mais je ne te la donne pas.`]] },
  tom: { a: `Psst. La réserve est au fond. On y entre par la porte ou par la fenêtre, et moi je fais le guet.`, c: [
    [`Pourquoi tu guettes ?`, `Tu ne peux passer qu'à un endroit que je ne surveille pas. À toi de le deviner.`],
    [`Je passerai par la porte.`, `Tu passeras par où tu voudras. Mais je te regarde.`],
    [`Tu me laisses le choix ?`, `À chaque manche, tu choisis. Moi aussi.`]] },
};
