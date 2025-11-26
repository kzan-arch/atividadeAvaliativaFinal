let numer = [5, 8, 11, 4, 3];
let somaImpares = 0;

for (let i = 0; i < numer.length; i++) {
    if (numer[i] % 2 !== 0) {
        somaImpares += numer[i];
    }
}

console.log("Soma dos números ímpares:", somaImpares);