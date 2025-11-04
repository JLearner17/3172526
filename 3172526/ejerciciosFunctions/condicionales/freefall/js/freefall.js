/* Titulo: Free-Fall - Function
Autor: Julian
Fecha: 10 de Octubre 2025*/

const gravity = 9.8;

function forceCalc(mass, gravity) {
    return mass*gravity;
}

function comparison(forceOne, forceTwo) {
    if (forceOne === forceTwo) return "Forces are equals";
    return forceOne > forceTwo ? 'Force one is greater' : 'Force two is greater'; 
}

function myFunction(forceOne, forceTwo, compared) {
    document.getElementById("result").innerHTML = `Force one: ${forceOne} - Force two: ${forceTwo} - Who is greater? = ${compared}`
}

function operation() {
    let massOne = parseFloat(document.getElementById("massOne").value)
    let accelerationOne = parseFloat(document.getElementById("accelerationOne").value)
    let massTwo = parseFloat(document.getElementById("massTwo").value)
    let accelerationTwo = parseFloat(document.getElementById("accelerationTwo").value)

    if (isNaN(massOne) || isNaN(accelerationOne) || isNaN(accelerationTwo) || isNaN(massTwo)) {
        document.getElementById("result").innerHTML = "Enter valid numbers"
    } else {
        let forceOne = forceCalc(massOne, accelerationOne)
        let forceTwo = forceCalc(massTwo, accelerationTwo)
        let compared = comparison(forceOne, forceTwo)
        myFunction(forceOne, forceTwo, compared)
    }
}
