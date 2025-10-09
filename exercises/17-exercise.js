const personas = [
    {nombre: "Ana", edad: 25},
    {nombre: "Luis", edad: 30},
    {nombre: "Pedro", edad: 35},
    {nombre: "Sofia", edad: 28}
];

let persona_mayor = null;

for (let i = 0; i < personas.length; i++){
    if (personas[i].edad > 30){
        persona_mayor = personas[i];
        break;
    }
}

if (persona_mayor){
    console.log("La primera persona mayor de 30 años es:", persona_mayor.nombre);
} else{
    console.log("No hay personas mayores de 30 años");
};

//se crea un arreglo de objetos en el cual cada objeto tiene nombre y edad
//se declara una variable null para guardar el resultado en caso de encontrarse
//se utiliza un bucle for para recorrer el arreglo 
// dentro del ciclo se uso una condicion para revisar si la edad es mayor de 30 años en caso de que cumpla la condicion se guarda y se sale del ciclo con break