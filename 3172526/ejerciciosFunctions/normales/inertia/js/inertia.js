/* Ejercicio: Inercia - Functions
   Fecha: 10 de octubre 2025
   Autor: Julian*/


function inertiaCalc(mass) {
    return mass*-1
}

function myFunction(inertia) {
    document.getElementById("result").innerHTML = `Result: ${inertia}`
}

function operation() {
    let mass = parseFloat(document.getElementById("mass").value);
    if (isNaN(mass)) {
        document.getElementById("result").innerHTML = "Please enter valid numbers.";
        return
    } else {
        let inertia = inertiaCalc(mass)
        myFunction(inertia)
    }
}

