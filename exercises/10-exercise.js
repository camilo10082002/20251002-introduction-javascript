const prompt = require("prompt-sync")();
function saludar(nombre = "visitante"){
    console.log("hola", [nombre]);
}

let nombreIngresado = prompt("Ingrese su nombre: ");
if (nombreIngresado.trim() === "") {
  saludar();
} else {
  saludar(nombreIngresado);
}

//.trim() elimina espacios vacíos