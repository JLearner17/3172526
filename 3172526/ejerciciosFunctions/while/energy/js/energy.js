/* Titulo: Energy - Function
Autor: Julian
Fecha: 10 de Octubre 2025 */

const gravity = 9.8;

function energyCalc(mass, gravity, height) {
    return mass * gravity * height;
}

function readHeight() {
    let mass = parseFloat(document.getElementById("mass").value);
    let totalEnergy = 0;
    let count = 0;

    const container = document.getElementById("newHeight");
    const alertBox = document.getElementById("alert");

    let heightInputs = document.querySelectorAll("input[id^='height']");
    let i = 0;

    while (i < heightInputs.length) {
        let height = parseFloat(heightInputs[i].value);

        if (isNaN(height)) {
            i++;
            continue;
        }

        if (height < 0) {
            break;
        }

        totalEnergy += energyCalc(mass, gravity, height);
        count++;
        i++;
    }

    if (i === heightInputs.length && !isNaN(parseFloat(heightInputs[i - 1].value)) && parseFloat(heightInputs[i - 1].value) >= 0) {
        let newInput = document.createElement("input");
        newInput.type = "number";
        newInput.className = "form-control mt-2";
        newInput.placeholder = "Nueva altura";
        newInput.id = "height" + i;
        container.appendChild(newInput);
    }

    if (i < heightInputs.length && parseFloat(heightInputs[i].value) < 0) {
        if (count > 0) {
            alertBox.textContent =
                "Energía total: " + totalEnergy.toFixed(2)+ " | Cálculos realizados: " + count;
        }
    }
}