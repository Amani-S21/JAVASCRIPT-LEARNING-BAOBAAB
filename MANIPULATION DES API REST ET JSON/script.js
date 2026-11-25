// async function obtenirApprenant() {
    
//     const response = await fetch(
//         "https://monsite.com/api/apprenants"
//     )

//     const donnees = await response.json();

//     console.log(donnees)
// }

// async function ajouterApprenant() {
    
//     const ajouterApprenant = {
//         name: "Deogratias Igunzi",
//         email: "deogratias@yahoo.fr",
//         username: "deo"
//     };

//     try{
//         const response = await fetch("https://jsonplaceholder.typicode.com/users/2", {
            
//             // method: "POST",
//             // method: "PUT",
//             // method: "DELETE",
//             method: "PATCH",

//             headers: {
//                 "Content-Type": "application/json"
//             },

//             body: JSON.stringify({
//                 age: 25
//             })
//         });

//         if(!response.ok){
//             throw new Error("Errreur lors de l'enregistrement");
//         }

//         const resultat = await response.json();

//         console.log("Utilisateur ajoute : ", resultat)
//     } catch (error) {
//         console.log(error.message)
//     }
// }

// ajouterApprenant();

async function obtenirApprenant() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1646"
    );

    console.log(response.status);

    if (response.status === 200) {
        console.log("Requête réussie !");
    }

    if (response.status === 404) {
        console.log("Utilisateur introuvable !");
    }
}

obtenirApprenant()

const url = new URL(
    "https://monsite.com/api/apprenants"
)

url.searchParams.set("classe", "L1");
url.searchParams.set("option", "Informatique")

console.log(url.toString())