/* Titulo: Reaction force - Function
Autor: Julian
Fecha: 10 de Octubre 2025*/

function reactionForceCalc(force) {
    return force * -1;
}


function calcActionReaction() {
    let totalForce = 0;
    let reactionForce = 0;
    let totalReactionForce = 0;
    let count = 0;
    let force = 1;
    while (force !== 0) {
        force = parseInt(prompt("Enter a force"));
        reactionForce = reactionForceCalc(force);
        if (force !== 0) {
            totalForce = totalForce + force
            totalReactionForce = totalReactionForce + reactionForce;
            console.log(`
            Force: ${force}
            Reaction force: ${reactionForce}`);
            count++;
        }
    }
    return {count, totalForce, totalReactionForce}
}

function readForce() {
    const alertBox = document.getElementById("alert");
    const container = document.getElementById("newForce");
    const forceInputs = document.querySelectorAll("input[id^='force'")

    let totalForce = 0;
    let reactionForce = 0;
    let totalReactionForce = 0;
    let count = 0;

    let i = 0;
    while (i < forceInputs.length) {
        let force = parseFloat(forceInputs[i].value)

        if (isNaN(force)) {
            i++;
            continue;
        }

        if (force === 0) {
            break
        }
        
        reactionForce = reactionForceCalc(force);
        totalForce = totalForce + force;
        totalReactionForce = totalReactionForce + reactionForce;
        count++
        i++
    }

    if (i === forceInputs.length && !isNaN(parseFloat(forceInputs[i - 1].value)) && parseFloat(forceInputs[i - 1].value) > 0 || parseFloat(forceInputs[i - 1].value) < 0) {
        const newInput = document.createElement("input");
        newInput.type = "number";
        newInput.className = "form-control mt-2";
        newInput.placeholder = "New force";
        newInput.id = "force" + (forceInputs.length);
        container.appendChild(newInput);
    }

    if (count > 0) {
        alertBox.textContent = `Total force: ${totalForce.toFixed(2)} | Total reaction force: ${totalReactionForce.toFixed(2)} | Calcs: ${count}`
    } else {
        alertBox.textContent = `Please enter valid numbers`
    }
}
