// 10. Peça ao usuário para digitar uma senha. Continue pedindo a senha até que a senha digitada seja "12345".

const readline = require("readline-sync");

console.log("Início do programa...");

let senha;
let senhaExigida = 12345;

while (senha != senhaExigida) {
  senha = readline.question("Digite uma senha: ");

  if (senha == senhaExigida) {
    console.log(`Senha esperada ${senha} digitada com sucesso!`);
    console.log("Fim do programa...");
  } else {
    console.log(`A senha ${senha} digitada não é a senha esperada.`);
    senha = Number(readline.question("Digite outra senha: "));
  }
}
