// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
M4 — Le score par défaut : || contre ?? (Niveau 2 — Moyen)

Objectif : utiliser le court-circuit pour donner une valeur par défaut, et éviter son piège.
Contexte : l'application du quiz Canvas affiche « aucun » quand un apprenant n'a pas encore de score.

Consignes :
1. Écris une fonction fléchée afficherScore(score) qui renvoie le texte « Score : » suivi de score || 'aucun', avec un gabarit littéral.
2. Teste avec 15, 0 et undefined. Explique le bug du cas 0.
3. Corrige le bug avec l'opérateur ??.
4. Bonus : écris estConnecte && console.log('Bienvenue !') et explique quand le message s'affiche.

Astuce : la version corrigée doit s'appeler afficherScore (renomme l'ancienne, ex. afficherScoreBug).

Résultat attendu :
avant correction : 15, aucun, aucun ; après correction : 15, 0, aucun.

Recherche (à rédiger dans RECHERCHES.md) :
Que fait l'opérateur ?? (coalescence des nuls) et en quoi est-il différent de || ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)
// Version buguée avec || : 0 est une valeur falsy, donc (0 || "aucun") évalue "aucun"
// au lieu de conserver le vrai score de 0 point.
const afficherScoreBug = (score) => `Score : ${score || "aucun"}`;

console.log(
  `Avant correction : ${afficherScoreBug(15)}, ${afficherScoreBug(0)}, ${afficherScoreBug(undefined)}`
);

// Version corrigée avec ?? : remplace uniquement null ou undefined, pas 0 ni "".
const afficherScore = (score) => `Score : ${score ?? "aucun"}`;

console.log(
  `Après correction : ${afficherScore(15)}, ${afficherScore(0)}, ${afficherScore(undefined)}`
);

// Bonus : avec &&, console.log("Bienvenue !") n'est exécuté que si estConnecte est truthy
// (par exemple true) ; si estConnecte est falsy (comme false), l'évaluation s'arrête avant.
const estConnecte = true;
estConnecte && console.log("Bienvenue !");

