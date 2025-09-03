// 13. Calcule o fatorial de um número. Peça ao usuário para digitar um número e imprima o resultado.

const readline = require("readline-sync");

console.log("Início do programa...");

let numero = Number(readline.question("Digite um número: "));

// Verifica se o número é válido
if (isNaN(numero)) {
  console.log("Por favor, digite um número válido.");
  process.exit(); // Encerra o programa se o número não for válido
}

let fatorialA = 1;
let fatorialB = 1;

for (let i = 1; i <= numero; i++) {
  fatorialA = fatorialA * i;
}

console.log(
  `O fatorial pelo metodo crescente de ${numero} é igual a: ${fatorialA}`
);

for (let i = numero; i >= 1; i--) {
  fatorialB = fatorialB * i;
}

console.log(
  `O fatorial pelo metodo decrecente de ${numero} é igual a: ${fatorialB}`
);

console.log("Fim do programa...");
