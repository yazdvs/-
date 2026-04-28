let taux = 1.65;

for (let euros = 1; euros <= 16384; euros *= 2) {
    let dollars = euros * taux;
    console.log(euros + " euro(s) = " + dollars.toFixed(2) + " dollar(s)");
}
