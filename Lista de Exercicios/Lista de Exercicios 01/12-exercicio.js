// 12. Crie um programa que imprima os números de 1 a 100,
// mas para múltiplos de 3 imprima "Fizz", para múltiplos de 5 imprima "Buzz" e para múltiplos de ambos imprima "FizzBuzz".

console.log("Início do programa...");

for (let i = 0; i <= 100; i++) {
  if (i % 3 == 0) {
    console.log("Fizz");
  } else if (i % 5 == 0) {
    console.log("Buzz");
  } else {
    console.log("FizzBuzz");
  }
}

console.log("Fim do programa...");
