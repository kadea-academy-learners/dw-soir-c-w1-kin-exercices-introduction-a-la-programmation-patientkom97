# 📊 Évaluation automatique — Semaine 13 (JavaScript)

> Générée le 2026-12-08 10:47 UTC · commit `21f8cb0` · évaluation déterministe basée uniquement sur le cahier d'exercices et le barème.

## Note finale : **9 / 15**

Exercices : **79 / 95** · Parfaits : 14 / 19 · Non rendus : 2

## 1. Résultat par exercice

| Exercice | Note /5 | Statut | Tests | Recherche /3 | Commit | Feedback |
|---|:-:|---|:-:|:-:|:-:|---|
| **F1** — Ma carte d'apprenant | **4** | 🟡 Règles non respectées | 5/5 | 1 | ✅ | Le résultat est bon, mais les règles ne sont pas toutes respectées : const par défaut, justification en commentaire, un seul gabarit littéral.<br>• `let` jamais réassigné : `age`, `commune`, `estInscrit`, `ancienneFormation` → utilise `const`.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **F2** — Le convertisseur de saisie | **5** | ✅ Parfait | 3/3 | 1 | ✅ | Parfait ! Le piège de la concaténation est identifié, corrigé avec Number() et tes prédictions sont vérifiées.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **F3** — Pair ou impair : le tirage des tickets | **5** | ✅ Parfait | 3/3 | 1 | ✅ | Parfait ! Modulo et égalité stricte maîtrisés, les cas 17, 24 et 0 sont corrects.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **F4** — Le contrôleur du bus | **1** | ❌ Erreur d'exécution | — | 1 | ✅ | Ton code s'arrête sur une erreur : lis le message, corrige la ligne indiquée et relance ton fichier avec node.<br>• SyntaxError: Identifier 'enonce' has already been declared<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **F5** — Ma première fonction fléchée | **5** | ✅ Parfait | 4/4 | 1 | ❌ | Parfait ! Fonctions fléchées concises avec retour implicite et gabarit littéral.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **F6** — Le compte à rebours | **5** | ✅ Parfait | 2/2 | 1 | ✅ | Parfait ! Les 3 parties de la boucle `for` sont maîtrisées et `continue` est bien placé.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M1** — FizzBuzz kinois | **5** | ✅ Parfait | 3/3 | 1 | ✅ | Parfait ! Conditions ordonnées du cas le plus restrictif au plus général, résultat exact de 1 à 30.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M2** — Le distributeur automatique (DAB) | **5** | ✅ Parfait | 9/9 | 1 | ✅ | Parfait ! Règles vérifiées dans le bon ordre, cas limites gérés, la fonction renvoie son message.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M3** — Le détecteur de champs vides (Truthy / Falsy) | **4** | 🟡 Règles non respectées | 11/11 | 1 | ✅ | `estRempli` donne les bons résultats, mais elle doit être fléchée, utiliser un ternaire et aucune comparaison.<br>• Note tes prédictions en commentaire avant de tester.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M4** — Le score par défaut : \|\| contre ?? | **5** | ✅ Parfait | 5/5 | 1 | ✅ | Parfait ! Le piège de `0 \|\| 'aucun'` est expliqué et corrigé à bon escient avec `??`.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M5** — La vitre teintée (portée de bloc) | **0** | ⬜ Non rendu | — | 0 | ✅ | Exercice non commencé : écris ton code dans `semaine-13/M5-vitre-teintee.js` sous l'énoncé.<br>📚 Recherche non rédigée. |
| **M6** — Le détective du return | **0** | ⬜ Non rendu | — | 1 | ❌ | Exercice non commencé : écris ton code dans `semaine-13/M6-detective-return.js` sous l'énoncé.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M7** — La tirelire numérique | **5** | ✅ Parfait | 3/3 | 1 | ✅ | Parfait ! Accumulateur bien initialisé, 12 tours exacts et bonus toutes les 4 semaines : 27000 FC.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **M8** — La batterie qui se décharge | **5** | ✅ Parfait | 3/3 | 1 | ✅ | Parfait ! Boucle while avec condition d'arrêt sûre et compteur : 6 h, 10 %.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |
| **A1** — Kadea Express v2 : le calculateur de livraison | **5** | ✅ Parfait | 9/9 | 2 | ✅ | Parfait ! Règles métier, paramètre par défaut, TVA et arrondi corrects, y compris aux bornes.<br>📚 Recherche incomplète : pas de lien précis vers une page source (MDN de préférence). |
| **A2** — Le moteur de paie v2 | **5** | ✅ Parfait | 7/7 | 2 | ❌ | Parfait ! Accumulateur avec .forEach(), heures supplémentaires et recherche du maximum corrects.<br>📚 Recherche incomplète : pas de lien précis vers une page source (MDN de préférence). |
| **A3** — L'inventaire en console | **5** | ✅ Parfait | 7/7 | 2 | ✅ | Parfait ! Tableau d'objets maîtrisé avec filter, map et find, cas undefined géré et vérifié avec console.table().<br>📚 Recherche incomplète : pas de lien précis vers une page source (MDN de préférence). |
| **A4** — Le classement de la promo | **5** | ✅ Parfait | 9/9 | 2 | ❌ | Parfait ! Fonctions, boucles, conditions et méthodes de tableau bien combinées ; bulletin vérifié avec console.table().<br>📚 Recherche incomplète : pas de lien précis vers une page source (MDN de préférence). |
| **A5** — Le nombre mystère | **5** | ✅ Parfait | 4/4 | 1 | ✅ | Parfait ! Jeu complet et robuste : saisies invalides refusées sans compter l'essai, 7 essais maximum.<br>📚 Recherche incomplète : aucun test exécuté dans la console ; pas de lien précis vers une page source (MDN de préférence). |

## 2. Barème officiel (/15)

| Critère | Niveau | Points /3 | Feedback |
|---|---|:-:|---|
| Fondations : variables, types primitifs et conversions | Compétent : Satisfaisant (76 %) | **2** | Déclarations correctes avec const / let, aucun var. Les 5 types primitifs sont reconnus. Le piège '5' + 3 est identifié et corrigé avec Number().<br>_Preuves : F1, F2, M3_ |
| Logique conditionnelle et opérateurs | Compétent : Satisfaisant (74 %) | **2** | if / else if / else corrects, égalité stricte === systématique, modulo maîtrisé (pair / impair, multiples). Ternaire simple fonctionnel.<br>_Preuves : F3, F4, M1, M2, M4_ |
| Fonctions, return et portée | En développement : À améliorer (45 %) | **1** | Confusion entre return et console.log() qui produit des undefined ou des NaN en chaîne. Fonctions appelées sans () ou avec les arguments dans le désordre.<br>_Preuves : F5, M2, M5, M6_ |
| Boucles, accumulateurs et méthodes de tableau | Avancé (100 %) | **3** | Boucle adaptée choisie (for / while). Tableaux d'objets traités avec .filter(), .map(), .find() et un return dans chaque callback ; cas undefined de .find() géré ; console.table() utilisé.<br>_Preuves : F6, M1, M7, M8 ; niveau Avancé : A2, A3, A4, A5_ |
| Recherche, qualité du code et restitution | En développement : À améliorer (61 %) | **1** | Recherches partielles ou sans test. Peu de commits (un seul commit en fin de semaine).<br>_Recherches 39 % · commits par exercice 79 % · règles de code 88 %_ |
| **Total** | | **9 / 15** | |

## Comment lire cette évaluation

| Statut | Signification | Note /5 |
|---|---|:-:|
| ⬜ Non rendu | Fichier absent ou zone de travail vide / non modifiée | 0 |
| ❌ Erreur d'exécution | SyntaxError, ReferenceError, exception ou boucle infinie (> 2 s) | 1 |
| 🟠 Résultat incorrect | Au moins un résultat attendu du cahier n'est pas obtenu | 2 (3 si au moins la moitié des tests passe) |
| 🟡 Règles non respectées | Résultats justes, mais var, ==, concaténation, `function`, `let` inutile ou notion imposée absente | 4 |
| ✅ Parfait | Résultats justes et toutes les règles respectées | 5 |

Recherche /3 : 1 point pour une réponse rédigée (≥ 120 caractères), 1 point pour un test exécuté, 1 point pour un lien source précis. Commit : un commit dont le message cite l'exercice (ex. `feat: M2 dab`).

> ℹ️ L'explication orale de ton code reste évaluée par ton coach. Corrige, commit, merge sur `develop` et push : l'évaluation est relancée automatiquement.
