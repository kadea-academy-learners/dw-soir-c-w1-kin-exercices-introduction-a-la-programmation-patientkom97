// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
M8 — La batterie qui se décharge (Niveau 2 — Moyen)

Objectif : écrire une boucle while avec une condition d'arrêt sûre et un compteur.
Contexte : pendant un délestage, ton téléphone perd 15 % de batterie par heure.

Consignes :
1. Pars de batterie = 100 et d'un compteur heures = 0.
2. Tant que la batterie est au-dessus de 20 %, retire 15 % et ajoute une heure.
3. Affiche le résultat final.
4. Teste en partant de 15 % : combien de tours fait la boucle ?

Résultat attendu :
Après 6 h, batterie à 10 % : branche ton téléphone !

Recherche (à rédiger dans RECHERCHES.md) :
Quelle est la différence entre while et do...while ? Que donnerait l'étape 4 avec un do...while ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)

const simulerDechargeBatterie = (batterieInitiale = 100) => {
  const perteParHeure = 15;
  const seuilMinimum = 20;

  let batterie = batterieInitiale;
  let heures = 0;
  let toursBoucle = 0;

  // "Au-dessus de 20 %" correspond à batterie > 20.
  // Depuis 100 % : 100 -> 85 -> 70 -> 55 -> 40 -> 25 -> 10 % (6 tours ; 10 % n'est plus > 20 %).
  while (batterie > seuilMinimum) {
    batterie -= perteParHeure;
    heures += 1;
    toursBoucle += 1;
  }

  console.log(
    `Après ${heures} h, batterie à ${batterie} % : branche ton téléphone ! (${toursBoucle} tour(s) de boucle)`
  );

  return { heures, batterie, toursBoucle };
};

simulerDechargeBatterie(100);
simulerDechargeBatterie(15);
