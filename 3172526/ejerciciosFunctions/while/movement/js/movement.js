/* 
  Título: Movement - Function
  Autor: Julian
  Fecha: 10 de Octubre 2025
*/

function accelerationCalc(force, mass) {
    return force / mass;
}

function speedCalc(speed, acceleration) {
    return speed + (acceleration * 1);
}

function distanceCalc(speed, time) {
    return speed * time;
}

function readForce() {
    const mass = parseFloat(document.getElementById("mass").value);
    const alertBox = document.getElementById("alert");
    const container = document.getElementById("newForce");
    const forceInputs = document.querySelectorAll("input[id^='force']");

    let speed = 0;
    let time = 0;
    let totalDistance = 0;

    if (isNaN(mass) || mass <= 0) {
        alertBox.textContent = "Please enter a valid mass greater than 0.";
        return;
    }
    let i = 0;
    while (i < forceInputs.length) {
        let force = parseFloat(forceInputs[i].value);

        if (isNaN(force)) {
            i++;
            continue;
        }

        if (force < 0) break;

        if (force === 0) {
            alertBox.textContent = "Force in repose (no movement)";
            return;
        }

        let acceleration = accelerationCalc(force, mass);
        speed = speedCalc(speed, acceleration);
        time++;
        totalDistance = distanceCalc(speed, time);

        if (i === forceInputs.length - 1 && force >= 0) {
            const newInput = document.createElement("input");
            newInput.type = "number";
            newInput.className = "form-control mt-2";
            newInput.placeholder = "New force";
            newInput.id = "force" + (forceInputs.length);
            container.appendChild(newInput);
        }
        i++
    }

    if (time > 0) {
        alertBox.textContent = 
            `Total distance: ${totalDistance.toFixed(2)} | Time: ${time} | Final speed: ${speed.toFixed(2)}`;
    } else {
        alertBox.textContent = "Please enter at least one positive force.";
    }
}
