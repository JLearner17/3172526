/* Titulo: Force - Function
Autor: Julian
Fecha: 10 de Octubre 2025*/

const forceThreshold = 100;

function forceCalc(mass, acceleration) {
    return mass * acceleration;
}

function forceEvaluate(force) {
    return force >= forceThreshold ? 'High force' : 'Low force'
}

function myFunction(force, forceEvaluated) {
    document.getElementById("result").innerHTML = `${force} - ${forceEvaluated}`
}

function operation() {
    let mass = parseFloat(document.getElementById("mass").value);
    let acceleration = parseFloat(document.getElementById("acceleration").value);

    if (isNaN(mass) || isNaN(acceleration)) {
        document.getElementById("result").innerHTML = "Enter valid numbers"
    } else {
        let force = forceCalc(mass, acceleration)
        let forceEvaluated = forceEvaluate(force)
        myFunction(force, forceEvaluated)
    }
}