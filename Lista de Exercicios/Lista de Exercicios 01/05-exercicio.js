// 5. Peça ao usuário para digitar um número e use um 'if' para verificar se ele é positivo, negativo ou zero, imprimindo a resposta no console.

const readline = require("readline-sync"); // Importa o módulo 'readline-sync' para receber entradas do usuário

console.log("Início do programa...");

let numero = Number(readline.question("Digite um número: ")); // Solicita ao usuário que digite um número e armazena na variável 'numero'

// Verifica se o número é válido
if (isNaN(numero)) {
  console.log("Por favor, digite um número válido.");
  process.exit(); // Encerra o programa se o número não for válido
}

if (numero > 0) {
  console.log(`O número digitado (${numero}) é positivo.`);
} else if (numero < 0) {
  console.log(`O número digitado (${numero}) é negativo.`);
} else {
  console.log(`O número digitado (${numero}) é zero.`);
}

console.log("Fim do programa...");
