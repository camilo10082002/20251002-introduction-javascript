const nombres = ["ana","luis","pedro","sol","andres"];

const filtro = nombres.filter(nombre=> nombre.length > 4 && nombre.includes("a"));
console.log(filtro);

// Se utiliza .filter() el cual recorre el arreglo y devuelve un nuevo arreglo con los elementos que cumplan la condicion
//.length>4 se utliza para que incluya solo nombres con mas de 4 letras
//.includes("a") se utiliza para que incluya solo palabras con la letra a
