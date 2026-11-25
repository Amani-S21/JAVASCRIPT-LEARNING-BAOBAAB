const formulaire = document.querySelector("#formulaire");
const nomInput = document.querySelector("#nom");
const emailInput = document.querySelector("#email");
const liste = document.querySelector("#liste");
const message = document.querySelector("#message");

const API = "https://jsonplaceholder.typicode.com/users";

// READ : récupérer les apprenants
async function chargerApprenants() {

    try {

        message.textContent = "Chargement...";

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Erreur lors du chargement.");
        }

        const apprenants = await response.json();

        liste.innerHTML = "";

        apprenants.forEach(apprenant => {

            const carte = document.createElement("div");

            carte.className = "apprenant";

            const nom = document.createElement("h3");
            nom.textContent = apprenant.name;

            const email = document.createElement("p");
            email.textContent = apprenant.email;

            const supprimer = document.createElement("button");
            supprimer.textContent = "Supprimer";

            supprimer.addEventListener("click", () => {
                supprimerApprenant(apprenant.id);
            });

            carte.append(nom, email, supprimer);

            liste.appendChild(carte);

        });

        message.textContent = "Chargement terminé.";

    } catch (error) {

        message.textContent = error.message;

    }

}

// CREATE : ajouter un apprenant
formulaire.addEventListener("submit", async (event) => {

    event.preventDefault();

    const nouvelApprenant = {
        name: nomInput.value.trim(),
        email: emailInput.value.trim()
    };

    try {

        const response = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(nouvelApprenant)

        });

        if (!response.ok) {
            throw new Error("Erreur lors de l'ajout.");
        }

        const resultat = await response.json();

        console.log("Apprenant ajouté :", resultat);

        message.textContent = "Ajout simulé avec succès.";

        formulaire.reset();

    } catch (error) {

        message.textContent = error.message;

    }

});

// DELETE : supprimer un apprenant
async function supprimerApprenant(id) {

    try {

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Erreur lors de la suppression.");
        }

        message.textContent = "Suppression simulée.";

    } catch (error) {

        message.textContent = error.message;

    }

}

// Chargement initial
chargerApprenants();