//Ciclo for numeros del 1 al 10 (i = i +1)
for (let i = 1; i <= 10; i++) {
    console.log("Estas en la repeticion ",i);
}
    
//Ciclo while

let j = 1
// crear un bucle while
while (j<4) {
console.log(j)
    j=j + 2 
}

//Crear un arreglo 
let array = ["casa", "pintura", "sol"];
for (let i = 0; i < array.length; i++) {
    console.log(array[i]);
}

//Pedir contraseña del ususario 
let contra 
let contraseña = "valloleth14"
do {
//Se cumplira al menos una vez
    contra = prompt("Ingrese su contraseña");
}
while (contra != "valloleth14")

    // Bucle que calcule el promedio de un array 
    array = [4, 5, 3, 2, 4, 5]
    suma=0
    for (let i = 0; i < array.length; i++) {
        suma = suma + array[i]
    }
console.log("La suma es ", suma);
promedio = suma / array.length
console.log("El promedio es ", promedio);
