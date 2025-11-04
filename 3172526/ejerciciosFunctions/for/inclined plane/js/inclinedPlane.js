/* Title: Inclined Plane - For - Function
   Author: Julian
   Date: October 10, 2025
*/

function parallelForce(mass, angle, gravity = 9.8) {
    let radians = angle * (Math.PI / 180);
    return mass * gravity * Math.sin(radians);
}

function calcInclinedForce() {
    const alertBox = document.getElementById("alert");
    let mass = parseFloat(document.getElementById("mass").value);
    let startAngle = parseFloat(document.getElementById("startAngle").value);
    let endAngle = parseFloat(document.getElementById("endAngle").value);
    let step = parseFloat(document.getElementById("step").value);

    if (
        isNaN(mass) || isNaN(startAngle) || isNaN(endAngle) || isNaN(step) ||
        mass <= 0 || step <= 0 || endAngle <= startAngle
    ) {
        alertBox.textContent = "Please enter valid values for all fields.";
        return;
    }

    let results = [];

    for (let angle = startAngle; angle <= endAngle; angle += step) {
        let force = parallelForce(mass, angle);
        results.push(`Angle ${angle}°: ${force.toFixed(2)}`);
    }

    alertBox.textContent = results.join(" | ");
}
