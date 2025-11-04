/* Title: Tension Force - For - Function
   Author: Julian
   Date: October 10, 2025
*/

const gravity = 9.8;

function tensionCalc(mass) {
    return mass * gravity;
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
        newInputMass.placeholder = "Mass " + i + " (kg)";
        newInputMass.id = "mass" + i;
        containerMass.appendChild(newInputMass);
    }

    btn.textContent = "Calculate Tensions";
    btn.onclick = readMassValues;
}

function readMassValues() {
    const alertBox = document.getElementById("alert");
    let massInputs = document.querySelectorAll("input[id^='mass']");
    let results = [];

    for (let i = 0; i < massInputs.length; i++) {
        let mass = parseFloat(massInputs[i].value);

        if (isNaN(mass) || mass <= 0) {
            alertBox.textContent = "Please complete all the fields correctly.";
            return;
        }

        let tension = tensionCalc(mass);
        results.push(`Object ${i + 1}: ${tension.toFixed(2)}`);
    }

    alertBox.textContent = results.join(" | ");
}
