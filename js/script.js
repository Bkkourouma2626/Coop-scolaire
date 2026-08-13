// ----------- VALIDATION EN TEMPS RÉEL ----------

// Validation prénom
document.getElementById("prenom").addEventListener("input", function () {
    let prenom = this.value;
    let erreur = document.getElementById("error_prenom");
    let regexPrenom = /^[A-Za-zÀ-ÿ ]+$/;

    if (prenom === "") {
        erreur.textContent = "Le prénom est obligatoire";
    } else if (!regexPrenom.test(prenom)) {
        erreur.textContent = "Le prénom doit contenir uniquement des lettres";
    } else {
        erreur.textContent = "";
    }
});

// Validation courriel
document.getElementById("email").addEventListener("input", function () {
    let courriel = this.value.toLowerCase();
    let erreur = document.getElementById("error_email");

    if (courriel === "") {
        erreur.textContent = "Le courriel est obligatoire";
        return;
    }
    if (!courriel.includes("@")) {
        erreur.textContent = "Le courriel doit contenir un @";
        return;
    }
    if (
        !courriel.endsWith(".com") &&
        !courriel.endsWith(".ca") &&
        !courriel.endsWith(".org") &&
        !courriel.endsWith(".net")
    ) {
        erreur.textContent = "Extension invalide (.com, .ca, .org, .net)";
        return;
    }
    erreur.textContent = "";
});
function validerLesChamps () {
    document.getElementById("prenom").dispatchEvent(new Event("input"));
    document.getElementById("email").dispatchEvent(new Event("input"));
}


// ----------- VALIDATION FINALE + STOCKAGE ----------
document.getElementById("login_form").addEventListener("submit", function (e) {
    e.preventDefault();

    validerLesChamps();

    let prenom = document.getElementById("prenom").value;
    let courriel = document.getElementById("email").value.toLowerCase();

    if (
        document.getElementById("error_prenom").textContent !== "" ||
        document.getElementById("error_email").textContent !== ""
    ) {
        alert("Veuillez corriger les erreurs du formulaire");
        return;
    }

    // ----------- STOCKAGE ----------
    sessionStorage.setItem("prenom", prenom.toUpperCase());
    sessionStorage.setItem("email", courriel);

    document.getElementById("login_form").reset();

    // ----------- REDIRECTION ----------
    window.location.href= "html/formulaire.html";
});