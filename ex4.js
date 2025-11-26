let numer = [10, 50, 22, 3, 7];
let maior = array[0]; 

for (let i = 1; i < numer.length; i++) {
    if (numer[i] > maior) {
        maior = numer[i];
    }
}

console.log("O maior valor é esse: ", maior);