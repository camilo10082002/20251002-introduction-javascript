const prompt = require("prompt-sync")();

let numero = parseInt(prompt("ingrese un numero"));
console.log(numero % 2 === 0 ? "par" : "impar");

// el operador ternario ? Es una forma abreviada del if–else.