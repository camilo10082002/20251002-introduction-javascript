const prompt = require("prompt-sync")();

function puedevotar(edad){
    if (edad>=18){
        return true;
    } else{
        return false;
    }
}

let edad_ingresada = parseInt(prompt("ingrese su edad"));
if (puedevotar(edad_ingresada)){
    console.log("puede votar");
} else {
    console.log("no puede votar");
}

// Se utiliza if para comparar si la edad es mayor o igual a 18 
// el cual devuelva return true o false en caso de que cumpla y de que no