// Quiz : une question affichée à la fois
var total = 12;
var courante = 0;
var bonnes = [0, 1, 2, 1, 2, 0, 1, 2, 0, 1, 2, 1];   // numéro de la bonne réponse de chaque question
var enonces = ["Quel animal fait « miaou » ?", "Quel fruit est jaune et adoré des singes ?", "C'est quoi un « bug » en informatique ?", "Combien de pattes a une araignée ?", "Quel plat tunisien est une soupe de pois chiches servie avec du pain ?", "Quelle est la couleur du cheval blanc d'Henri IV ?", "Combien de mois de l'année ont 28 jours ?", "Que veut dire « www » dans une adresse web ?", "Quel animal peut dormir debout ?", "Quel est l'ingrédient principal d'une omelette ?", "Combien de lettres compte l'alphabet français ?", "Quel instrument à quatre cordes se joue avec un archet ?"];
var textes = ["Le chat", "La banane", "Une erreur dans un programme", "8", "Le lablabi", "Blanc", "Tous les mois", "World Wide Web", "Le cheval", "Les œufs", "26", "Le violon"];

function afficher(n) {
  for (var i = 0; i < total; i++) {
    document.getElementById("q" + i).style.display = "none";
  }
  document.getElementById("q" + n).style.display = "block";
  document.getElementById("compteur").innerHTML = "Question " + (n + 1) + " sur " + total;
  document.getElementById("avancee").style.width = ((n + 1) / total * 100) + "%";
  document.getElementById("precedent").disabled = (n == 0);
  if (n == total - 1) { document.getElementById("suivant").innerHTML = "Valider mes réponses"; }
  else { document.getElementById("suivant").innerHTML = "Suivant"; }
}

// Renvoie le numéro du choix coché pour la question n (-1 si aucun)
function reponse(n) {
  for (var j = 0; j < 3; j++) {
    if (document.getElementById("r" + n + "_" + j).checked) { return j; }
  }
  return -1;
}

function allerPrecedent() {
  if (courante > 0) { courante--; afficher(courante); }
}

function allerSuivant() {
  if (reponse(courante) == -1) { alert("Choisis une réponse avant de continuer."); return; }
  if (courante < total - 1) { courante++; afficher(courante); }
  else { terminer(); }
}

function terminer() {
  var score = 0;
  var correction = "";
  for (var i = 0; i < total; i++) {
    if (reponse(i) == bonnes[i]) {
      score++;
      correction += "<li>" + enonces[i] + " <span class='juste'>Juste</span></li>";
    } else {
      correction += "<li>" + enonces[i] + " <span class='faux'>Faux, réponse : " + textes[i] + "</span></li>";
    }
  }
  var pourcent = parseInt(score / total * 100);
  document.getElementById("quiz").style.display = "none";
  document.getElementById("resultat").innerHTML = "<article><h3>Ta note : " + score + " / " + total + " (" + pourcent + " %)</h3><ol>" + correction + "</ol><button type='button' class='bouton' id='recommencer' onclick='recommencer()'>Recommencer</button></article>";
}

function recommencer() {
  for (var i = 0; i < total; i++) {
    for (var j = 0; j < 3; j++) { document.getElementById("r" + i + "_" + j).checked = false; }
  }
  courante = 0;
  document.getElementById("resultat").innerHTML = "";
  document.getElementById("quiz").style.display = "block";
  afficher(0);
}

afficher(0);
