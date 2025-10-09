const palabras = ["casa", "montaña", "vaso", "papel"];

const palabras_largas = palabras.filter(function(palabra) {
  return palabra.length > 4;
});

console.log("Palabras originales:", palabras);
console.log("Palabras con más de 4 letras:", palabras_largas);

//El método .filter() recorre cada elemento del arreglo y solo mantiene los elementos que cumplan con la condición del return.


