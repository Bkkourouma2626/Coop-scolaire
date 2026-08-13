let niveau, article, max, prixMoyen, sac, calc, code, rabais, rabaisTotal, coop;
// ----------- VALIDATION POUR EMPECHER LES RETOUR VERS LE FORMULAIRE SANS SE RECONNECTER 
// UNIQUEMENT SI L'UTLISATEUR SE DECONNECTE 
if (!sessionStorage.getItem("prenom") || !sessionStorage.getItem("email")) {
    window.location.href = "../index.html";
}

// ----------- CHARGEMENT DES PRODUITS -----------
async function chargerProduits() {
    try {
        const reponse = await fetch("/produits");
        const produits = await reponse.json();
        const liste = document.getElementById("liste_produits");
        liste.innerHTML = "";
        produits.forEach(function(p) {
            const option = document.createElement("option");
            option.textContent = p.nom + " — " + p.prix + " $";
            option.value = p.id;
            liste.appendChild(option);
        });
    } catch(err) {
        console.log("Erreur chargement produits : " + err);
    }
}

// Appel au chargement de la page
chargerProduits();

//  VALIDATION QUAND ON QUITTE LE CHAMP
document.getElementById("niveau").addEventListener("change", function(){
    let erreur = document.getElementById("erreur_niveau");
    if (this.value === "") {
        erreur.textContent = "Le champ niveau scolaire est vide";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("nbrArticle").addEventListener("blur", function(){
    let erreur = document.getElementById("erreur_article");
    let valeur = this.value;
    if (valeur === "") {
        erreur.textContent = "Le champ article est vide";
        return;
    }
    valeur = Number(valeur);
    if (valeur < 1 || valeur > 100) {
        erreur.textContent = "Le champ article ne peut pas être inférieur à 1 ou supérieur à 100";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("max").addEventListener("blur", function(){
    let erreur = document.getElementById("erreur_max");
    let valeur = this.value;
    if (this.value === "") {
        erreur.textContent = "Le champ montant maximum est vide";
        return;
    } 
    valeur = Number(valeur);
    if (valeur < 1 || valeur > 2000) {
        erreur.textContent = "Le champ montant maximum ne peut pas être inférieur à 1 ou supérieur à 2000";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("prixMoyen").addEventListener("blur", function(){
    let erreur = document.getElementById("erreur_prixMoyen");
    let valeur = this.value;
    if (valeur === "") {
        erreur.textContent = "Le champ montant moyen est vide";
        return;
    }
    valeur = Number(valeur);
    if (valeur < 1 || valeur > 200) {
        erreur.textContent = "Le champ montant moyen ne peut pas être inférieur à 1 ou supérieur à 200";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("sac").addEventListener("change", function(){
    let erreur = document.getElementById("erreur_sac");
    if (this.value === "") {
        erreur.textContent = "Le champ sac est vide";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("calc").addEventListener("change", function(){
    let erreur = document.getElementById("erreur_calc");
    if (this.value === "") {
        erreur.textContent = "Le champ calculatrice est vide";
        return;
    }
    let niveauVal = document.getElementById("niveau").value.toLowerCase();
    if (niveauVal === "primaire" && this.value === "oui") {
        erreur.textContent = "Les calculatrices scientifiques ne sont pas permises au primaire";
        this.value = "";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("coop").addEventListener("change", function(){
    let erreur = document.getElementById("erreur_coop");
    if (this.value === "") {
        erreur.textContent = "Le champ coop est vide";
    } else {
        erreur.textContent = "";
    }
});

document.getElementById("code").addEventListener("change", function(){
    let erreur = document.getElementById("erreur_code");
    if (this.value === "") {
        erreur.textContent = "Le champ code promotionnel est vide";
        return;
    }
    erreur.textContent = "";
    //  ----------- AFFICHAGE DU CHAMP RABAIS -----------
    if (this.value.toLowerCase() === "oui") {
        document.getElementById("rabais_").style.display = "block";
    } else {
        document.getElementById("rabais_").style.display = "none";
        document.getElementById("rabais").value = "";
        document.getElementById("erreur_rabais").textContent = "";
    }
});
document.getElementById("rabais").addEventListener("blur", function(){
    let erreur = document.getElementById("erreur_rabais");
    if (document.getElementById("code").value.toLowerCase() === "oui") {
        if (this.value === "") {
            erreur.textContent = "Le montant du rabais est obligatoire avec un code promotionnel";
            return;
        }
        let valeur = Number(this.value);
        if (valeur < 0 || valeur > 300) {
            erreur.textContent = "Le rabais doit être entre 0 et 300$";
        } else {
            erreur.textContent = "";
        }
    }
});

//  ----------- FONCTIONS DE CALCUL -----------
function calculMontantTotal(article, prixMoyen, sac, calc) {
    let total = article * prixMoyen;
    if (sac === "oui") {
        total += 40;
    }
    if (calc === "oui") {
        total += 120;
    }
    return total;
}

function calculRabaisNiveau(niveau, montant) {
    if (niveau === "primaire") {
        return (montant * 0.05);
    } else if (niveau === "secondaire") {
        return (montant * 0.03);
    } else {
        return 0;
    }
}

function calculMontantFinal(montant, rabaisTotal) {
    if (montant < rabaisTotal) {
        return 0;
    } else {
        return montant - rabaisTotal;
    }
}

// LA FONCTION PERMET DE STIMULER TOUS LES CHAMPS DU FORMULAIRE
// SI L'UTILISATEUR CLIQUE DIRECTEMENT SUR VALIDER OU OUBLIE DE CHOISIR
// UN CERTIANS NOMBRE DE CHAMPS QUE L'UTISATEUR N'AURAIS PAS TOUCHER
function validerTousLesChamps() {
    document.getElementById("niveau").dispatchEvent(new Event("change"));
    document.getElementById("nbrArticle").dispatchEvent(new Event("blur"));
    document.getElementById("max").dispatchEvent(new Event("blur"));
    document.getElementById("prixMoyen").dispatchEvent(new Event("blur"));
    document.getElementById("sac").dispatchEvent(new Event("change"));
    document.getElementById("calc").dispatchEvent(new Event("change"));
    document.getElementById("coop").dispatchEvent(new Event("change"));
    document.getElementById("code").dispatchEvent(new Event("change"));
    document.getElementById("rabais").dispatchEvent(new Event("blur"));
}

 
//  ----------- SUBMIT -----------
document.getElementById("formulaire").addEventListener("submit", async function(e){
    e.preventDefault();

    // ----------- APPEL DE LA FONCTION -----------
    validerTousLesChamps(); 

    // ----------- BLOQUER LE SUBMIT S'IL RESTE DES ERREURS -----------
    if (
        document.getElementById("erreur_niveau").textContent !== "" ||
        document.getElementById("erreur_article").textContent !== "" ||
        document.getElementById("erreur_max").textContent !== "" ||
        document.getElementById("erreur_prixMoyen").textContent !== "" ||
        document.getElementById("erreur_sac").textContent !== "" ||
        document.getElementById("erreur_calc").textContent !== "" ||
        document.getElementById("erreur_coop").textContent !== "" ||
        document.getElementById("erreur_code").textContent !== "" ||
        document.getElementById("erreur_rabais").textContent !== ""
    ) {
        alert("Vous avez au moins une erreur dans le formulaire, veuillez corriger!");
        return; 
    }

    niveau   = document.getElementById("niveau").value.toLowerCase();
    article  = document.getElementById("nbrArticle").value;
    max      = document.getElementById("max").value;
    prixMoyen= document.getElementById("prixMoyen").value;
    sac      = document.getElementById("sac").value.toLowerCase();
    calc     = document.getElementById("calc").value.toLowerCase();
    coop     = document.getElementById("coop").value.toLowerCase();
    code     = document.getElementById("code").value.toLowerCase();
    let rabaisInput = document.getElementById("rabais").value;

    

    rabais   = rabaisInput === "" ? 0
             : Number(document.getElementById("rabais").value);

    article   = Number(article);
    max       = Number(max);
    prixMoyen = Number(prixMoyen);

    let montant      = calculMontantTotal(article, prixMoyen, sac, calc);
    let rabaisNiveau = calculRabaisNiveau(niveau, montant);
    rabaisTotal  = rabais + rabaisNiveau;
    let montantFinal = calculMontantFinal(montant, rabaisTotal);
    
    if (montant > max) {
        alert("Le montant total ne peut pas dépasser le montant maximum d'achat souhaité !");
        return;
    }
    
    if (max > 2000) {
        alert("Le montant total avant rabais ne peut pas dépasser 2000$!");
        return;
    }
    
    if (montant > 2000) {
        alert("Le montant total avant rabais ne peut pas dépasser 2000$!");
        return;
    }

    const donneesCommande = {
        prenom:         sessionStorage.getItem("prenom"),
        email:          sessionStorage.getItem("email"),
        niveau:         niveau,
        nb_articles:    article,
        prix_moyen:     prixMoyen,
        sac:            sac === "oui" ? 1 : 0,
        calculatrice:   calc === "oui" ? 1 : 0,
        membre:         coop === "oui" ? 1 : 0,
        code_promo:     code === "oui" ? 1 : 0,
        montant_promo:  rabais,
        total:          montantFinal
    };

    try {
        const reponse = await fetch("/commande", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(donneesCommande)
        });
        const result = await reponse.json();
        if (result && result.succes) {
            sessionStorage.setItem("montantFinal", montantFinal.toFixed(2));
            let date = new Date();
            sessionStorage.setItem("dateConfirmation", date.toLocaleString("fr-CA"));

            document.getElementById("formulaire").reset();
            window.location.href="confirmation.html";
        }
    }catch(err) {
        alert("Erreur de connexion au serveur: " + err);
    }
    
});


//  ----------- BOUTON DE DECONNEXION -----------
document.getElementById("logout").addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href="../index.html";
});

