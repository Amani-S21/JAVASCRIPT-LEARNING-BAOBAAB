// function obtenirUser(){

//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("User recuperer")
//         }, 2000)
//     })
// }

// obtenirUser()
//     .then((resultat) => {
//         console.log(resultat)
//     })

// async function saluer() {
//         return "Bonjour Deogratias"
//     }

//     saluer().then((message) => {
//         console.log(message)
//     })

// async function calculer() {
//     return 40 + 80;
// }

// calculer().then((resultat) => {
//     console.log(resultat)
// })

// // const resultat = await unePromise

// function obtenirMessage(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Bienvenue chez Afrix Global")
//         })
//     })
// }

// async function afficherMessage() {
//     const result = await obtenirMessage();
//     console.log(result);
// }

// afficherMessage();


function obtenirapprenant() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("deo")
        }, 1000)
    })
}

function obtenirNotes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([15, 18, 13, 17])
        }, 2000)
    })
}

async function afficherInformations() {
    const nom = await obtenirapprenant();

    console.log("Apprenant : ", nom);

    const notes = await obtenirNotes();
    console.log("Notes : ", notes)
}

afficherInformations();

// API = Application Programming Interface, par def : est un moyen permettant a deux applications ou systemes de communiquer entre eux

// fetch("https://exemple.com/api/utilisateurs")
//     .then((response) => response.json())
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.log("Erreur : ", error)
//     })


// async function obtenirUtilisateur() {
    
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");

//     const utilisateurs = await response.json();

//     console.log(utilisateurs)
// }

// obtenirUtilisateur();

async function obtenirUtilisateurs() {
    
    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status)
        }

        const utilisateurs = await response.json();

        console.log(utilisateurs);

    } catch (error) {
        console.log("Une erreur est survenue : ", error.message);
    }
}

obtenirUtilisateurs();