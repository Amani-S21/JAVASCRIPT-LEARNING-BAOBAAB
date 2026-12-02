// const voiture = {
//     marque: "Toyata",
//     model: "RAV4",

//     afficherDetails(){
//         console.log(this.marque + " " + this.model)
//     }
// }

// voiture.afficherDetails();

// class Apprenant {
//     sePresenter(){
//         console.log("Bonjour, je suis un apprenant.")
//     }
// }

// const apprenant1 = new Apprenant();
// const apprenant2 = new Apprenant();

// apprenant1.sePresenter();
// apprenant2.sePresenter();

// class Apprenant {
//     constructor(nom, prenom, moyenne){
//         this.nom = nom;
//         this.prenom = prenom;
//         this.moyenne = moyenne;
//     }

//     sePresenter(){
//         console.log(`Bonjour, je suis ${this.prenom} ${this.nom}`);
//     }

//     afficherResultat(){
//         if(this.moyenne >= 50){
//             console.log("Félicitations, vous avez réussi !");
//         } else {
//             console.log("Désolé, vous avez échoué.");
//         }
//     }

// }

// const apprenant1 = new Apprenant("Doe", "John", 80);
// apprenant1.sePresenter();
// apprenant1.afficherResultat();

// const apprenant2 = new Apprenant("Smith", "Jane", 30);
// apprenant2.sePresenter();
// apprenant2.afficherResultat();


// heritage
class Personne {
    constructor(nom, prenom, age){
        this.nom = nom;
        this.prenom = prenom;
        this.age = age;
    }

    sePresenter(){
        console.log(`Bonjour, je suis ${this.prenom} ${this.nom}`);
    }
}

class Apprenant extends Personne {
    afficherClasse(){
        console.log(`Je suis dans la classe L1 Informatique`);
    }
}

const apprenant3 = new Apprenant("Brown", "Charlie", 20);
apprenant3.sePresenter();
apprenant3.afficherClasse();