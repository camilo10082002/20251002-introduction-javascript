const nombres = ["ana", "luis", "pedro"];
const nombres_mayus = nombres.map(function(nombre){
    return nombre.toUpperCase();
});

console.log("Original", nombres);
console.log("En mayusculas", nombres_mayus);

// se utiliza .map() el recorre el arreglo y devuelve un nuevo arreglo con el resultado de aplicar la función a cada elemento.
//se utiliza el método .toUpperCase() para convertir cada nombre a mayúsculas.