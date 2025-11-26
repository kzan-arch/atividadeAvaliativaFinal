let notas = [9, 8, 6, 10];
let conceitos = [];

for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 9) {
        conceitos.push("A");
    } else if (notas[i] >= 7) {
        conceitos.push("B");
    } else {
        conceitos.push("C");
    }
}

console.log(conceitos);