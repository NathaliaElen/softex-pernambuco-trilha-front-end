// 11. Escreva um programa que conte quantos números múltiplos de 3 existem entre 1 e 50.

console.log("Início do programa...");

let contador = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) {
    contador++;
  }
}

console.log(`Quantidade de múliplos de 3 entre 1 e 50: ${contador}`);

console.log("Fim do programa...");
