// Vérification du formulaire (rien n'est envoyé automatiquement : on ouvre le mail de l'utilisateur)
function verifier() {
  var ok = true;
  var nom = document.getElementById("nom").value;
  var email = document.getElementById("email").value;
  var sujet = document.getElementById("sujet").value;
  var msg = document.getElementById("msg").value;

  if (nom == "") { document.getElementById("erreur-nom").innerHTML = "Ce champ est obligatoire."; ok = false; }
  else { document.getElementById("erreur-nom").innerHTML = ""; }

  if (email == "") { document.getElementById("erreur-email").innerHTML = "Ce champ est obligatoire."; ok = false; }
  else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) { document.getElementById("erreur-email").innerHTML = "Adresse email invalide."; ok = false; }
  else { document.getElementById("erreur-email").innerHTML = ""; }

  if (sujet == "") { document.getElementById("erreur-sujet").innerHTML = "Ce champ est obligatoire."; ok = false; }
  else { document.getElementById("erreur-sujet").innerHTML = ""; }

  if (msg.length < 10) { document.getElementById("erreur-msg").innerHTML = "Écris au moins 10 caractères."; ok = false; }
  else { document.getElementById("erreur-msg").innerHTML = ""; }

  if (ok) {
    document.getElementById("confirmation").innerHTML = "Message prêt. Ton application de messagerie va s'ouvrir : il te reste à cliquer sur Envoyer.";
    window.location.href = "mailto:farahketata123@gmail.com?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(msg + " (" + nom + ", " + email + ")");
  }
  return false;   // empêche le rechargement de la page
}
