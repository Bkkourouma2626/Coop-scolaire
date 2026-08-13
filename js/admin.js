// ----------- BLOQUER L'ACCES A LA PAGE ADMIN SANS CONNEXION -----------
if (!sessionStorage.getItem("admin_auth") || !sessionStorage.getItem("admin_pw")) {
    window.location.href = "admin_login.html";
}

// ----------- EN-TETE D'AUTHENTIFICATION POUR LES APPELS PROTEGES -----------
function enTeteAdmin() {
    return {
        "Content-Type": "application/json",
        "X-Admin-Password": sessionStorage.getItem("admin_pw") || ""
    };
}

// Si le serveur refuse le mot de passe (ex: session expirée / modifiée),
// on renvoie l'utilisateur vers la page de connexion.
function gererReponseNonAutorisee(reponse) {
    if (reponse.status === 401) {
        sessionStorage.removeItem("admin_auth");
        sessionStorage.removeItem("admin_pw");
        window.location.href = "admin_login.html";
        return true;
    }
    return false;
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

// le bouton Supprimer
document.getElementById("btnSupprimer").addEventListener("click", async function() {
    
    const id = document.getElementById("liste_produits").value;//RECUPERER ID DU PRODUIT 
    //------------  ENVOYER LE DELETE AU SERVEUR (PROTEGE PAR MOT DE PASSE ADMIN)
    const reponse = await fetch("/produits/" + id, {
        method: "DELETE",
        headers: enTeteAdmin()
    });
    if (gererReponseNonAutorisee(reponse)) return;
    chargerProduits();// RECHARGER LA LISTE DES PORDUIT 
});

async function chargerCommandes() {
    try {
        const reponse = await fetch("/commandes", {
            headers: enTeteAdmin()
        });
        if (gererReponseNonAutorisee(reponse)) return;
        const commandes = await reponse.json();
        const liste = document.getElementById("liste_commandes");
        liste.innerHTML = "";
        commandes.forEach(function(c) {
            const option = document.createElement("option");
            option.textContent = "Commande #" + c.id + " - " + c.prenom;

            // Clic pour afficher les details
            option.addEventListener("click", function(){
                afficherDetails(c);
            });
            liste.appendChild(option);
        });
    } catch(err) {
        console.log("Erreur : " + err);
    }
}
function afficherDetails(c) {
    document.getElementById("d_id").textContent = c.id;
    document.getElementById("d_prenom").textContent = c.prenom;
    document.getElementById("d_email").textContent = c.email;
    document.getElementById("d_niveau").textContent = c.niveau;
    document.getElementById("d_articles").textContent = c.nb_articles;
    document.getElementById("d_prix").textContent = c.prix_moyen + " $";
    document.getElementById("d_sac").textContent = c.sac === 1 ? "OUI" : "NON";
    document.getElementById("d_calc").textContent = c.calculatrice === 1 ? "Oui" : "Non";
    document.getElementById("d_total").textContent = c.total + " $";
    document.getElementById("d_date").textContent = c.date;

    // AFFICHER LE DIV DES DETAILS 
    document.getElementById("detail_commande").style.display = "block";

}
chargerCommandes();

document.getElementById("nomProduit").addEventListener("change", function(){
    let erreur = document.getElementById("erreur_produit");
    if (this.value === "") {
        erreur.textContent= "Le champs produit est vide";
        return;
    }else {
        erreur.textContent = "";
    }
});
document.getElementById("prixProduit").addEventListener("blur", function(){
    let erreur = document.getElementById("erreur_prix");
    let valeur = this.value;
    if (valeur === "") {
        erreur.textContent= "Le champs prix est vide";
        return;
    } 
    if (Number(valeur) <= 0) {
        erreur.textContent = "Le prix d'un produit ne peut pas être en dessous de 0";
    }else {
        erreur.textContent = "";
    }
})


document.getElementById("formAjout").addEventListener("submit", async function(e) {
    e.preventDefault();

    // DECLANCHER LES CHAMPS 
    document.getElementById("nomProduit").dispatchEvent(new Event("change"));
    document.getElementById("prixProduit").dispatchEvent(new Event("blur"));

    // VALIDER SI LES CHAMPS SONT BIEN REMPLIS
    if (
        document.getElementById("erreur_produit").textContent != "" || 
        document.getElementById("erreur_prix").textContent != ""
    ) {
        alert("Vérifiez que tous les champs sont bien remplis!");
        return
    }

    //--------------    RECUPERER LES VALEURS DES INPUTS
    const nom = document.getElementById("nomProduit").value;
    const prix = document.getElementById("prixProduit").value;

    //--------------    ENVOYER AU SERVEUR (PROTEGE PAR MOT DE PASSE ADMIN)
    try {
        const reponse = await fetch("/produits",{
            method: "POST",
            headers: enTeteAdmin(),
            body: JSON.stringify({ nom: nom, prix: Number(prix) })
        });
        if (gererReponseNonAutorisee(reponse)) return;
        const result = await reponse.json();
        console.log(result);
        chargerProduits(); // RECHARGER LA LISTE APRES AJOUT

        //----------- Vider les champs
        document.getElementById("nomProduit").value = "";
        document.getElementById("prixProduit").value = "";

        // Recharger la liste des produits 
    }catch(err) {
        alert("Erreur ajout produit : " + err);
    }
});

//  ----------- BOUTON DE DECONNEXION -----------
document.getElementById("logout").addEventListener("click", function () {
    sessionStorage.clear();
    window.location.replace("../index.html");
});