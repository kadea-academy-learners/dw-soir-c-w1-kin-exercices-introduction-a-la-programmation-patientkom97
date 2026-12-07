// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
M1 — FizzBuzz kinois (Niveau 2 — Moyen)

Objectif : combiner boucle for, modulo et ordre des conditions.
Contexte : un jeu de rapidité pour réveiller la promo le lundi matin.

Consignes :
1. Parcours les nombres de 1 à 30.
2. Multiple de 3 : affiche Malewa. Multiple de 5 : Wewa. Multiple de 3 et de 5 : MalewaWewa. Sinon, le nombre.
3. Explique en commentaire pourquoi l'ordre de tes conditions est important.

Résultat attendu (15 premiers) :
1, 2, Malewa, 4, Wewa, Malewa, 7, 8, Malewa, Wewa, 11, Malewa, 13, 14, MalewaWewa

Recherche (à rédiger dans RECHERCHES.md) :
Pourquoi FizzBuzz est-il célèbre dans les entretiens d'embauche de développeurs ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)

const jouerFizzBuzzKinois = () => {
  const resultats = [];

  for (let i = 1; i <= 30; i++) {
    // L'ordre des conditions est crucial : il faut tester en premier la condition
    // la plus restrictive (multiple de 3 ET de 5, soit multiple de 15).
    // Si on testait `i % 3 === 0` en premier, un nombre comme 15 entrerait dans
    // la branche "Malewa" et ne vérifierait jamais la combinaison "MalewaWewa".
    if (i % 3 === 0 && i % 5 === 0) {
      resultats.push("MalewaWewa");
    } else if (i % 3 === 0) {
      resultats.push("Malewa");
    } else if (i % 5 === 0) {
      resultats.push("Wewa");
    } else {
      resultats.push(`${i}`);
    }
  }

  console.log(resultats.join(", "));
};

jouerFizzBuzzKinois();
