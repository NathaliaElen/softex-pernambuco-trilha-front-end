// 7. Escreva um programa que imprima a soma dos números de 1 a 100.

console.log("Início do programa...");

let contador = 1;
let somaA = 0;

while (contador <= 100) {
  somaA += contador;
  contador++;
}

console.log(`A soma dos valores entre 1 e 100 é: ${somaA}`);

let somaB = 0; 

for (let i = 1; i <= 100; i++) {
  somaB += i; 
}

console.log(`A soma dos valores entre 1 e 100 é: ${somaB}`); 

console.log("Fim do programa...");
