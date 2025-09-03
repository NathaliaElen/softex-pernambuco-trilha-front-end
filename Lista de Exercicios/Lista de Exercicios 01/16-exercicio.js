// 16. Peça ao usuário para digitar 10 números e conte quantos são maiores que 50.

const readline = require("readline-sync");

console.log("Início do programa...");

let contador = 0;

for (let i = 1; i <= 10; i++) {
  let numero = Number(readline.question(`Digite o ${i} número: `));

  if (numero > 50) {
    contador++;
  }
}

console.log(`A quantidade de números maiores que 50 é: ${contador}`);

console.log("Fim do programa...");
