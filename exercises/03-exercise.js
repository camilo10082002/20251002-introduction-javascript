const prompt = require("prompt-sync")();
let rol = prompt("ingrese su rol (admin, user o guest): ");

if (rol ==="admin"){
    console.log("acceso total");
} else if (rol === "user"){
    console.log("acceso limitado");
} else if (rol === "guest"){
    console.log("inicia sesion para continuar");
} else {
    console.log("rol no valido");
}

// se utiliza === porque compara si dos valores son exactamente iguales (tipo y valor).
// se instala npm install prompt-sync para poder utilizar el modulo prompt con node.js