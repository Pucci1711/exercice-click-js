// ============================================
//  SPAMMER GAME - Exercice JavaScript
// ============================================
//
//  Le bouton "Démarrer" est déjà récupéré et
//  son écouteur de clic est déjà en place.
//
//  À vous de compléter la fonction startGame() !
//
//  Rappel des outils à utiliser :
//    - document.createElement()
//    - element.textContent
//    - element.id
//    - parentElement.appendChild()
//    - element.addEventListener()
//    - setTimeout()
//    - element.remove()  (pour nettoyer à la fin)
// ============================================

var startBtn = document.getElementById("start-btn");
var gameDiv = document.getElementById("game");


startBtn.addEventListener("click", startGame);

// on met à l'intérieur de la fonction car on veut que ça se produise une fois qu'on démarre le jeu pas avant

function startGame() {

  // 1. Cacher le bouton
  startBtn.style.display = "none";

  // 2. compteur
  var compteur = 0;

  // 3. Zone de clic
  var zone = document.createElement("div");
  zone.id = "zone-click";
  zone.textContent = "CLIQUE !";

  // 4. Score
  var score = document.createElement("span");
  score.id = "score";
  score.textContent = "Score : 0";

  // 5. Ajouter les éléments dans la div du jeu
  gameDiv.appendChild(zone);
  gameDiv.appendChild(score);

  // 6. Clic sur la zone
  zone.addEventListener("click", function () {
    compteur++;
    score.textContent = "Score : " + compteur;
  });

  // 7. Fin du jeu après 20 secondes
  setTimeout(function () {
    zone.remove();
    score.textContent = "Terminé ! Score final : " + compteur;
  }, 20000);
}

  // --- Étape 1 : Cacher le bouton démarrer ---
  // TODO : Cacher startBtn (style.display = "none")



  // --- Étape 2 : Créer une variable compteur ---
  // TODO : Déclarer une variable "compteur" initialisée à 0



  // --- Étape 3 : Créer la zone de clic ---
  // TODO : Créer un élément div avec document.createElement
  // TODO : Lui donner l'id "zone-click"
  // TODO : Lui donner un textContent "CLIQUE !"
  // TODO : L'ajouter dans gameDiv avec appendChild



  // --- Étape 4 : Créer l'affichage du score ---
  // TODO : Créer un élément span avec document.createElement
  // TODO : Lui donner l'id "score" *
  // TODO : Lui donner un textContent "Score : 0"
  // TODO : L'ajouter dans gameDiv avec appendChild



  // --- Étape 5 : Écouter les clics sur la zone ---
  // TODO : Ajouter un addEventListener "click" sur la zone de clic
  //        À chaque clic :
  //          - Incrémenter le compteur de 1
  //          - Mettre à jour le textContent du span score



  // --- Étape 6 : Arrêter le jeu après 20 secondes ---
  // TODO : Utiliser setTimeout avec un délai de 20000 ms
  //        Dans la fonction de rappel :
  //          - Supprimer la zone de clic (.remove())
  //          - Changer le textContent du span score pour
  //            afficher le résultat final (ex: "Terminé ! Score final : 42")


