# Trail Run

[Ouvrir le jeu](https://albbris.github.io/Jeu-trail/)

Version 8.0 • Première intégration de la refonte en vue latérale. Le jeu fonctionne en portrait dans le navigateur ou depuis l’écran d’accueil.

## Prise en main

- **Jouer** lance la course sélectionnée. **Parcours** présente les douze fiches, le profil, les objectifs et le matériel. Toutes les courses sont ouvertes.
- **Aide** permet de tester les 13 obstacles de la Forêt sur une boucle de 1,2 km. **Défis** propose 5 ou 25 boucles.
- Appuyer ou glisser vers le haut pour sauter. Glisser vers le bas pour passer sous une branche. Maintenir le bouton de sprint pour accélérer. Les rappels jaunes indiquent le moment où agir.
- Au clavier, utiliser Espace ou ↑ pour sauter, ↓ pour se baisser, Maj pour sprinter, E pour boire, G pour un gel, P ou Échap pour la pause.
- Les flasques sur le parcours rechargent les réserves. Les sauter permet de tenter les objectifs en autonomie. Les obstacles au sol coûtent une vie ou ralentissent selon leur nature.
- Les records utilisent le temps réel de jeu hors pauses. Les objectifs de durée utilisent un temps simulé proportionnel à la distance. Les profils et conditions sont adaptés au jeu et ne constituent pas des tracés officiels.

## Progression

Une pièce donne 10 XP, un obstacle franchi 30 XP et une arrivée 300 XP. Un niveau correspond à 1 000 XP. Chaque prime d’objectif est accordée une seule fois par course. Les prix sont exprimés en pièces virtuelles.

Les 12 chaussures utilisent les données du catalogue Trail Run. Les 72 autres objets illustrés ont des noms, prix et bonus de jeu proposés pour cette version. Un objet est actif par catégorie. Les anciens collectors, améliorations et tenues sont dans l’atelier. L’éditeur utilise son propre personnage. Les sauvegardes locales conservent les clés trail-chaos-runner-v2 et trail-chaos-character-v1. Elles sont propres au navigateur et à l’appareil.

## Développement

Le site statique est servi à la racine de la branche main. Pour tester en local, lancer `python3 -m http.server 8000`. Aucun service tiers en jeu. Le service worker précharge les fichiers utiles et ne nettoie que les anciens caches de Trail Run. Incrémenter sa version et les URL des fichiers modifiés lors d’une publication.

Le test de simulation utilise Node.js et `@napi-rs/canvas` installé hors du dossier publié. Lancer `node tests/smoke.cjs`. Il contrôle le moteur, le rendu des étapes, les achats et le franchissement des obstacles avec les deux personnages. Il utilise un DOM simulé et des commandes déclenchées automatiquement, sans modifier la sauvegarde du joueur.
