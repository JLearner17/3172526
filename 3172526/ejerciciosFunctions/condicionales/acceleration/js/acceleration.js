/* Titulo: Acceleration
Autor: Julian
Fecha: 10 de Octubre 2025*/

function accelerationCalc(force, mass) {
    return force/mass
}

function accelerationEvaluate(acceleration) {
    return acceleration >=5 ? 'High acceleration' : 'Low acceleration';
}

function myFunction(acceleration, accelerationeEvaluated) {
    document.getElementById("result").innerHTML = `Acceleration: ${acceleration} - ${accelerationeEvaluated}`
}

function operation() {
    let force = parseFloat(document.getElementById("force").value)
    let mass = parseFloat(document.getElementById("mass").value)
    if (isNaN(force) || isNaN(mass)) {
        document.getElementById('result').innerHTML = "Enter valid numbers"
    } else {
        let acceleration = accelerationCalc(force, mass);
        let accelerationeEvaluated = accelerationEvaluate(acceleration);
        myFunction(acceleration, accelerationeEvaluated)
    }
}
