/* Title: First Law - For - Function
   Author: Julian
   Date: October 10, 2025
*/

function verifyFirstLaw(force) {
    if (force === 0) {
        return "Object in repose";
    } else {
        return "Object moves";
    }
}

function inputCreator() {
    const containerForce = document.getElementById("newForce");
    const btn = document.getElementById("btn");
    containerForce.innerHTML = "";
    let calculations = parseFloat(document.getElementById("calcs").value);

    for (let i = 1; i <= calculations; i++) {
        let newInputForce = document.createElement("input");
        newInputForce.type = "number";
        newInputForce.className = "form-control mt-2";
        newInputForce.placeholder = "Net Force " + i;
        newInputForce.id = "force" + i;
        containerForce.appendChild(newInputForce);
    }

    btn.textContent = "Check Motion";
    btn.onclick = readForces;
}

function readForces() {
    const alertBox = document.getElementById("alert");
    let forceInputs = document.querySelectorAll("input[id^='force']");
    let results = [];

    for (let i = 0; i < forceInputs.length; i++) {
        let force = parseFloat(forceInputs[i].value);

        if (isNaN(force)) {
            alertBox.textContent = "Please complete all the fields.";
            return;
        }

        let message = verifyFirstLaw(force);
        results.push(`Case ${i + 1}: ${message}`);
    }

    alertBox.textContent = results.join(" | ");
}
