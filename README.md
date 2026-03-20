1. J’ai créé des constantes pour récupérer les éléments HTML nécessaires
Grâce à getElementById, j’ai lié le code aux éléments de l’interface :

- gameBoard pour afficher la grille du jeu,

- gaugeFill et gaugeText pour la jauge d’arrosage,

- statusText pour afficher les messages de jeu,

- movesCountText pour compter les déplacements.

2. J’ai défini les variables principales du jeu:

- joueur : la position actuelle du joueur sur la grille (x, y).

- seauPlein : pour savoir si le seau est rempli d’eau.

- arrosageCount : pour compter combien de fois on a arrosé la plante.

- deplacements : pour compter le nombre de déplacements.

- bloquerCompteurTours : un objet pour gérer les cases bloquées (obstacles temporaires).

3. J’ai créé une fonction createBoard pour construire visuellement la grille
Cette fonction :

- vide la grille à chaque appel,

- parcourt toutes les cases de la grille 8x8,

- crée un élément <div> pour chaque case,

- ajoute des classes CSS selon le contenu de la case :

    ❌ si elle est bloquée,

    🪣 si c’est la position du joueur,

    💧 pour une source d’eau,

    🌱 pour la plante au centre,

- ou possible-move si la case est adjacente au joueur.

- ajoute un écouteur d’événement click pour déclencher un déplacement.

4. J’ai créé une fonction isAdjacent: Elle vérifie si une case est voisine de celle du joueur (haut, bas, gauche, droite ou diagonale). C’est ce qui permet de limiter les déplacements à une case autour du joueur.

5. La fonction handleMove gère le déplacement du joueur quand on clique sur une case

Elle vérifie d’abord si la case est accessible (adjacente et pas bloquée).
Puis elle :

- met à jour la position du joueur,

- augmente le compteur de déplacements,

- vérifie si on est sur une source d’eau pour remplir le seau,

- vérifie si on est sur la plante avec un seau plein pour arroser,

- actualise les messages et l’affichage du jeu avec createBoard.

6. J’ai créé une fonction updateGauge pour gérer la jauge d’arrosage: Elle met à jour visuellement la jauge en fonction du nombre d’arrosages réussis (sur 3 maximum). Elle affiche aussi le texte correspondant.

7. La fonction updateBlockedCells gère les obstacles temporaires

À chaque déplacement :

- elle diminue la durée de vie des cases bloquées (elles durent 2 tours),

- elle ajoute de nouvelles cases bloquées aléatoirement (1 ou 2),

- tout en évitant de bloquer la plante ou la case du joueur.

8. La fonction startNewGame permet de recommencer une partie: Elle réinitialise toutes les variables du jeu, remet le joueur au centre, vide les obstacles, et reconstruit la grille avec createBoard.

9. J’ai ajouté une fonction toggleInstructions: Elle permet d’afficher ou de cacher les instructions en cliquant sur un bouton. Elle agit sur le style display du bloc d’instructions.

10. Le jeu commence automatiquement avec window.onload: Dès que la page est chargée, createBoard() est appelée pour lancer le jeu sans avoir besoin de cliquer.
