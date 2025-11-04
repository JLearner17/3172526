/* 
  Título: Weight - Reaction
  Autor: Julian
  Fecha: 10 de Octubre 2025
*/

const gravityEarth = 9.81;
const gravityMars = 3.71;
const gravityJupiter = 24.79;

function calculateWeight(mass, gravity) {
    return mass * gravity;
}

function getGravityByOption(option) {
    if (option === 1) return gravityEarth;
    if (option === 2) return gravityMars;
    if (option === 3) return gravityJupiter;
    return null;
}

function readMass() {
    const massInputs = document.querySelectorAll("input[id^='mass']");
    const planetSelect = document.getElementById("planet");
    const container = document.getElementById("newMasses");
    const alertBox = document.getElementById("alert");

    let totalWeight = 0;
    let count = 0;
    let gravity = getGravityByOption(parseInt(planetSelect.value));

    let i = 0;
    while (i < massInputs.length) {
        let mass = parseFloat(massInputs[i].value);

        if (isNaN(mass)) {
            i++;
            continue;
        }

        if (mass < 0) break;

        const weight = calculateWeight(mass, gravity);
        totalWeight += weight;
        count++;

        if (i === massInputs.length - 1 && mass >= 0) {
            const newInput = document.createElement("input");
            newInput.type = "number";
            newInput.className = "form-control mt-2";
            newInput.placeholder = "Enter another mass (negative to stop)";
            newInput.id = "mass" + (massInputs.length);
            container.appendChild(newInput);
        }

        i++;
    }

    if (count > 0) {
        alertBox.textContent =
            `Total calculations: ${count} | Total weight: ${totalWeight.toFixed(2)} N`;
    } else {
        alertBox.textContent = "Please enter at least one valid mass.";
    }
}
