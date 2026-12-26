// ===== Thème clair / sombre (choix gardé avec localStorage) =====
var theme = localStorage.getItem("theme");
if (theme == null) { theme = "light"; }
document.documentElement.setAttribute("data-theme", theme);

function changerTheme() {
  if (document.documentElement.getAttribute("data-theme") == "dark") { theme = "light"; }
  else { theme = "dark"; }
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

// ===== Menus =====
function ouvrirMenu() {
  var menu = document.getElementById("menu");
  if (menu.className == "ouvert") { menu.className = ""; } else { menu.className = "ouvert"; }
}
function ouvrirPlus() {
  var plus = document.getElementById("plus");
  if (plus.className == "plus ouvert") { plus.className = "plus"; } else { plus.className = "plus ouvert"; }
}

// ===== Barre de progression et bouton « retour en haut » =====
window.onscroll = function () {
  var total = document.documentElement.scrollHeight - window.innerHeight;
  var pourcent = 0;
  if (total > 0) { pourcent = window.scrollY / total * 96; }
  document.getElementById("progress").style.width = pourcent + "%";
  if (window.scrollY > 400) { document.getElementById("haut").className = "visible"; }
  else { document.getElementById("haut").className = ""; }
};

// ===== Fenêtre : image agrandie ou détails =====
function agrandir(image) {
  document.getElementById("grande-image").src = image.src;
  document.getElementById("grande-image").style.display = "block";
  document.getElementById("titre-fenetre").style.display = "none";
  document.getElementById("texte-fenetre").style.display = "none";
  document.getElementById("fenetre").style.display = "grid";
}
function detail(bouton) {
  document.getElementById("titre-fenetre").innerHTML = bouton.getAttribute("data-titre");
  document.getElementById("texte-fenetre").innerHTML = bouton.getAttribute("data-texte");
  document.getElementById("grande-image").style.display = "none";
  document.getElementById("titre-fenetre").style.display = "block";
  document.getElementById("texte-fenetre").style.display = "block";
  document.getElementById("fenetre").style.display = "grid";
}
function fermer() {
  document.getElementById("fenetre").style.display = "none";
}
