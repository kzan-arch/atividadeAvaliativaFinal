let numer = [4, 9, 2, 7];
let posi = -1; 

for (let i = 0; i < numer.length; i++) {
    if (numer[i] === 7) {
        posi = i;
    }
}

if (posi !== -1) {
    console.log( "O 7 está na posição: ", posi);
} else {
    console.log( "Número 7 não foi encontrado ");
}