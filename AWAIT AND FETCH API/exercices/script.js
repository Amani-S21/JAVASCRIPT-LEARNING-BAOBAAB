const bouton = document.querySelector("#charger");
const conteneur = document.querySelector("#utilisateurs");
const message = document.querySelector("#message");

async function chargerUtilisateurs() {

    message.textContent = "Chargement en cours...";
    bouton.disabled = true;

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Impossible de récupérer les utilisateurs.");
        }

        const utilisateurs = await response.json();

        conteneur.innerHTML = "";

        utilisateurs.forEach((utilisateur) => {

            const carte = document.createElement("div");

            carte.classList.add("carte");

            const nom = document.createElement("h3");
            nom.textContent = utilisateur.name;

            const email = document.createElement("p");
            email.textContent = utilisateur.email;

            const ville = document.createElement("p");
            ville.textContent = utilisateur.address.city;

            carte.append(nom, email, ville);

            conteneur.appendChild(carte);

        });

        message.textContent = "Utilisateurs chargés avec succès !";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        bouton.disabled = false;

    }

}

bouton.addEventListener("click", chargerUtilisateurs);