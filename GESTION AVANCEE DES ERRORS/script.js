// console.log("Debut du programme");

// let resultat = 10 / nombre;

// console.log(resultat)

// console.log("Fin du programme")
// SyntaxError

// if(age > 18 {
//     console.log("Majeur")
// }

// console.log(NameUser)

// let nom = "Deo"

// nom()

// let nombre = new Array(-5)

// let prix = 100;
// let quantite = 5;

// let total = prix + quantite;

// console.log(total)

// try {
//     // instructions susceptibles de provoquer une errreur
// } catch (erreur) {
//     // traitemenent de l'erreur
// }

// try {
//     // instructions susceptibles de provoquer une errreur
//     let resultat = 10 / nombre
//     console.log(resultat)
// } catch (erreur) {
//     // traitemenent de l'erreur
//     console.log("une erreur est survenue")
//     console.log(erreur.name);
//     console.log(erreur.message)
// }

function calculerMoyenne(notes){

    try {
        if(notes.length === 0){
            throw new Error("Aucune note disponible")
        }

        let somme = 0;

        for (let note of notes){
            somme += note;
        }

        return somme / notes.length;
    } catch (erreur){
        console.log("Erreur :", erreur.message);

        return null;
    }
}

console.log(calculerMoyenne([14, 18, 12, 16]))

console.log(calculerMoyenne([]))

try {
    // instructions susceptibles de provoquer une errreur
} catch (erreur) {
    // traitemenent de l'erreur
} finally {
    // instruction executee a la fin
}


try {
    // instructions susceptibles de provoquer une errreur
    console.log("Debut du traitement")

    let resultat = 20 / 0;

    console.log(resultat);
} catch (erreur) {
    // traitemenent de l'erreur
    console.log("Une erreur est survenue")
} finally {
    console.log("Fin du traitementr")
}

try {
    // instructions susceptibles de provoquer une errreur

    console.log(user)
} catch (erreur) {
    // traitemenent de l'erreur
    console.log("Erreur detectee : ", erreur.message)
} finally {
    console.log("Fin de la verification")
}

function verifierAge(age){

    if (age < 18){
        throw new Error("Vous devez avoir au moins 18 ans")
    }

    return "acces autorise"
}

try {
    console.log(verifierAge(15))
} catch (erreur){
    console.log(erreur.message)
}

class ErreurValidation extends Error {
    constructor(message){
        super(message);

        this.name = "ErreurValidation"
    }
}

function inscrireApprenant(nom, age){

    if(nom.trim() === "") {
        throw new ErreurValidation("Le nom est obligatoire")
    }

    if(age < 15) {
        throw new ErreurValidation("L'age minimum est 15 ans")
    }

    return "Inscription reussie"
}

try {
    console.log(inscrireApprenant("Deo", 12))
} catch (erreur) {
    console.log(erreur.name);
    console.log(erreur.message)
}

try {
    // instructions susceptibles de provoquer une errreur

    throw new Error("ECONNREFUSED: connexion imposible au serveur")
} catch (erreur) {
    // traitemenent de l'erreur

    console.error(erreur);

    alert("Une erreur est survenue. Veuillez reessayer")
}