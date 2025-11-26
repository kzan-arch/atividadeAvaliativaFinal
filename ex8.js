const pessoa = [
  { nome: "Ana", Idade: 14 },
  { nome: "Leo", Idade: 18 },
  { nome: "Nina", Idade: 13 },
];

const aprovados = pessoa.filter(u => u.Idade >= 18);

console.log("Aqueles acima de 18 anos: ");
console.log(aprovados);