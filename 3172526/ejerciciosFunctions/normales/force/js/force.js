/* Ejercicio: Force - Functions
   Fecha: 10 de octubre 2025
   Autor: Julian*/

function forceCalc(mass, acceleration) {
    return mass * acceleration;
}

function myFunction(force) {
    document.getElementById("result").innerHTML = `Result: ${force}`
}

function operation() {
    let mass = parseFloat(document.getElementById("mass").value);
    let acceleration = parseFloat(document.getElementById("acceleration").value);
    if (isNaN(mass) || isNaN(acceleration)) {
        document.getElementById("result").innerHTML = "Please enter valid numbers.";
        return
    }
    let force = forceCalc(mass, acceleration)
    myFunction(force)
}