const coche = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    info() {
    return this.marca + " " + this.modelo + " (" + this.año + ")";
  }
};

const { marca, año} = coche;
console.log("Marca:", marca);
console.log("Año", año);

//se utilizo destructuring para extraer los valores facilmente
// lo cual crea 2 nuevas variables con los valores del objeto