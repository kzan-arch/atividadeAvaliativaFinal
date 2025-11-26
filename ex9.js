const produto = [
  { produto: "Lápis", Preço: 2 },
  { produto: "Mochila", Preço: 80 },
  { produto: "Caderno", Preço: 15 },
];

const aprovados = produto.filter(u => u.Preço < 20);

console.log("Produto menor Que 20: ");
console.log(aprovados);