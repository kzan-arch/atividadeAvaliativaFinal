let numer = [10, 5, 8, 12];

let soma = 0;
for (let i = 0; i < numer.length; i++) {
  soma += numer[i];
}

let media = soma / numer.length;

let acimaDaMedia = numer.filter(valor => valor > media);

console.log("Média:", media);
console.log("Valores acima da média:", acimaDaMedia);