/* Titulo: Force - For - Function
Autor: Julian
Fecha: 10 de Octubre 2025*/

function forceCalc(mass, acceleration) {
    return mass * acceleration;
}

function inputCreator() {
    const containerMass = document.getElementById("newMass");
    const containerAcceleration = document.getElementById("newAcceleration");
    const btn = document.getElementById("btn");
    containerMass.innerHTML = "";
    containerAcceleration.innerHTML = "";
    let calculations = parseFloat(document.getElementById("calcs").value);
    for (let i = 1 ; i <= calculations ; i++) {
        let newInputMass = document.createElement("input");
        newInputMass.type = "number";
        newInputMass.className = "form-control mt-2";
        newInputMass.placeholder = "Mass " + i;
        newInputMass.id = "mass" + i;
        containerMass.appendChild(newInputMass);
        let newInputAcceleration = document.createElement("input");
        newInputAcceleration.type = "number";
        newInputAcceleration.className = "form-control mt-2";
        newInputAcceleration.placeholder = "Acceleration " + i;
        newInputAcceleration.id = "acceleration" + i;
        containerAcceleration.appendChild(newInputAcceleration);
    }

    btn.textContent = "Calculate Forces";
    btn.onclick = readMassAcceleration;
}

function readMassAcceleration() {
    const alertBox = document.getElementById("alert");
    let massInputs = document.querySelectorAll("input[id^='mass']");
    let accelerationInputs = document.querySelectorAll("input[id^='acceleration']");
    let results = []

    for (i = 0 ; i < massInputs.length && i < accelerationInputs.length ; i++) {
        let mass = parseFloat(massInputs[i].value);
        let acceleration = parseFloat(accelerationInputs[i].value);

        if (isNaN(mass) || isNaN(acceleration)) {
            alertBox.textContent = "Please complete all the fields.";
            return;
        }

        let force = forceCalc(mass, acceleration);
        results.push(`Force ${i + 1}: ${force}`)
    }
    alertBox.textContent = results.join(" | ");
}
