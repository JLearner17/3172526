/* Title: Weight - For - Function
   Author: Julian
   Date: October 10, 2025
*/

function weightCalc(mass, gravity) {
    return mass * gravity;
}

function calcWeights() {
    const alertBox = document.getElementById("alert");
    let mass = parseFloat(document.getElementById("mass").value);

    if (isNaN(mass) || mass <= 0) {
        alertBox.textContent = "Please enter a valid mass.";
        return;
    }

    const planets = [
        { name: "Earth", gravity: 9.8 },
        { name: "Mars", gravity: 3.7 },
        { name: "Jupiter", gravity: 24.8 },
        { name: "Moon", gravity: 1.6 }
    ];

    let results = [];

    for (let i = 0; i < planets.length; i++) {
        let planet = planets[i];
        let weight = weightCalc(mass, planet.gravity);
        results.push(`${planet.name}: ${weight.toFixed(2)}`);
    }

    alertBox.textContent = results.join(" | ");
}
