// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
F1 — Ma carte d'apprenant (Niveau 1 — Facile)

Objectif : choisir le bon mot-clé (const ou let) et reconnaître les 5 types primitifs.
Contexte : Kadea prépare les badges de la promo et a besoin de ta fiche.

Consignes :
1. Déclare prenom, age, commune, estInscrit, surnom (sans valeur) et ancienneFormation (valeur null).
2. Choisis const ou let pour chacune et justifie ton choix en commentaire.
3. Affiche ta fiche avec un seul gabarit littéral (une seule chaîne construite par interpolation).
4. Affiche le typeof de chaque variable.

Résultat attendu :
Je m'appelle Grâce, j'ai 22 ans et j'habite à Lemba.
puis : string, number, string, boolean, undefined, object

Recherche (à rédiger dans RECHERCHES.md) :
Pourquoi typeof null renvoie-t-il 'object' alors que null n'est pas un objet ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)
// const : le prénom d'un badge ne change pas en cours d'exécution
const prenom = "Grâce";

// let : l'âge évolue chaque année
let age = 22;

// let : la commune de résidence peut changer si l'apprenant déménage
let commune = "Lemba";

// let : le statut d'inscription peut évoluer au fil du parcours
let estInscrit = true;

// let : un surnom peut être ajouté ou modifié plus tard (commence à undefined)
let surnom;

// let : une ancienne formation absente au départ peut être renseignée plus tard
let ancienneFormation = null;

const fiche = `Je m'appelle ${prenom}, j'ai ${age} ans et j'habite à ${commune}.`;
console.log(fiche);

const afficherTypes = () => {
  console.log(
    `${typeof prenom}, ${typeof age}, ${typeof commune}, ${typeof estInscrit}, ${typeof surnom}, ${typeof ancienneFormation}`
  );
};

afficherTypes();

