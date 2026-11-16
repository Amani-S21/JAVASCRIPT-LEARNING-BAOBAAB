// console.log("debut")
// console.log("Traitement en cours")
// console.log("fin")

// console.log("debut")

// setTimeout(() => {
//     console.log("Traitement en cours")
// }, 3000)

// // setTimeout(fonction, delai)

// console.log("fin")

// function affichermessage(){
//     console.log("Bienvenue dans notre appplication")
// }
// setTimeout(affichermessage, 5000)

// setTimeout(()=> {
//     console.log("Bonjour cher client")
// }, 3000)

// setInterval(fonction, delai)
// setInterval(()=> {
//     console.log("Bonjour everyone")
// }, 2000)

// let compteur = 0;
// setInterval(()=> {
//     compteur++;

//     console.log(compteur)
// }, 1000)

// let compteur = 0;
// const intervalle = setInterval(()=> {
//     compteur++;

//     console.log(compteur);

//     if(compteur === 10){
//         clearInterval(intervalle);
//         console.log("compteur arrete")
//     }
// }, 1000)

// console.log("A");

// setTimeout(()=> {
//     console.log("B")
// }, 0)

// console.log("C")

// const maPromesse = new Promise((resolve, reject) => {
//     // traitement asynchrone
// })

// const verification = new Promise((resolve, reject) => {

//     let paiementEffectue = true;

//     if (paiementEffectue) {
//         resolve("paiement effectrue avec succes")
//     } else {
//         reject("le paiement a achoue")
//     }
// })

// verification
//     .then((resultat) => {
//         console.log(resultat)
//     })
//     .catch((erreur)=> {
//         console.log(erreur)
//     })


// const verification = new Promise((resolve, reject) => {

//     let paiementEffectue = false;

//     if (paiementEffectue) {
//         resolve("paiement effectrue avec succes")
//     } else {
//         reject("le paiement a achoue")
//     }
// })

// verification
//     .then((resultat) => {
//         console.log(resultat)
//     })
//     .catch((erreur)=> {
//         console.log(erreur)
//     })
//     .finally(()=> {
//         console.log("Operation terminee")
//     })


// simuler un econnexion au serveur
function verifierApprenant(nom) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (nom === "Deo"){
                resolve("Apprenant trouve")
            } else {
                reject("Apprenant introuvable")
            }
        }, 2000)
    })
}

verifierApprenant("Julien")
    .then((resultat) => {
        console.log(resultat)
    })
    .catch((erreur) => {
        console.log(erreur)
    })
    .finally(() => {
        console.log("verification terminee")
    })
