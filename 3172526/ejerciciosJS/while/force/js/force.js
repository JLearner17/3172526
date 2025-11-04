
let massString;
let accelerationString;
let mass = 0;
let acceleration = 0;

let force;
let totalForce = 0;
let count = 0;

while (mass>=0 && acceleration>=0) {
    massString = prompt('Enter a mass');
    accelerationString = prompt('Enter a acceleration');
    mass = parseInt(massString);
    acceleration = parseInt(accelerationString);
    console.log('Mass: '+mass);
    console.log('Acceleration: '+acceleration);
    force = mass*acceleration;
    console.log('Force: '+force);
    totalForce = totalForce+force;
    count++
}

console.log('Total calculations: '+count);
console.log('Total force: '+totalForce);