let kg = 85
let taille = 172
let T = taille / 100
let IMC = kg / (T*T)


console.log("Calcul de l'IMC :")
console.log("taille :" + taille + "cm")
console.log("poids :" + kg + "kg")
console.log("Votre IMC est : " + IMC.toFixed(1));
