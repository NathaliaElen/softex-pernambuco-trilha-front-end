// 8. Peça ao usuário para digitar um número. Use um laço 'while' para imprimir todos os números inteiros de 1 até o número digitado.

const readline = require("readline-sync");

console.log("Início do programa...");

let numero = Number(readline.question("Digite um número: "));

// Verifica se o número é válido
if (isNaN(numero)) {
  console.log("Por favor, digite um número válido.");
  process.exit(); // Encerra o programa se o número não for válido
}

let contador = 1;

while (contador <= numero) {
  console.log(contador);
  contador++;
}

console.log("Fim do programa...");
