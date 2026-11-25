const bouton = document.querySelector("#payer");
const message = document.querySelector("#message");

function verifierPaiement() {

    message.textContent = "Vérification en cours...";

    const paiement = new Promise((resolve, reject) => {

        setTimeout(() => {

            const paiementReussi = false;

            if (paiementReussi) {
                resolve("Votre paiement a été effectué");
            } else {
                reject("Échec du paiement");
            }

        }, 3000);

    });

    paiement
        .then((resultat) => {
            message.textContent = resultat;
        })
        .catch((erreur) => {
            message.textContent = erreur;
        })
        .finally(() => {
            console.log("Vérification terminée");
        });

}

bouton.addEventListener("click", verifierPaiement);