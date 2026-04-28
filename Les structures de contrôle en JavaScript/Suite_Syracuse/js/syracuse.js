let N = 7; // nombre de départ

let suite = N + ""; // chaîne de caractères
let compteur = 0;
let max = N;

while (N != 1) {

    if (N % 2 == 0) {
        N = N / 2;
    } else {
        N = N * 3 + 1;
    }

    suite = suite + " " + N;
    compteur = compteur + 1;

    if (N > max) {
        max = N;
    }
}

console.log("Suite :", suite);
console.log("Temps de vol :", compteur);
console.log("Altitude max :", max);