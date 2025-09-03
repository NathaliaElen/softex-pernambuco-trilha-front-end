// 9. Crie um programa que peça ao usuário para digitar um número e verifique se ele é par ou ímpar.

const readline = require("readline-sync");

console.log("Início do programa...");

let numero = Number(readline.question("Digite um número: "));

// Verifica se o número é válido
if (isNaN(numero)) {
  console.log("Por favor, digite um número válido.");
  process.exit(); // Encerra o programa se o número não for válido
}

if (numero % 2 == 0) {
  console.log(`O número ${numero} é par!`);
} else {
  console.log(`O número ${numero} é ímpar!`);
}

console.log("Fim do programa...");
