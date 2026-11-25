async function ajouterUtilisateur() {
    
    const nouvelUtilisateur = {
        name: "Deogratias Igunzi",
        email: "deogratias@yahoo.fr",
        username: "deo"
    };

    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(nouvelUtilisateur)
        });

        if(!response.ok){
            throw new Error("Errreur lors de l'enregistrement");
        }

        const resultat = await response.json();

        console.log("Utilisateur ajoute : ", resultat)
    } catch (error) {
        console.log(error.message)
    }
}

ajouterUtilisateur();