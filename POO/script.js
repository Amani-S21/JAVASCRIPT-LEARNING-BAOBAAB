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


// // heritage
// class Personne {
//     constructor(nom, prenom, age){
//         this.nom = nom;
//         this.prenom = prenom;
//         this.age = age;
//     }

//     sePresenter(){
//         console.log(`Bonjour, je suis ${this.prenom} ${this.nom}`);
//     }
// }

// class Apprenant extends Personne {
//     afficherClasse(){
//         console.log(`Je suis dans la classe L1 Informatique`);
//     }
// }

// const apprenant3 = new Apprenant("Brown", "Charlie", 20);
// apprenant3.sePresenter();
// apprenant3.afficherClasse();

// class Personne {
//     constructor(nom, prenom, age){
//         this.nom = nom;
//         this.prenom = prenom;
//         this.age = age;
//     }

// }

// class Apprenant extends Personne { 
//     constructor(nom, prenom, age, classe, moyenne){
//     super(nom, prenom, age);

//     this.classe = classe;
//     this.moyenne = moyenne;
// }
// }

// const apprenant1 = new Apprenant("Julien", "Bahati", 25, "L1 Informatique", 80);
// console.log(apprenant1);



class CompteBancaire{

    #solde;

    constructor(titulaire, soleInitial){
        this.titulaire = titulaire;
        this.#solde = soleInitial;
    }

    afficherSolde(){
        console.log("Votre solde est de : " + this.#solde + " $");
    }

    deposer(montant){
        if(montant <= 0){
            console.log("Montant invalide");
            return;
        }

        this.#solde += montant;

        console.log("Depot de " + montant + " $ effectué avec succès.");
    }
}

const compte1 = new CompteBancaire("Deogratias", 1000);
compte1.afficherSolde();
compte1.deposer(500);
compte1.afficherSolde();
compte1.deposer(2000);
compte1.afficherSolde();

// console.log(compte1.#solde); // Erreur : propriété privée inaccessible

class Apprennat{

    constructor(nom, moyenne){
        this.nom = nom;
        this._moyenne = moyenne;
    }

    get moyenne(){
        return this._moyenne;
    }

    set moyenne(valeur){
        if(valeur < 0 || valeur > 1000){
            console.log("Moyenne invalide")
            return;
        }

        this._moyenne = valeur;
    }
}

const apprenant1 = new Apprennat("Deogratias", 80);
console.log(apprenant1.moyenne);

apprenant1.moyenne = -60;
console.log(apprenant1.moyenne);

class Calculatrice{

    static additionner(a, b){
        return a + b;
    }

    static multiplier(a, b){
        return a * b;
    }
}

// const calcul1 = new Calculatrice();
// calcul1.multiplier(10, 2);

console.log(Calculatrice.additionner(5, 10));
console.log(Calculatrice.multiplier(5, 10));