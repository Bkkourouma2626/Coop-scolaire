
let prenom = sessionStorage.getItem("prenom");
let courriel = sessionStorage.getItem("email");
let montantFinal = sessionStorage.getItem("montantFinal");
let dateConfirmation = sessionStorage.getItem("dateConfirmation");

if (!prenom || !courriel) {
    window.location.href = "../index.html";
}
//  ----------- AFFICHAGE --------------
document.getElementById("prenom").textContent = prenom;
document.getElementById("email").textContent = courriel;
document.getElementById("montantFinal").textContent = montantFinal;
document.getElementById("date").textContent = dateConfirmation;

//  ----------- BOUTON DE DECONNEXION --------------- 
document.getElementById("logout").addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href="../index.html";
});
//  ----------- BOUTON DE NOUVELLE COMMANDE --------------- 
document.getElementById("nv_cmd").addEventListener("click", function () {
    window.location.href="formulaire.html";
});

