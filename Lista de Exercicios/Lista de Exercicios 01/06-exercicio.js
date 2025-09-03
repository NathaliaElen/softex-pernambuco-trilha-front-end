// 6. Peça ao usuário para digitar um número e use um laço 'for' para imprimir a tabuada desse número (de 1 a 10).

const readline = require("readline-sync"); // Importa o módulo 'readline-sync' para receber entradas do usuário

console.log("Início do programa...");

const numero = Number(readline.question("Digite o número a ser exibida a tabuada: ")); // Solicita ao usuário que digite um número e armazena na variável 'numero'

// Verifica se o número é válido
if (isNaN(numero)) {
  console.log("Por favor, digite um número válido.");
  process.exit(); // Encerra o programa se o número não for válido
}

for (let i = 1; i <= 10; i++) {
    let tab = numero * i;

  console.log(`${numero} x ${i} = ${tab}`); // Imprime a tabuada do número digitado
}

console.log("Fim do programa...");
