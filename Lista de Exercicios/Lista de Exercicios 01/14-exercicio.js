// 14. Crie um programa que determine se um número é primo. Um número primo é divisível apenas por 1 e por ele mesmo.

const readline = require(`readline-sync`);

console.log("Início do programa...");

let numero = Number(readline.question("Digite um número: "));

// Verifica se o número é válido
if (isNaN(numero)) {
  console.log("Por favor, digite um número válido.");
  process.exit(); // Encerra o programa se o número não for válido
}

let i = 1;
let quantosNumerosEDivisivel = 0;

while (i <= numero) {
  if (numero % i == 0) {
    quantosNumerosEDivisivel++;
  }

  i++;
}

if (quantosNumerosEDivisivel == 2) {
  console.log(`O numero ${numero} é primo!`);
} else {
  console.log(`O numero ${numero} não é primo!`);
}

console.log("Fim do programa...");
