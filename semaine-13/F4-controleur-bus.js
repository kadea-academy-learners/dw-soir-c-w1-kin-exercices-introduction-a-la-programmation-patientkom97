// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
F4 — Le contrôleur du bus (Niveau 1 — Facile)

Objectif : écrire un ternaire simple et un if / else if / else à trois branches.
Contexte : un bus Transco applique un tarif selon l'âge du passager (tarifs fictifs).

Consignes :
1. Déclare const age = 16;.
2. Avec un ternaire, crée statut qui vaut 'majeur' ou 'mineur'.
3. Avec if / else if / else, calcule tarif : moins de 5 ans gratuit, moins de 18 ans 500 FC, sinon 1 000 FC.
4. Affiche les deux résultats dans une phrase.

Résultat attendu :
Statut : mineur — Tarif : 500 FC

Recherche (à rédiger dans RECHERCHES.md) :
Peut-on enchaîner plusieurs ternaires ? Pourquoi est-ce souvent déconseillé ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)

// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
F4 — Le contrôle d'accès à l'atelier (Niveau 1 — Facile)

Objectif : combiner des conditions avec && et || et retourner un booléen ou un message clair.
Contexte : l'accès à la salle machine de Kadea demande un badge actif, ou un mot de passe formateur valide.

Consignes :
1. Écris peutAcceder(aBadgeActif, motDePasseSaisi) avec motDePasseSaisi = "" par défaut.
2. Le mot de passe formateur attendu est "KADEA-2026".
3. Autorise l'accès si aBadgeActif est strictement true OU si motDePasseSaisi correspond exactement au mot de passe attendu.
4. Affiche un message clair avec un gabarit littéral selon que l'accès est accordé ou refusé.
5. Teste avec (true, ""), (false, "KADEA-2026"), (false, "1234") et (false, "").

Résultat attendu :
Accès autorisé ; Accès autorisé ; Accès refusé ; Accès refusé.

Recherche (à rédiger dans RECHERCHES.md) :
Qu'est-ce que l'évaluation court-circuit (short-circuit evaluation) avec && et || en JavaScript, et comment agit-elle si la première condition est déjà suffisante ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)
const peutAcceder = (aBadgeActif, motDePasseSaisi = "") => {
  const motDePasseAttendu = "KADEA-2026";
  const accesAutorise = aBadgeActif === true || motDePasseSaisi === motDePasseAttendu;

  if (accesAutorise) {
    console.log("Accès autorisé.");
  } else {
    console.log("Accès refusé.");
  }
};

peutAcceder(true, "");
peutAcceder(false, "KADEA-2026");
peutAcceder(false, "1234");
peutAcceder(false, "");