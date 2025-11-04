/* Titulo: Weight
Autor: Julian
Fecha: 23 de septiembre 2025*/

let weight;
let massString;
let mass = 0;
const gravityEarth = 9.81;
const gravityMars = 3.71;
const gravityJupiter = 24.79;
let totalWeight = 0;
let count = 0;
let optionString;
let option;

while (mass >= 0) {
    massString = prompt('Enter a mass')
    mass = parseInt(massString)
    if (mass>=0) {
        console.log(`Option 1: Earth
        Option 2: Mars
        Option 3: Jupiter`);
        optionString = prompt('Enter an option (number)')
        option = parseInt(optionString)
        if (option === 1) {
            weight = mass*gravityEarth
        } else if (option === 2) {
            weight = mass*gravityMars
        } else if (option === 3) {
            weight = mass*gravityJupiter
        } else {
            console.log('Not valid option');
            break
        }
    count++
    }
    totalWeight = totalWeight + weight

}

console.log('Total calculates: '+count);
console.log('TotalWeight: '+totalWeight);
