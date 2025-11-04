/* Titulo: Friction - Function
Autor: Julian
Fecha: 10 de octubre 2025*/

function forceCalc(mass, acceleration) {
    return mass * acceleration;
}

function frictionCalc(coefficient, force) {
    return coefficient * force;
}

function frictionEvaluation(friction) {
    return friction >= 50 ? 'High friction' : 'Low friction'
}

function myFunction(force, friction, frictionLevel) {
    document.getElementById("result").innerHTML = `
    Force calculated: ${force} 
    Friction: ${friction}  
    Friction level: ${frictionLevel}`
}

function operation() {
    let acceleration = parseFloat(document.getElementById("acceleration").value)
    let mass = parseFloat(document.getElementById("mass").value)
    let coefficient = parseFloat(document.getElementById("coefficient").value)

    if (isNaN(mass) || isNaN(acceleration) || isNaN(coefficient)) {
        document.getElementById("result").innerHTML = "Enter valid numbers"
    } else {
        let force = forceCalc(mass, acceleration)
        let friction = frictionCalc(coefficient, force)
        let frictionLevel = frictionEvaluation(friction)
        myFunction(force, friction, frictionLevel)
    }
}