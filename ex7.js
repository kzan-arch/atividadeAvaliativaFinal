let frase = "A arara azul voa baixo.";
let contador = 0;
let fraseMinuscula = frase.toLowerCase();

for (let i = 0; i < fraseMinuscula.length; i++) {
    if (fraseMinuscula[i] === 'a') {
        contador++;
    }
}

console.log("Número de letras 'a':", contador);