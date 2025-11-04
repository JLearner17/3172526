/* Titulo: Work
Autor: Julian
Fecha: 23 de septiembre 2025 */

const force = 10;

function calculateWork(force, distance) {
    return force * distance;
}

function readDistance() {
    let force = parseFloat(document.getElementById("force").value)
    let count = 0;
    let totalWork = 0;
    const container = document.getElementById("newDistance");
    const alertBox = document.getElementById("alert");

    let distanceInputs = document.querySelectorAll("input[id^='distance']");
    let i = 0;
    while (i < distanceInputs.length) {
        let distance = parseFloat(distanceInputs[i].value);

        if (isNaN(distance)) {
            i++;
            continue;
        } 

        if (distance < 0) {
            break
        } 

        let work = calculateWork(force, distance);
        totalWork = totalWork + work;
        count++;
        i++;
    }

    if (i === distanceInputs.length && !isNaN(parseFloat(distanceInputs[i - 1].value)) && parseFloat(distanceInputs[i - 1].value) >= 0) {
        let newInput = document.createElement("input");
        newInput.type = "number";
        newInput.className = "form-control mt-2";
        newInput.placeholder = "New distance";
        newInput.id = "distance" + i;
        container.appendChild(newInput);
    }

    if (i < distanceInputs.length && parseFloat(distanceInputs[i].value) < 0) {
        if (count > 0) {
            alertBox.textContent = `Total work: ${totalWork.toFixed(2)} | Calcs: ${count}`;
        } 
    } 
}

