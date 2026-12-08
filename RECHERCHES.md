# RECHERCHES — Semaine 13

> Pour chaque exercice : reformule avec tes mots (pas de copier-coller), ajoute un test que tu as exécuté toi-même,
> et cite une source précise (une page, pas juste « Google »). MDN en français est la référence.
> Si tu as utilisé une IA, indique ton prompt et vérifie sa réponse sur MDN.
> Ne modifie pas les titres `## F1 — …` : ils servent à l'évaluation automatique.

## F1 — Ma carte d'apprenant

**Question :** Pourquoi typeof null renvoie-t-il 'object' alors que null n'est pas un objet ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Pourquoi `typeof null` renvoie-t-il `'object'` ?

C'est un **bogue historique** de la toute première version de JavaScript (1995).

À l'origine, les valeurs en JavaScript étaient représentées sous forme de balises de type sur 32 bits, où les bits de poids faible indiquaient le type de la donnée :
- `000` (ou `0`) correspondait aux **objets** ;
- la valeur `null` était représentée par le pointeur nul (`0x00`), dont les bits de type correspondaient à ceux d'un objet.

Lorsque l'opérateur `typeof` a été écrit, il vérifiait ces bits de type et a donc classé `null` comme `'object'`.

Ce comportement n'a jamais été corrigé dans ECMAScript afin de ne pas casser les millions de scripts existants qui s'appuyaient déjà dessus (ou qui utilisaient `typeof x === "object"` pour tester une valeur non primitive). Pour tester explicitement `null`, il faut donc utiliser `valeur === null`.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F2 — Le convertisseur de saisie

**Question :** Qu'est-ce que NaN, et pourquoi NaN === NaN renvoie false ? Quelle fonction utiliser pour le détecter ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## `NaN`, égalité stricte et détection en JavaScript

### Qu'est-ce que `NaN` ?

`NaN` signifie **Not-a-Number** (« pas un nombre ») et c'est une valeur spéciale de type `number` dans le standard IEEE 754. Elle apparaît lorsqu'une opération numérique ne produit pas de nombre valide, par exemple :
- la conversion d'un texte non numérique (`Number("abc")`) ;
- des opérations indéterminées comme `0 / 0` ou `Math.sqrt(-1)`.

### Pourquoi `NaN === NaN` renvoie-t-il `false` ?

Selon la norme **IEEE 754** sur les nombres flottants, `NaN` représente un état d'erreur ou d'indétermination mathématique (par exemple le résultat de deux calculs impossibles différents). Considérer que deux valeurs `NaN` sont égales n'aurait pas de sens mathématique : deux opérations ratées ne donnent pas forcément la « même » valeur indéterminée.

En conséquence, `NaN` est **inégal à tout, y compris à lui-même** (`NaN === NaN` vaut `false`).

### Quelle fonction utiliser pour détecter `NaN` ?

Utilisez **`Number.isNaN(valeur)`** :
- Elle renvoie `true` **uniquement** si `valeur` est déjà de type `number` et vaut `NaN`.
- Contrairement à la fonction globale `isNaN()`, elle ne convertit pas la valeur en nombre au préalable (`Number.isNaN("abc")` renvoie `false`, alors que `isNaN("abc")` renvoie `true` à cause de la conversion implicite en `NaN`).

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F3 — Pair ou impair : le tirage des tickets

**Question :** Que renvoie -7 % 2 ? Déduis-en pourquoi il vaut mieux tester % 2 !== 0 plutôt que % 2 === 1 pour détecter un nombre impair.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Modulo `%` avec les nombres négatifs et test d'imparité

### Que renvoie `-7 % 2` ?

En JavaScript, l'opérateur `%` est l'opérateur de **reste** (et non le modulo mathématique toujours positif), et le résultat conserve le **signe du dividende** (le premier opérande).

Ainsi, `-7 % 2` renvoie **`-1`**.

### Pourquoi tester `n % 2 !== 0` plutôt que `n % 2 === 1` ?

- Si `n` est un nombre impair négatif (par exemple `-7`), `n % 2` vaut `-1`, donc `n % 2 === 1` est **`false`** et vous rateriez des nombres impairs négatifs.
- En revanche, pour **tout** entier impair (positif ou négatif), le reste de la division par `2` n'est jamais nul (`0`), tandis que pour tout entier pair (y compris `0` et les pairs négatifs comme `-4`), le reste vaut `0`.
- Tester `n % 2 !== 0` (ou `n % 2 === 0` dans le `if` et `else` pour l'impair) fonctionne donc de manière fiable sur les entiers positifs, nuls et négatifs.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F4 — Le contrôleur du bus

**Question :** Peut-on enchaîner plusieurs ternaires ? Pourquoi est-ce souvent déconseillé ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...const motDePasseAttendu = "KADEA-2026";

const peutAcceder = (aBadgeActif, motDePasseSaisi = "") => {
  const accesAutorise =
    aBadgeActif === true || motDePasseSaisi === motDePasseAttendu;

  const message = accesAutorise ? "Accès autorisé" : "Accès refusé";
  console.log(`${message}`);

  return accesAutorise;
};

peutAcceder(true, "");
peutAcceder(false, "KADEA-2026");
peutAcceder(false, "1234");
peutAcceder(false, "");

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F5 — Ma première fonction fléchée

**Question :** Quand peut-on enlever les parenthèses autour des paramètres, et quand peut-on enlever return et les accolades ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Parenthèses des paramètres et retour implicite dans les fonctions fléchées

### Quand peut-on enlever les parenthèses autour des paramètres ?

On peut omettre les parenthèses `()` autour des paramètres **uniquement lorsqu'il y a exactement un seul paramètre simple** (sans valeur par défaut, sans déstructuration ni paramètre du reste `...args`) :

- **1 paramètre simple** : `(x) => x * 2` peut s'écrire `x => x * 2`.
- **0 paramètre** : les parenthèses sont **obligatoires** : `() => "Bonjour"`.
- **2 paramètres ou plus** : les parenthèses sont **obligatoires** : `(a, b) => a + b`.
- **Paramètre par défaut, déstructuration ou rest** : les parenthèses sont **obligatoires** : `(nom = "Ami") => `Salut ${nom}``.

### Quand peut-on enlever `return` et les accolades `{}` ?

On peut utiliser le **retour implicite** (sans `{}` ni `return`) **uniquement lorsque le corps de la fonction est une expression unique** dont la valeur évaluée doit être retournée :

- **Expression unique** : `const carre = (n) => n * n;` retourne automatiquement `n * n`.
- **Bloc d'instructions ou plusieurs étapes** : les accolades `{}` sont **obligatoires**, et il faut écrire `return` explicitement pour renvoyer une valeur.
- **Retourner un littéral d'objet directement** : il faut entourer l'objet de parenthèses `({})`, sinon `{}` est interprété comme un bloc de code : `const creerUser = (nom) => ({ nom });`.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F6 — Le compte à rebours

**Question :** À quoi sert le mot-clé continue ? Quelle différence avec break ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Les mots-clés `continue` et `break` dans les boucles

### À quoi sert le mot-clé `continue` ?

`continue` interrompt **uniquement l'itération courante** de la boucle (`for`, `while`, `do...while`), passe immédiatement à la mise à jour du compteur / évaluation de la condition, et démarre l'itération suivante.

### Quelle différence avec `break` ?

- **`continue`** : **saute le reste du tour en cours** et **continue** la boucle au tour suivant.
- **`break`** : **quitte immédiatement et définitivement** la boucle en cours, sans exécuter les itérations suivantes.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M1 — FizzBuzz kinois

**Question :** Pourquoi FizzBuzz est-il célèbre dans les entretiens d'embauche de développeurs ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Pourquoi FizzBuzz est-il célèbre dans les entretiens d'embauche de développeurs ?

FizzBuzz est devenu un classique des entretiens techniques parce qu'il agit comme un **filtre rapide de base** sur plusieurs fondamentaux :

1. **Maîtrise des structures de contrôle** : savoir écrire une boucle (`for`), poser des conditions (`if / else if / else`) et gérer un accumulateur ou un affichage propre.
2. **Compréhension des opérateurs arithmétiques et logiques** : utiliser l'opérateur reste (`%`) pour tester la divisibilité et combiner deux conditions (`&&`).
3. **Attention à la logique et à l'ordre des conditions** : tester les multiples communs (3 et 5) avant les cas simples évite les bugs classiques où la première branche vraie masque le cas combiné.

Il permet d'écarter rapidement les candidats qui ont du mal à traduire un énoncé simple en logique exécutable, tout en restant assez court pour laisser place à des questions plus approfondies ensuite.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M2 — Le distributeur automatique (DAB)

**Question :** Comment afficher 75000 sous la forme 75 000 avec toLocaleString() ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Formater un nombre avec `toLocaleString()`

Pour afficher `75000` sous la forme `75 000` (avec une espace insécable comme séparateur de milliers selon l'usage francophone), utilisez `toLocaleString()` avec la locale `"fr-FR"` (ou `"fr-CD"`) :

```javascript
const nouveauSolde = 75000;
console.log(nouveauSolde.toLocaleString("fr-FR")); // "75 000"

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M3 — Le détecteur de champs vides (Truthy / Falsy)

**Question :** Quelle est la liste complète des valeurs falsy en JavaScript ? (Indice : il y en a plus que dans cet exercice.)

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Liste complète des valeurs `falsy` en JavaScript

En JavaScript, une valeur est **falsy** si elle est évaluée comme `false` lorsqu'elle est convertie en booléen (par exemple dans une condition `if (...)`, un opérateur ternaire ou `Boolean(valeur)`). Toute autre valeur est **truthy** (y compris les objets `{}` et tableaux `[]`, même vides).

Il existe **8 valeurs `falsy`** en JavaScript :

1. **`false`** : le booléen faux.
2. **`0`** : le nombre zéro.
3. **`-0`** : le zéro négatif.
4. **`0n`** : la valeur `BigInt` zéro.
5. **`""`** *(ainsi que `''` ou `` `` ``)* : une chaîne de caractères vide (de longueur `0`).
6. **`null`** : l'absence intentionnelle de valeur.
7. **`undefined`** : valeur non définie / non assignée.
8. **`NaN`** : Not-a-Number.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M4 — Le score par défaut : || contre ??

**Question :** Que fait l'opérateur ?? (coalescence des nuls) et en quoi est-il différent de || ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## L'opérateur `??` (coalescence des nuls) vs `||` (OU logique)

### Que fait l'opérateur `??` ?

L'opérateur de **coalescence des nuls** (`??`) renvoie l'opérande de droite **uniquement lorsque l'opérande de gauche vaut `null` ou `undefined`**. Dans tous les autres cas, il renvoie l'opérande de gauche.

### En quoi `??` est-il différent de `||` ?

- **`||`** déclenche la valeur de secours pour **toute valeur `falsy`** (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`). Cela peut écraser des valeurs légitimes comme `0` (un score nul ou une quantité de zéro) ou `""` (une chaîne vide intentionnelle).
- **`??`** ne déclenche la valeur de secours que pour **`null` et `undefined`**, préservant ainsi `0`, `false` et `""`.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M5 — La vitre teintée (portée de bloc)

**Question :** Pourquoi var est-il banni du code moderne ? Cherche ce que sont la portée de fonction et le « hoisting ».

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M6 — Le détective du return

**Question :** Le troisième bug vient de l'« insertion automatique de point-virgule » (ASI). Explique ce mécanisme en 3 lignes.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Insertion automatique de point-virgule (ASI) après `return`

Lorsque JavaScript rencontre un retour à la ligne immédiatement après `return`, le mécanisme d'insertion automatique de point-virgule (ASI) insère un `;` implicite juste après `return`. La fonction s'arrête donc aussitôt en renvoyant `undefined`, et l'expression placée sur la ligne suivante n'est jamais retournée. Pour éviter ce piège, il faut toujours placer la valeur retournée sur la même ligne que `return` (ou ouvrir une parenthèse sur la même ligne).

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M7 — La tirelire numérique

**Question :** Cite tous les opérateurs d'affectation composée (+=, -=…) et donne un exemple pour chacun.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Opérateurs d'affectation composée en JavaScript

Un opérateur d'affectation composée combine une opération arithmétique, au niveau du bit ou logique avec l'affectation (`=`) à la variable de gauche (`x op= y` équivaut généralement à `x = x op y`).

### Opérateurs arithmétiques et de reste

| Opérateur | Exemple | Résultat |
| :--- | :--- | :--- |
| `+=` | `let total = 2000; total += 1000;` | `3000` |
| `-=` | `let solde = 10000; solde -= 2500;` | `7500` |
| `*=` | `let montant = 2000; montant *= 1.5;` | `3000` |
| `/=` | `let total = 12000; total /= 4;` | `3000` |
| `%=` | `let reste = 10; reste %= 3;` | `1` |
| `**=` | `let puissance = 2; puissance **= 3;` | `8` |

### Opérateurs au niveau du bit (bitwise)

| Opérateur | Exemple | Résultat |
| :--- | :--- | :--- |
| `<<=` | `let bits = 1; bits <<= 2;` | `4` |
| `>>=` | `let bits = 8; bits >>= 1;` | `4` |
| `>>>=` | `let bits = -4; bits >>>= 1;` | `2147483646` |
| `&=` | `let masque = 6; masque &= 3;` | `2` |
| `^=` | `let drapeau = 5; drapeau ^= 1;` | `4` |
| `\|=` | `let droits = 1; droits \|= 2;` | `3` |

### Opérateurs d'affectation logique (ES2021)

| Opérateur | Exemple | Résultat |
| :--- | :--- | :--- |
| `&&=` | `let actif = true; actif &&= false;` | `false` |
| `\|\|=` | `let pseudo = ""; pseudo \|\|= "Anonyme";` | `"Anonyme"` |
| `??=` | `let score = 0; score ??= 10;` | `0` |

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M8 — La batterie qui se décharge

**Question :** Quelle est la différence entre while et do...while ? Que donnerait l'étape 4 avec un do...while ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Différence entre `while` et `do...while`

### `while` vs `do...while`

- **`while (condition)`** : évalue la condition **avant** d'exécuter le corps de la boucle. Si la condition est fausse dès le départ, le bloc n'est jamais exécuté (**0 itération** ou plus).
- **`do { ... } while (condition)`** : exécute le corps de la boucle **une première fois**, puis évalue la condition **à la fin** de l'itération. Le bloc s'exécute donc **au moins 1 fois**, même si la condition est fausse au départ.

### Que donnerait l'étape 4 (départ à `15 %`) avec `do...while` ?

Avec `do...while (batterie > 20)` en partant de `15 %` :
1. La boucle ferait **1 tour** avant de vérifier `batterie > 20`.
2. `batterie` passerait de `15` à `0` (ou `-0` selon l'implémentation, ici `0`), `heures` deviendrait `1`, puis `0 > 20` étant `false`, la boucle s'arrêterait.
3. Le résultat serait donc `Après 1 h, batterie à 0 % : branche ton téléphone !` au lieu de `0` tour et `15 %` restants avec `while`.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A1 — Kadea Express v2 : le calculateur de livraison

**Question :** Pourquoi 0.1 + 0.2 ne donne-t-il pas 0.3 en JavaScript ? Et pourquoi toFixed() est un piège si on veut continuer à calculer ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...# Recherches — Précision décimale en JavaScript

## Pourquoi `0.1 + 0.2` ne donne-t-il pas `0.3` en JavaScript ?

JavaScript représente tous les nombres (`Number`) selon le standard **IEEE 754 en virgule flottante double précision (64 bits)**, en **base 2 (binaire)** et non en base 10.

Certains nombres décimaux simples en base 10, comme `0.1` ou `0.2`, n'ont pas de représentation binaire finie : ce sont des suites infinies de bits qui sont tronquées/arrondies lors du stockage en mémoire :
- `0.1` est stocké approximativement comme `0.10000000000000000555...`
- `0.2` est stocké approximativement comme `0.20000000000000001110...`

Quand JavaScript additionne ces deux approximations binaires, l'écart s'accumule et produit `0.30000000000000004`, ce qui rend `0.1 + 0.2 === 0.3` faux (`false`).

## Pourquoi `toFixed()` est-il un piège si on veut continuer à calculer ?

`Number.prototype.toFixed(n)` renvoie une **chaîne de caractères (`string`)**, pas un nombre (`number`).

Si vous continuez à faire des calculs dessus :
1. **Avec `+` (addition)** : l'opérateur `+` effectue une **concaténation de chaînes** si l'un des opérandes est un `string`. Par exemple, `(0.1 + 0.2).toFixed(1) + 0.5` donne `"0.30.5"` au lieu de `0.8`.
2. **Avec d'autres opérateurs (`*`, `-`, `/`)** : JavaScript convertit implicitement la chaîne en nombre, mais vous avez déjà forcé un arrondi intermédiaire qui peut introduire des erreurs d'arrondi cumulées ou une perte de précision avant la fin du calcul.

Bonne pratique : garder les calculs en nombres (ou travailler en centimes / plus petite unité entière quand c'est pertinent) et n'appeler `toFixed()` (ou `Math.round()`) qu'au moment de l'affichage ou de l'arrondi final, ou reconvertir explicitement avec `Number(...)` si nécessaire.

**Mon test dans la console :**

```PS C:\Users\PATIENT KOM\Documents\dw-soir-c-w1-kin-exercices-introduction-a-la-programmation-patientkom97> node semaine-13/A2-paie.js        
Total : 48 h — Salaire : 130000 FC ; jour le plus chargé : mercredi (10 h).
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A2 — Le moteur de paie v2

**Question :** La méthode .reduce() n'a pas été vue en atelier. Explique ce qu'elle fait et réécris l'étape 2 avec elle.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

## La méthode `.reduce()` et réécriture de l'étape 2

### Ce que fait `.reduce()`

`Array.prototype.reduce(callback, valeurInitiale)` parcourt un tableau de gauche à droite pour le **réduire à une seule valeur** (un nombre, une chaîne, un objet, un tableau, etc.).

À chaque itération, la fonction de rappel reçoit :
1. **`accumulateur`** : la valeur retournée lors de l'itération précédente (ou `valeurInitiale` au tout premier tour).
2. **`elementCourant`** : l'élément du tableau en cours de traitement.
3. **`index`** *(optionnel)* et **`tableau`** *(optionnel)*.

Fournir une `valeurInitiale` (ici `0`) est une bonne pratique : cela évite les erreurs sur un tableau vide et clarifie le type de résultat attendu.

### Étape 2 réécrite avec `.reduce()`

```javascript
const totalHeuresReduce = heuresSemaine.reduce(
  (accumulateur, heures) => accumulateur + heures,
  0
);

**Mon test dans la console :**
PS C:\Users\PATIENT KOM\Documents\dw-soir-c-w1-kin-exercices-introduction-a-la-programmation-patientkom97> node semaine-13/A2-paie.js        
Total : 48 h — Salaire : 130000 FC ; jour le plus chargé : mercredi (10 h).
```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A3 — L'inventaire en console

**Question :** Comment afficher seulement les colonnes nom et stock avec console.table() ? Et que renvoient .find() et .filter() quand rien ne correspond ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## `console.table()` sélectif et valeurs retournées quand il n'y a aucune correspondance

### Afficher seulement `nom` et `stock` avec `console.table()`

`console.table(tabularData, properties)` accepte un second argument optionnel (`properties`) : un tableau de noms de propriétés (colonnes) à afficher :

```javascript
console.table(inventaire, ["nom", "stock"]);

**Mon test dans la console :**

```PS C:\Users\PATIENT KOM\Documents\dw-soir-c-w1-kin-exercices-introduction-a-la-programmation-patientkom97> node semaine-13/A3-inventaire.js   
┌─────────┬─────┬────────────────────┬────────────────┬────────┬───────┐
│ (index) │ id  │ nom                │ categorie      │ prixFC │ stock │
├─────────┼─────┼────────────────────┼────────────────┼────────┼───────┤
│ 0       │ 101 │ 'Clé USB 32 Go'    │ 'Informatique' │ 14000  │ 25    │
│ 1       │ 102 │ 'Sac à dos Kadea'  │ 'Accessoires'  │ 42000  │ 0     │
│ 2       │ 103 │ 'Souris sans fil'  │ 'Informatique' │ 28000  │ 12    │
│ 3       │ 104 │ 'Gourde isotherme' │ 'Accessoires'  │ 21000  │ 8     │
│ 4       │ 105 │ 'Casque audio'     │ 'Informatique' │ 70000  │ 0     │
│ 5       │ 106 │ 'Carnet de notes'  │ 'Papeterie'    │ 7000   │ 40    │
└─────────┴─────┴────────────────────┴────────────────┴────────┴───────┘
Informatique (3) : 101, 103, 105
Prix USD : 5, 15, 10, 8, 25, 3
chercherProduit(104) -> {
  id: 104,
  nom: 'Gourde isotherme',
  categorie: 'Accessoires',
  prixFC: 21000,
  stock: 8
}
chercherProduit(999) -> Produit introuvable
Produits en rupture de stock : 2
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A4 — Le classement de la promo

**Question :** Comment classer le bulletin de la meilleure à la moins bonne moyenne avec .sort() ? Pourquoi .sort() modifie-t-il le tableau d'origine, et comment l'éviter ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**£

...## Trier avec `.sort()` et préserver le tableau d'origine

### Classer le bulletin de la meilleure à la moins bonne moyenne avec `.sort()`

`Array.prototype.sort()` prend une fonction de comparaison `(a, b)` :
- Si la valeur retournée est **négative**, `a` passe avant `b`.
- Si elle est **positive**, `b` passe avant `a`.
- Si elle vaut **`0`**, l'ordre relatif reste inchangé.

Pour trier du plus grand au plus petit score (`b.moyenne - a.moyenne`) :

```javascript
const bulletinTries = [...bulletin].sort((a, b) => b.moyenne - a.moyenne);

**Mon test dans la console :**

```PS C:\Users\PATIENT KOM\Documents\dw-soir-c-w1-kin-exercices-introduction-a-la-programmation-patientkom97> node semaine-13/A3-inventaire.js   
┌─────────┬─────┬────────────────────┬────────────────┬────────┬───────┐
│ (index) │ id  │ nom                │ categorie      │ prixFC │ stock │
├─────────┼─────┼────────────────────┼────────────────┼────────┼───────┤
│ 0       │ 101 │ 'Clé USB 32 Go'    │ 'Informatique' │ 14000  │ 25    │
│ 1       │ 102 │ 'Sac à dos Kadea'  │ 'Accessoires'  │ 42000  │ 0     │
│ 2       │ 103 │ 'Souris sans fil'  │ 'Informatique' │ 28000  │ 12    │
│ 3       │ 104 │ 'Gourde isotherme' │ 'Accessoires'  │ 21000  │ 8     │
│ 4       │ 105 │ 'Casque audio'     │ 'Informatique' │ 70000  │ 0     │
│ 5       │ 106 │ 'Carnet de notes'  │ 'Papeterie'    │ 7000   │ 40    │
└─────────┴─────┴────────────────────┴────────────────┴────────┴───────┘
Informatique (3) : 101, 103, 105
Prix USD : 5, 15, 10, 8, 25, 3
chercherProduit(104) -> {
  id: 104,
  nom: 'Gourde isotherme',
  categorie: 'Accessoires',
  prixFC: 21000,
  stock: 8
}
chercherProduit(999) -> Produit introuvable
Produits en rupture de stock : 2
PS C:\Users\PATIENT KOM\Documents\dw-soir-c-w1-kin-exercices-introduction-a-la-programmation-patientkom97> node semaine-13/A4-classement.js
┌─────────┬─────────────┬─────────┬──────────────┐
│ (index) │ nom         │ moyenne │ mention      │
├─────────┼─────────────┼─────────┼──────────────┤
│ 0       │ 'Amani'     │ 15      │ 'Admis'      │
│ 1       │ 'Bijou'     │ 17      │ 'Excellent'  │
│ 2       │ 'Christian' │ 9.3     │ 'Rattrapage' │
│ 3       │ 'Divine'    │ 12      │ 'Admis'      │
│ 4       │ 'Exaucé'    │ 16.7    │ 'Excellent'  │
└─────────┴─────────────┴─────────┴──────────────┘
Moyennes : 15, 17, 9.3, 12, 16.7 ; 4 admis ; premier Excellent : Bijou.
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A5 — Le nombre mystère

**Question :** Explique la « recherche dichotomique » et pourquoi 7 essais suffisent toujours pour trouver un nombre entre 1 et 100.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...## Recherche dichotomique et borne des 7 essais (1 à 100)

### Qu'est-ce que la recherche dichotomique ?

La **recherche dichotomique** (ou recherche binaire) consiste à diviser par deux la taille de l'espace de recherche à chaque étape.

À chaque essai, on choisit la valeur située au milieu de l'intervalle possible :
- Si c'est la bonne valeur, la recherche s'arrête.
- Si le nombre mystère est **plus grand**, on élimine la moitié inférieure (ainsi que le milieu).
- Si le nombre mystère est **plus petit**, on élimine la moitié supérieure (ainsi que le milieu).

### Pourquoi 7 essais suffisent-ils toujours entre 1 et 100 ?

À chaque coup optimal, le nombre de candidats restants est divisé par 2 (au pire cas) :
- Après **1** essai : au plus `50` nombres restants
- Après **2** essais : au plus `25` nombres restants
- Après **3** essais : au plus `13` nombres restants
- Après **4** essais : au plus `7` nombres restants
- Après **5** essais : au plus `4` nombres restants
- Après **6** essais : au plus `2` nombres restants
- Après **7** essais : au plus `1` nombre restant (la solution est forcément trouvée)

Mathématiquement, il faut au plus $\lceil \log_2(N) \rceil$ essais pour un intervalle de taille $N$. Pour $N = 100$, comme $2^6 = 64 < 100 \le 128 = 2^7$, la borne supérieure vaut $\lceil \log_2(100) \rceil = 7$.

**Mon test dans la console :**

```
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non
