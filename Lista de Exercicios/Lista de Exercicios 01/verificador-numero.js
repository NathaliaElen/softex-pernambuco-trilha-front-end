const readline = require('readline-sync'); // Importa o módulo 'readline-sync' para receber entradas do usuário

const numero = Number(readline.question("Digite um numero: ")); // Solicita ao usuário que digite um número e armazena na variável 'numero'

// Usa a estrutura condicional para verificar o número
if (numero > 10) // Se a condição for verdadeira, este bloco de código é executado 
{
console.log(`O número digitado (${numero}) é maior que 10.`);
}
else if (numero < 10) // Se a primeira condição for falsa, esta é testada. Se for verdadeira, este bloco executa
{
console.log(`O número digitado (${numero}) é menor que 10.`);
}
else // Se nenhuma das condições anteriores for verdadeira, este bloco de código é executado
{
    console.log(`O número digitado (${numero}) é igual a 10.`);
}