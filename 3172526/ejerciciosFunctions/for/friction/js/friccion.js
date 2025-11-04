/* Title: Friction Force - For - Function
   Author: Julian
   Date: October 10, 2025
*/

function frictionCalc(coeff, mass, gravity = 9.8) {
    let normal = mass * gravity;
    return coeff * normal;
}

function inputCreator() {
    const containerMass = document.getElementById("newMass");
    const btn = document.getElementById("btn");
    containerMass.innerHTML = "";
    let calculations = parseFloat(document.getElementById("calcs").value);

    for (let i = 1; i <= calculations; i++) {
        let newInputMass = document.createElement("input");
        newInputMass.type = "number";
        newInputMass.className = "form-control mt-2";
        newInputMass.placeholder = "Mass " + i;
        newInputMass.id = "mass" + i;
        containerMass.appendChild(newInputMass);
    }

    btn.textContent = "Calculate Frictions";
    btn.onclick = readMassValues;
}

function readMassValues() {
    const alertBox = document.getElementById("alert");
    let coeff = parseFloat(document.getElementById("coeff").value);
    let massInputs = document.querySelectorAll("input[id^='mass']");
    let results = [];

    if (isNaN(coeff) || coeff <= 0) {
        alertBox.textContent = "Please enter a valid friction coefficient";
        return;
    }

    for (let i = 0; i < massInputs.length; i++) {
        let mass = parseFloat(massInputs[i].value);

        if (isNaN(mass) || mass <= 0) {
            alertBox.textContent = "Please complete all the fields correctly.";
            return;
        }

        let friction = frictionCalc(coeff, mass);
        results.push(`Mass ${i + 1}: ${friction.toFixed(2)}`);
    }

    alertBox.textContent = results.join(" | ");
}
