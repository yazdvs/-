let n = 5;
let resultat = 1;

for (let i = 1; i <= n; i++) {
    console.log(resultat + " x " + i + " = " + (resultat * i));
    resultat = resultat * i;
}

console.log("Résultat final : " + n + "! = " + resultat);