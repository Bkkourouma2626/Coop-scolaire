// ----------- CONNEXION ADMINISTRATEUR -----------
document.getElementById("admin_login_form").addEventListener("submit", async function (e) {
    e.preventDefault();

    let erreur = document.getElementById("error_mdp");
    let motDePasse = document.getElementById("mot_de_passe").value;

    if (motDePasse === "") {
        erreur.textContent = "Le mot de passe est obligatoire";
        return;
    }

    try {
        const reponse = await fetch("/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mot_de_passe: motDePasse })
        });

        const result = await reponse.json();

        if (reponse.ok && result.succes) {
            // ----------- STOCKAGE DU MOT DE PASSE POUR LES APPELS API PROTEGES -----------
            // Note pédagogique : sessionStorage n'est pas un coffre-fort (visible
            // dans les DevTools), mais il empêche l'accès direct par URL et
            // le mot de passe est quand même validé côté serveur à chaque appel.
            sessionStorage.setItem("admin_auth", "true");
            sessionStorage.setItem("admin_pw", motDePasse);
            document.getElementById("admin_login_form").reset();
            window.location.href = "admin.html";
        } else {
            erreur.textContent = "Mot de passe incorrect";
        }
    } catch (err) {
        erreur.textContent = "Erreur de connexion au serveur";
    }
});
