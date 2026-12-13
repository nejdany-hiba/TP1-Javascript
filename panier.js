
console.log("===== EXERCICE 2 =====");

let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;

console.log(typeof prix);
console.log(typeof quantite);
console.log(typeof tauxTVA);

console.log(prix + quantite);
console.log(prix * quantite);

prix = Number(prix);
quantite = Number(quantite);

let montantHT = prix * quantite;
let montantTVA = montantHT * tauxTVA;
let montantTTC = montantHT + montantTVA;

console.log("Montant HT : " + montantHT + " DH");
console.log("Montant TVA : " + montantTVA + " DH");
console.log("Montant TTC : " + montantTTC + " DH");


console.log("===== EXERCICE 3 =====");

let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

console.log({...produit});

produit.prix = 280;

produit.disponible = true;

produit.description = null;

delete produit.categorie;

console.log(produit.marque);

console.log(produit);


console.log("===== EXERCICE 4 =====");

let p1 = {
    nom: "Souris",
    prix: 150
};

let p2 = p1;

p2.prix = 200;

console.log("Prix p1 : " + p1.prix);
console.log("Prix p2 : " + p2.prix);

let p3 = {...p1};

p3.prix = 300;

console.log("p1 :", p1);
console.log("p2 :", p2);
console.log("p3 :", p3);

console.log(p1 === p2);
console.log(p1 === p3);
