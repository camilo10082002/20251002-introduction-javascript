const prompt = require("prompt-sync")();

let palabra = prompt("ingrese una palabra");

const contar_vocales = (texto) => {
    let contador = 0;
    const vocales = "aeiouAEIOU";
    for ( let i = 0; i < texto.length; i++){
        if (vocales.includes(texto[i])){
            contador++;
        }
    }
    return contador;
};

console.log ("la palabra",[palabra],"tiene",[contar_vocales(palabra)],"vocales");

//La funcion flecha analiza letra por letra 
//Usa un for para recorrer el texto
// Se utiliza .includes() para saber si la letra es una vocal 